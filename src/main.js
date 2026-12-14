// Punto de entrada: une la red, las reglas y las vistas

import QRCode from 'qrcode';

import { aplicar, crearDuelo, vista, ACCIONES_JUGADOR } from './duelo/duelo.js';
import { abrirSala, unirse, nuevoCodigo, codigoValido } from './red/red.js';
import { sonar } from './comun/sonido.js';
import { montarInicio } from './inicio/inicio.js';
import { montarMonitor } from './monitor/monitor.js';
import { montarProyector } from './proyector/proyector.js';
import { montarJugador } from './jugador/jugador.js';
import { cabe, flotaDe, borradorAleatorio, activarArrastre, recienArrastrado } from './jugador/colocar.js';
import { BARCOS, coord, coordValida, leer as leerCasilla } from './flota/flota.js';

const DOCE_HORAS = 12 * 3600 * 1000;

// Textos que ve el usuario
const TEXTOS = {
  claveMala: 'La clave tiene 5 letras, como aparece en la pantalla',
  sinSala: 'No encuentro esa sala. Revisa la clave',
  conectando: 'Conectando con la sala',
  salirMonitor: 'Si sales se cierra la sala para todos. ¿Salir?',
  noCabe: 'Ahí no cabe: se sale del mar o pisa otro barco',
  noGira: 'Girado no cabe en ese lugar',
};

const raiz = document.getElementById('app');

const avisos = document.getElementById('avisos');

// Almacenamiento: si el navegador lo bloquea, el juego sigue sin guardar
function leer(clave, almacen = localStorage) {
  try {
    return JSON.parse(almacen.getItem(clave));
  } catch {
    return null;
  }
}

function guardar(clave, valor, almacen = localStorage) {
  try {
    almacen.setItem(clave, JSON.stringify(valor));
  } catch {
    // Sin almacenamiento disponible
  }
}

function borrar(clave, almacen = localStorage) {
  try {
    almacen.removeItem(clave);
  } catch {
    // Sin almacenamiento disponible
  }
}

const yo = leer('naval.yo') ?? {
  id: crypto.randomUUID(),
  nombre: '',
};

const app = {
  pantalla: 'portada',
  rol: 'jugador',
  codigo: '',
  estado: null,
  red: null,
  conexiones: new Map(),
  qr: '',
  desfase: 0,
  temporizador: null,
  sonido: leer('naval.sonido') ?? true,
  borrador: {},
  orientacion: {},
  seleccion: null,
  mira: null,
  candado: null,
};

function ahora() {
  return Date.now() + app.desfase;
}

function avisar(texto) {
  avisos.textContent = texto;
  clearTimeout(avisar.espera);

  avisar.espera = setTimeout(() => {
    avisos.textContent = '';
  }, 3200);
}

function urlUnirse(codigo) {
  return `${location.origin}${location.pathname}?sala=${codigo}`;
}

function token(nombre) {
  return getComputedStyle(document.documentElement).getPropertyValue(nombre).trim();
}

// Borrador de la flota: se guarda por sala y por duelo

function cargarBorrador() {
  const guardado = leer('naval.borrador');
  const vigente = guardado?.codigo === app.codigo && guardado?.numero === app.estado?.numero;

  app.borrador = vigente ? guardado.borrador : {};
}

function guardarBorrador() {
  guardar('naval.borrador', {
    codigo: app.codigo,
    numero: app.estado.numero,
    borrador: app.borrador,
  });
}

function horizontalDe(id) {
  return app.borrador[id]?.horizontal ?? app.orientacion[id] ?? true;
}

function siguienteLibre() {
  return BARCOS.find((barco) => !app.borrador[barco.id])?.id ?? null;
}

function colocarBarco(id, inicio, horizontal = horizontalDe(id)) {
  if (!cabe(app.borrador, id, inicio, horizontal)) {
    avisar(TEXTOS.noCabe);
    return;
  }

  app.borrador = { ...app.borrador, [id]: { inicio, horizontal } };
  app.seleccion = siguienteLibre();
  guardarBorrador();
  pintarTodo();
}

function girar(id) {
  if (!id) {
    return;
  }

  const pieza = app.borrador[id];

  if (!pieza) {
    app.orientacion[id] = !horizontalDe(id);
    pintarTodo();
    return;
  }

  if (!cabe(app.borrador, id, pieza.inicio, !pieza.horizontal)) {
    avisar(TEXTOS.noGira);
    return;
  }

  app.borrador = { ...app.borrador, [id]: { ...pieza, horizontal: !pieza.horizontal } };
  app.seleccion = id;
  guardarBorrador();
  pintarTodo();
}

// Monitor: es el anfitrión y el único que aplica las reglas

function programar() {
  clearTimeout(app.temporizador);

  const hasta = app.estado.turnoHasta;

  if (hasta) {
    app.temporizador = setTimeout(() => despachar({ tipo: 'vencer' }), Math.max(0, hasta - Date.now()) + 50);
  }
}

// Cada conexión recibe solo lo que puede ver
function difundir() {
  for (const [clave, conexion] of app.conexiones) {
    app.red?.enviar(clave, { t: 'estado', estado: vista(app.estado, conexion.id), ahora: Date.now() });
  }
}

function despachar(accion) {
  const antes = app.estado.disparos.length;
  const { estado, error } = aplicar(app.estado, accion, Date.now());

  if (error) {
    return error;
  }

  app.estado = estado;

  guardar('naval.monitor', {
    codigo: app.codigo,
    estado,
    guardadoEn: Date.now(),
  });

  // El proyector lee solo la vista pública
  guardar('naval.publico', { codigo: app.codigo, estado: vista(estado) });

  difundir();

  if (app.sonido && estado.disparos.length > antes) {
    sonar(estado.disparos.at(-1).resultado);
  }

  programar();
  pintarTodo();

  return null;
}

function alMensajeMonitor(clave, mensaje) {
  if (!mensaje || typeof mensaje !== 'object') {
    return;
  }

  if (mensaje.t === 'hola') {
    const id = String(mensaje.id ?? '').slice(0, 64);

    if (!id) {
      return;
    }

    app.conexiones.set(clave, { id });

    const error = despachar({ tipo: 'unir', id, nombre: mensaje.nombre });

    if (error) {
      app.red.enviar(clave, { t: 'error', texto: error, fatal: true });
      return;
    }

    app.red.enviar(clave, { t: 'estado', estado: vista(app.estado, id), ahora: Date.now() });
    return;
  }

  const conexion = app.conexiones.get(clave);
  const accion = mensaje.accion;

  if (mensaje.t !== 'accion' || !conexion || !accion || !ACCIONES_JUGADOR.includes(accion.tipo)) {
    return;
  }

  // El id siempre sale de la conexión, nunca del mensaje
  const error = despachar({
    tipo: accion.tipo,
    flota: accion.flota,
    casilla: accion.casilla,
    peticion: accion.peticion,
    id: conexion.id,
  });

  if (error) {
    app.red.enviar(clave, { t: 'error', texto: error });
  }
}

function alCerrarMonitor(clave) {
  const conexion = app.conexiones.get(clave);

  app.conexiones.delete(clave);

  const sigue = [...app.conexiones.values()].some((otra) => otra.id === conexion?.id);

  if (conexion && !sigue) {
    despachar({ tipo: 'salir', id: conexion.id });
  }
}

function generarQr(codigo) {
  const colores = {
    dark: token('--color-fondo'),
    light: token('--color-texto'),
  };

  QRCode.toString(urlUnirse(codigo), { type: 'svg', margin: 1, color: colores }).then((svg) => {
    app.qr = svg;
    pintarTodo();
  });
}

// Proyector: otra ventana del mismo navegador que solo lee la vista pública
// Pantalla encendida en monitor y proyector; si el navegador no puede, se sigue igual
async function mantenerEncendida() {
  try {
    app.candado = await navigator.wakeLock?.request('screen');
  } catch {
    app.candado = null;
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && (app.rol === 'monitor' || app.rol === 'proyector')) {
    mantenerEncendida();
  }
});

function abrirProyector(codigo) {
  mantenerEncendida();
  app.rol = 'proyector';
  app.codigo = codigo;
  app.pantalla = 'sala';
  app.estado = leer('naval.publico')?.estado ?? null;

  generarQr(codigo);

  window.addEventListener('storage', (evento) => {
    if (evento.key !== 'naval.publico') {
      return;
    }

    app.estado = leer('naval.publico')?.estado ?? null;
    pintarTodo();
  });

  const velo = document.createElement('button');

  velo.className = 'velo';
  velo.textContent = 'Toca para pantalla completa';

  velo.addEventListener('click', () => {
    document.documentElement.requestFullscreen?.().catch(() => {});
    velo.remove();
  });

  document.body.append(velo);
  pintarTodo();
}

function crearSala(codigo, estadoGuardado) {
  mantenerEncendida();
  app.rol = 'monitor';
  app.codigo = codigo;
  app.pantalla = 'sala';
  app.estado = estadoGuardado ? aplicar(estadoGuardado, { tipo: 'reanudar' }).estado : crearDuelo(codigo);

  history.replaceState(null, '', `?monitor=${codigo}`);

  guardar('naval.monitor', {
    codigo,
    estado: app.estado,
    guardadoEn: Date.now(),
  });

  guardar('naval.publico', { codigo, estado: vista(app.estado) });

  generarQr(codigo);

  app.red = abrirSala(codigo, {
    alAbrir: () => pintarTodo(),
    alError: avisar,
    alMensaje: alMensajeMonitor,
    alCerrar: alCerrarMonitor,
  });

  programar();
  pintarTodo();
}

// Jugador

// Vibra cuando te tocan o te hunden un barco
function vibrar(anterior, estado) {
  const nuevos = estado.disparos.slice(anterior?.disparos.length ?? estado.disparos.length);
  const recibido = nuevos.find((disparo) => disparo.a === yo.id && disparo.resultado !== 'agua');

  if (recibido) {
    navigator.vibrate?.(recibido.resultado === 'hundido' ? [200, 100, 200] : 150);
  }
}

function alEstadoJugador(mensaje) {
  const anterior = app.estado;

  app.desfase = mensaje.ahora - Date.now();
  app.estado = mensaje.estado;

  if (anterior?.numero !== app.estado.numero) {
    cargarBorrador();
    app.seleccion = siguienteLibre();
  }

  if (app.estado.turno !== yo.id) {
    app.mira = null;
  }

  vibrar(anterior, app.estado);
  pintarTodo();
}

function entrar(codigo) {
  app.rol = 'jugador';
  app.codigo = codigo;
  app.pantalla = 'sala';
  app.estado = null;

  guardar('naval.sala', { codigo }, sessionStorage);
  history.replaceState(null, '', `?sala=${codigo}`);

  app.red = unirse(codigo, {
    alAbrir: () => {
      app.red.enviar({ t: 'hola', ...yo });
    },

    alEstado: (estadoRed) => {
      if (estadoRed === 'sin-sala') {
        avisar(TEXTOS.sinSala);
      }
    },

    alMensaje: (mensaje) => {
      if (mensaje?.t === 'estado') {
        alEstadoJugador(mensaje);
        return;
      }

      if (mensaje?.t === 'error' && mensaje.fatal) {
        salir();
        app.codigo = codigo;
        app.pantalla = 'perfil';
        pintarTodo();
        avisar(mensaje.texto);
        return;
      }

      if (mensaje?.t === 'error') {
        avisar(mensaje.texto);
      }
    },
  });

  pintarTodo();
}

// El monitor aplica la acción; el jugador la envía
function actuar(accion) {
  if (app.rol !== 'monitor') {
    app.red?.enviar({ t: 'accion', accion });
    return;
  }

  const error = despachar(accion);

  if (error) {
    avisar(error);
  }
}

function salir() {
  app.red?.cerrar();
  app.candado?.release();
  app.candado = null;
  clearTimeout(app.temporizador);

  if (app.rol === 'monitor') {
    borrar('naval.monitor');
    borrar('naval.publico');
  }

  borrar('naval.sala', sessionStorage);
  history.replaceState(null, '', location.pathname);

  app.red = null;
  app.estado = null;
  app.conexiones.clear();
  app.qr = '';
  app.pantalla = 'portada';
  app.rol = 'jugador';
  pintarTodo();
}

function pintarTodo() {
  if (app.pantalla !== 'sala') {
    montarInicio(raiz, {
      pantalla: app.pantalla,
      codigo: app.codigo,
      yo,
    });
    return;
  }

  if (!app.estado) {
    raiz.dataset.vista = 'espera';
    raiz.innerHTML = `<main class="inicio"><p class="cuerpo">${TEXTOS.conectando}.</p></main>`;
    return;
  }

  const ctx = {
    estado: app.rol === 'monitor' ? vista(app.estado) : app.estado,
    yo,
    qr: app.qr,
    urlUnirse: urlUnirse(app.codigo),
    ahora: ahora(),
    sonido: app.sonido,
    borrador: app.borrador,
    seleccion: app.seleccion,
    mira: app.mira,
    soloVer: app.rol === 'proyector',
  };

  if (app.rol === 'jugador') {
    montarJugador(raiz, ctx);
  } else if (app.rol === 'proyector') {
    montarProyector(raiz, ctx);
  } else {
    montarMonitor(raiz, ctx);
  }
}

// Eventos

function disparar() {
  if (!app.mira) {
    return;
  }

  actuar({ tipo: 'disparar', casilla: app.mira, peticion: crypto.randomUUID() });
  app.mira = null;
  pintarTodo();
}

function alClic(evento) {
  const boton = evento.target.closest('[data-accion]');

  if (!boton || boton.disabled) {
    return;
  }

  const { accion, valor } = boton.dataset;

  if (accion === 'crear') {
    crearSala(nuevoCodigo());
  } else if (accion === 'volver') {
    app.pantalla = 'portada';
    history.replaceState(null, '', location.pathname);
    pintarTodo();
  } else if (accion === 'salir') {
    if (app.rol !== 'monitor' || confirm(TEXTOS.salirMonitor)) {
      salir();
    }
  } else if (accion === 'abrirProyector') {
    window.open(`?proyector=${app.codigo}`, 'proyector');
  } else if (accion === 'sonido') {
    app.sonido = !app.sonido;
    guardar('naval.sonido', app.sonido);
    pintarTodo();
  } else if (accion === 'sentar') {
    actuar({ tipo: 'sentar', asiento: Number(valor), id: boton.dataset.persona });
  } else if (accion === 'levantar') {
    actuar({ tipo: 'sentar', asiento: Number(valor), id: null });
  } else if (accion === 'revelar') {
    actuar({ tipo: 'configurar', revelarTipo: valor === 'true' });
  } else if (accion === 'reloj') {
    actuar({ tipo: 'configurar', segundos: Number(valor) });
  } else if (accion === 'elegir') {
    app.seleccion = app.seleccion === valor ? null : valor;
    pintarTodo();
  } else if (accion === 'colocar') {
    if (recienArrastrado()) {
      return;
    }

    if (boton.dataset.barco) {
      app.seleccion = boton.dataset.barco;
      pintarTodo();
    } else if (app.seleccion) {
      colocarBarco(app.seleccion, valor);
    }
  } else if (accion === 'girar') {
    girar(app.seleccion);
  } else if (accion === 'aleatorio') {
    app.borrador = borradorAleatorio();
    app.seleccion = null;
    guardarBorrador();
    pintarTodo();
  } else if (accion === 'listo') {
    actuar({ tipo: 'flota', flota: flotaDe(app.borrador) });
  } else if (accion === 'apuntar') {
    if (app.mira === valor) {
      disparar();
      return;
    }

    app.mira = valor;
    pintarTodo();
  } else if (accion === 'disparar') {
    disparar();
  } else {
    actuar({ tipo: accion });
  }
}

// Doble toque sobre un barco puesto lo gira
function alDobleClic(evento) {
  const celda = evento.target.closest('.colocar [data-barco]');

  if (celda) {
    girar(celda.dataset.barco);
  }
}

function alEnviar(evento) {
  const formulario = evento.target.closest('[data-formulario]');

  if (!formulario) {
    return;
  }

  evento.preventDefault();

  if (formulario.dataset.formulario === 'unirse') {
    const codigo = formulario.codigo.value.trim().toUpperCase();

    if (!codigoValido(codigo)) {
      avisar(TEXTOS.claveMala);
      return;
    }

    app.codigo = codigo;
    app.pantalla = 'perfil';
    history.replaceState(null, '', `?sala=${codigo}`);
    pintarTodo();
    return;
  }

  yo.nombre = formulario.nombre.value.trim();
  guardar('naval.yo', yo);
  entrar(app.codigo);
}

// R gira el barco elegido mientras se coloca la flota
const PASOS = {
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1],
};

// Flechas: siguiente casilla activa en esa dirección, saltando las ya usadas
function moverFoco(evento) {
  const paso = PASOS[evento.key];
  const celda = evento.target.closest?.('.tablero button.mar');

  if (!paso || !celda) {
    return;
  }

  evento.preventDefault();

  const tablero = celda.closest('.tablero');
  let { fila, columna } = leerCasilla(celda.dataset.valor);

  while (true) {
    fila += paso[0];
    columna += paso[1];

    const casilla = fila >= 0 && columna >= 0 ? coord(fila, columna) : '';

    if (!coordValida(casilla)) {
      return;
    }

    const destino = tablero.querySelector(`button.mar[data-valor="${casilla}"]:not(:disabled)`);

    if (destino) {
      destino.focus();
      return;
    }
  }
}

function alTeclear(evento) {
  moverFoco(evento);

  const escribiendo = evento.target.closest?.('input');

  if (evento.key?.toLowerCase() === 'r' && !escribiendo && raiz.querySelector('.colocar')) {
    girar(app.seleccion);
  }
}

raiz.addEventListener('click', alClic);
raiz.addEventListener('dblclick', alDobleClic);
raiz.addEventListener('submit', alEnviar);
document.addEventListener('keydown', alTeclear);

activarArrastre(raiz, {
  borrador: () => app.borrador,
  horizontalDe,
  soltar: colocarBarco,
});

// Arranque: reanuda el monitor o la sala si se recargó la página

function arrancar() {
  const parametros = new URLSearchParams(location.search);
  const monitor = parametros.get('monitor');
  const proyector = parametros.get('proyector');
  const sala = (parametros.get('sala') ?? '').toUpperCase();
  const guardado = leer('naval.monitor');
  const sesion = leer('naval.sala', sessionStorage);

  if (codigoValido(proyector ?? '')) {
    abrirProyector(proyector);
    return;
  }

  if (monitor && guardado?.codigo === monitor && Date.now() - guardado.guardadoEn < DOCE_HORAS) {
    crearSala(monitor, guardado.estado);
    return;
  }

  if (codigoValido(sala) && sesion?.codigo === sala) {
    entrar(sala);
    return;
  }

  if (codigoValido(sala)) {
    app.codigo = sala;
    app.pantalla = 'perfil';
  }

  pintarTodo();
}

arrancar();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
