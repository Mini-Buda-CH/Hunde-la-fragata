// Reglas del duelo. Funciones puras: el monitor es el único que las aplica.

import { BARCOS, barcoEn, coordValida, limpiarFlota, validarFlota } from '../flota/flota.js';

export const MAX_PERSONAS = 30;

// Segundos por disparo. Cero es sin reloj.
export const RELOJES = [0, 15, 30, 60];

export const ACCIONES_JUGADOR = ['flota', 'editar', 'disparar'];

// Textos de error que ve el jugador o el anfitrión
export const ERRORES = {
  llena: 'La sala está llena',
  asiento: 'Ese asiento no existe',
  sinPersona: 'Esa persona ya no está en la sala',
  desconectado: 'Esa persona no tiene señal',
  faltan: 'Sienta a dos jugadores para empezar',
  noJuegas: 'Estás mirando: no tienes asiento en este duelo',
  yaListo: 'Tu flota ya está lista',
  turno: 'Todavía no es tu turno',
  pausa: 'El duelo está en pausa',
  coordenada: 'Elige una casilla de A1 a J10',
  repetido: 'Ya disparaste a esa casilla. Elige otra',
  reloj: 'Tiempo no válido',
  fase: 'Eso no se puede hacer ahora',
  desconocido: 'Acción desconocida',
};

export function crearDuelo(codigo) {
  return {
    codigo,
    fase: 'lobby',
    numero: 0,
    personas: [],
    asientos: [null, null],
    revelarTipo: false,
    segundos: 0,
    flotas: {},
    listos: {},
    disparos: [],
    turno: null,
    turnoHasta: null,
    pausa: null,
    ganador: null,
    motivo: null,
  };
}

export function buscarPersona(estado, id) {
  return estado.personas.find((persona) => persona.id === id);
}

export function sentado(estado, id) {
  return id !== null && id !== undefined && estado.asientos.includes(id);
}

export function rival(estado, id) {
  const [uno, dos] = estado.asientos;

  return id === uno ? dos : uno;
}

// Barcos hundidos de la flota de un defensor, según los disparos anunciados
export function hundidos(disparos, defensor) {
  return disparos
    .filter((disparo) => disparo.a === defensor && disparo.resultado === 'hundido')
    .map((disparo) => disparo.barco);
}

function limpiarTexto(valor, maximo) {
  return String(valor ?? '').trim().slice(0, maximo);
}

function enDuelo(estado) {
  return estado.fase === 'colocar' || estado.fase === 'jugando';
}

function ponerReloj(estado, ahora) {
  estado.turnoHasta = estado.fase === 'jugando' && estado.segundos > 0 ? ahora + estado.segundos * 1000 : null;
}

// Pausa si falta un jugador sentado; sigue cuando vuelven los dos
function revisarPausa(estado, ahora) {
  if (!enDuelo(estado)) {
    estado.pausa = null;
    return;
  }

  const faltaAlguien = estado.asientos.some((id) => !buscarPersona(estado, id)?.conectado);

  if (faltaAlguien && !estado.pausa) {
    estado.pausa = { restante: estado.turnoHasta ? Math.max(0, estado.turnoHasta - ahora) : null };
    estado.turnoHasta = null;
    return;
  }

  if (!faltaAlguien && estado.pausa) {
    estado.turnoHasta = estado.pausa.restante !== null ? ahora + estado.pausa.restante : null;
    estado.pausa = null;
  }
}

function terminar(estado, ganador, motivo) {
  estado.fase = 'fin';
  estado.ganador = ganador;
  estado.motivo = motivo;
  estado.turno = null;
  estado.turnoHasta = null;
  estado.pausa = null;

  const persona = buscarPersona(estado, ganador);

  if (persona) {
    persona.victorias += 1;
  }
}

function unir(estado, accion, ahora) {
  const id = limpiarTexto(accion.id, 64);
  const nombre = limpiarTexto(accion.nombre, 20) || 'Jugador';
  const existente = buscarPersona(estado, id);

  if (existente) {
    existente.conectado = true;
    existente.nombre = nombre;
    revisarPausa(estado, ahora);
    return null;
  }

  if (estado.personas.length >= MAX_PERSONAS) {
    return ERRORES.llena;
  }

  estado.personas.push({
    id,
    nombre,
    conectado: true,
    victorias: 0,
  });

  return null;
}

function salir(estado, id, ahora) {
  const persona = buscarPersona(estado, id);

  if (!persona) {
    return;
  }

  // En el lobby se va del todo; en un duelo se guarda su lugar
  if (estado.fase === 'lobby' || (estado.fase === 'fin' && !sentado(estado, id))) {
    estado.personas = estado.personas.filter((otra) => otra.id !== id);
    estado.asientos = estado.asientos.map((asiento) => (asiento === id ? null : asiento));
    return;
  }

  persona.conectado = false;
  revisarPausa(estado, ahora);
}

// El monitor se recargó: nadie está conectado hasta que vuelva a saludar
function reanudar(estado, ahora) {
  for (const persona of estado.personas) {
    persona.conectado = false;
  }

  revisarPausa(estado, ahora);
}

function sentar(estado, accion) {
  if (estado.fase !== 'lobby') {
    return ERRORES.fase;
  }

  if (accion.asiento !== 0 && accion.asiento !== 1) {
    return ERRORES.asiento;
  }

  if (accion.id === null) {
    estado.asientos[accion.asiento] = null;
    return null;
  }

  const persona = buscarPersona(estado, accion.id);

  if (!persona) {
    return ERRORES.sinPersona;
  }

  // Si ya estaba en el otro asiento, cambia de lado
  estado.asientos = estado.asientos.map((asiento) => (asiento === persona.id ? null : asiento));
  estado.asientos[accion.asiento] = persona.id;

  return null;
}

function configurar(estado, accion) {
  if (estado.fase !== 'lobby') {
    return ERRORES.fase;
  }

  if (accion.segundos !== undefined) {
    if (!RELOJES.includes(accion.segundos)) {
      return ERRORES.reloj;
    }

    estado.segundos = accion.segundos;
  }

  if (accion.revelarTipo !== undefined) {
    estado.revelarTipo = Boolean(accion.revelarTipo);
  }

  return null;
}

function iniciar(estado) {
  if (estado.fase !== 'lobby') {
    return ERRORES.fase;
  }

  const personas = estado.asientos.map((id) => buscarPersona(estado, id));

  if (personas.some((persona) => !persona)) {
    return ERRORES.faltan;
  }

  if (personas.some((persona) => !persona.conectado)) {
    return ERRORES.desconectado;
  }

  estado.fase = 'colocar';
  estado.numero += 1;
  estado.flotas = {};
  estado.listos = {};
  estado.disparos = [];
  estado.turno = null;
  estado.turnoHasta = null;
  estado.pausa = null;
  estado.ganador = null;
  estado.motivo = null;

  return null;
}

function fijarFlota(estado, id, flota, ahora, azar) {
  if (estado.fase !== 'colocar') {
    return ERRORES.fase;
  }

  if (estado.listos[id]) {
    return ERRORES.yaListo;
  }

  const limpia = limpiarFlota(flota);
  const error = validarFlota(limpia);

  if (error) {
    return error;
  }

  estado.flotas[id] = limpia;
  estado.listos[id] = true;

  // Con las dos flotas listas empieza el duelo; el primer turno se sortea
  if (estado.asientos.every((asiento) => estado.listos[asiento])) {
    estado.fase = 'jugando';
    estado.turno = estado.asientos[azar() < 0.5 ? 0 : 1];
    ponerReloj(estado, ahora);
  }

  return null;
}

function editar(estado, id) {
  if (estado.fase !== 'colocar') {
    return ERRORES.fase;
  }

  delete estado.listos[id];
  delete estado.flotas[id];

  return null;
}

function disparar(estado, id, accion, ahora) {
  if (estado.fase !== 'jugando') {
    return ERRORES.fase;
  }

  if (estado.pausa) {
    return ERRORES.pausa;
  }

  // Reintento de la misma solicitud: ya se aplicó, no se repite
  if (accion.peticion && estado.disparos.some((disparo) => disparo.de === id && disparo.peticion === accion.peticion)) {
    return null;
  }

  if (estado.turno !== id) {
    return ERRORES.turno;
  }

  const casilla = String(accion.casilla ?? '').toUpperCase();

  if (!coordValida(casilla)) {
    return ERRORES.coordenada;
  }

  if (estado.disparos.some((disparo) => disparo.de === id && disparo.casilla === casilla)) {
    return ERRORES.repetido;
  }

  const defensor = rival(estado, id);
  const flota = estado.flotas[defensor];
  const barco = barcoEn(flota, casilla);
  let resultado = 'agua';

  if (barco) {
    const tocadas = new Set(estado.disparos.filter((disparo) => disparo.de === id).map((disparo) => disparo.casilla));

    tocadas.add(casilla);
    resultado = flota[barco.id].every((parte) => tocadas.has(parte)) ? 'hundido' : 'tocado';
  }

  estado.disparos.push({
    n: estado.disparos.length + 1,
    de: id,
    a: defensor,
    casilla,
    resultado,
    barco: barco?.id ?? null,
    peticion: limpiarTexto(accion.peticion, 64) || null,
  });

  if (hundidos(estado.disparos, defensor).length === BARCOS.length) {
    terminar(estado, id, 'flota');
    return null;
  }

  estado.turno = defensor;
  ponerReloj(estado, ahora);

  return null;
}

// Se acabó el tiempo: el turno pasa sin disparo
function vencer(estado, ahora) {
  if (estado.fase !== 'jugando' || estado.pausa || !estado.turnoHasta || ahora < estado.turnoHasta) {
    return ERRORES.fase;
  }

  estado.turno = rival(estado, estado.turno);
  ponerReloj(estado, ahora);

  return null;
}

// Con un jugador sin señal, el anfitrión da la victoria al que sigue
function otorgar(estado) {
  if (!estado.pausa) {
    return ERRORES.fase;
  }

  const presente = estado.asientos.find((id) => buscarPersona(estado, id)?.conectado);

  if (!presente) {
    return ERRORES.desconectado;
  }

  terminar(estado, presente, 'abandono');

  return null;
}

function nuevoDuelo(estado) {
  if (estado.fase !== 'fin') {
    return ERRORES.fase;
  }

  estado.personas = estado.personas.filter((persona) => persona.conectado);
  estado.asientos = estado.asientos.map((id) => (buscarPersona(estado, id) ? id : null));
  estado.fase = 'lobby';
  estado.flotas = {};
  estado.listos = {};
  estado.disparos = [];
  estado.turno = null;
  estado.turnoHasta = null;
  estado.pausa = null;
  estado.ganador = null;
  estado.motivo = null;

  return null;
}

function accionDeJugador(estado, accion, ahora, azar) {
  if (!sentado(estado, accion.id)) {
    return ERRORES.noJuegas;
  }

  if (accion.tipo === 'flota') {
    return fijarFlota(estado, accion.id, accion.flota, ahora, azar);
  }

  if (accion.tipo === 'editar') {
    return editar(estado, accion.id);
  }

  return disparar(estado, accion.id, accion, ahora);
}

// Aplica una acción sobre una copia. Devuelve { estado, error }.
export function aplicar(anterior, accion, ahora = Date.now(), azar = Math.random) {
  const estado = structuredClone(anterior);
  let error = null;

  if (accion.tipo === 'unir') {
    error = unir(estado, accion, ahora);
  } else if (accion.tipo === 'salir') {
    salir(estado, accion.id, ahora);
  } else if (accion.tipo === 'reanudar') {
    reanudar(estado, ahora);
  } else if (ACCIONES_JUGADOR.includes(accion.tipo)) {
    error = accionDeJugador(estado, accion, ahora, azar);
  } else if (accion.tipo === 'sentar') {
    error = sentar(estado, accion);
  } else if (accion.tipo === 'configurar') {
    error = configurar(estado, accion);
  } else if (accion.tipo === 'iniciar') {
    error = iniciar(estado);
  } else if (accion.tipo === 'vencer') {
    error = vencer(estado, ahora);
  } else if (accion.tipo === 'otorgar') {
    error = otorgar(estado);
  } else if (accion.tipo === 'nuevoDuelo') {
    error = nuevoDuelo(estado);
  } else {
    error = ERRORES.desconocido;
  }

  return error ? { estado: anterior, error } : { estado, error: null };
}

// Lo que puede ver cada quien. Sin id: vista pública para monitor, proyector y espectadores.
export function vista(estado, id = null) {
  const fin = estado.fase === 'fin';

  const disparos = estado.disparos.map((disparo) => {
    const nombrar = fin || disparo.resultado === 'hundido' || (disparo.resultado === 'tocado' && estado.revelarTipo) || disparo.a === id;

    return {
      n: disparo.n,
      de: disparo.de,
      a: disparo.a,
      casilla: disparo.casilla,
      resultado: disparo.resultado,
      barco: nombrar ? disparo.barco : null,
    };
  });

  const flotas = {};

  for (const [dueno, flota] of Object.entries(estado.flotas)) {
    if (fin || dueno === id) {
      flotas[dueno] = flota;
    }
  }

  return {
    codigo: estado.codigo,
    fase: estado.fase,
    numero: estado.numero,
    personas: estado.personas,
    asientos: estado.asientos,
    revelarTipo: estado.revelarTipo,
    segundos: estado.segundos,
    listos: estado.listos,
    disparos,
    flotas,
    turno: estado.turno,
    turnoHasta: estado.turnoHasta,
    pausa: estado.pausa,
    ganador: estado.ganador,
    motivo: estado.motivo,
  };
}
