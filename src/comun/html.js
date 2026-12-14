// Ayudas para armar HTML de las vistas

import { BARCOS, FILAS, TAMANO, barcoPorId, coord } from '../flota/flota.js';
import { buscarPersona, hundidos } from '../duelo/duelo.js';

export function esc(valor) {
  return String(valor ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function logo(clase = '') {
  return `<img class="logo ${clase}" src="assets/logo/logo-blanco.png" alt="Mini Buda" />`;
}

export function nombre(estado, id) {
  return buscarPersona(estado, id)?.nombre ?? 'Jugador';
}

// Color del asiento: uno o dos
export function colorAsiento(estado, id) {
  const indice = estado.asientos.indexOf(id);

  return indice === -1 ? '' : `style="--color-asiento: var(--jugador-${indice === 0 ? 'uno' : 'dos'})"`;
}

export function nombreBarco(id) {
  return barcoPorId(id)?.nombre ?? '';
}

// Textos de cada resultado
export const RESULTADO = {
  agua: 'Agua',
  tocado: 'Tocado',
  hundido: 'Hundido',
};

export function textoDisparo(disparo) {
  if (disparo.resultado === 'hundido') {
    return `Hundido: ${nombreBarco(disparo.barco)}`;
  }

  if (disparo.resultado === 'tocado' && disparo.barco) {
    return `Tocado: ${nombreBarco(disparo.barco)}`;
  }

  return RESULTADO[disparo.resultado];
}

// Iconos en trazo, sin emojis
const TRAZOS = {
  salir: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  proyector: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  sonido: '<path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  silencio: '<path d="M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/>',
  girar: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
  azar: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8h.01M16 16h.01M12 12h.01"/>',
};

export function icono(nombreIcono) {
  return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TRAZOS[nombreIcono]}</svg>`;
}

// Barra que se vacía hasta el final del turno
export function barraTiempo(hasta, total, ahora) {
  if (!hasta) {
    return '';
  }

  const pasado = Math.max(0, total - (hasta - ahora));

  return `<div class="tiempo" aria-hidden="true"><span style="animation-duration: ${total}ms; animation-delay: -${pasado}ms"></span></div>`;
}

// Estado de cada casilla: disparos de un atacante y, si se conoce, la flota del defensor
export function marcas(disparos, atacante, defensor, flota = null) {
  const celdas = {};
  const caidos = hundidos(disparos, defensor);

  if (flota) {
    for (const barco of BARCOS) {
      const clase = caidos.includes(barco.id) ? 'barco hundido' : 'barco';

      for (const casilla of flota[barco.id] ?? []) {
        celdas[casilla] = { clase, barco: barco.id };
      }
    }
  }

  const propios = disparos.filter((disparo) => disparo.de === atacante);

  for (const disparo of propios) {
    const previa = celdas[disparo.casilla];
    const hundida = previa?.clase.includes('hundido') || disparo.resultado === 'hundido';

    celdas[disparo.casilla] = {
      clase: `${previa ? 'barco ' : ''}${hundida ? 'hundido' : disparo.resultado}`,
      barco: previa?.barco,
    };
  }

  const ultimo = propios.at(-1);

  if (ultimo) {
    celdas[ultimo.casilla].clase += ' ultimo';
  }

  return celdas;
}

function etiquetaCasilla(casilla, celda) {
  if (!celda) {
    return casilla;
  }

  const partes = [casilla];

  if (celda.barco) {
    partes.push(nombreBarco(celda.barco));
  }

  for (const clave of ['agua', 'tocado', 'hundido']) {
    if (celda.clase.split(' ').includes(clave)) {
      partes.push(RESULTADO[clave].toLowerCase());
    }
  }

  return partes.join(', ');
}

// Cuadrícula de 10 por 10 con letras y números. Con accion, cada casilla es un botón.
export function tablero({ celdas = {}, accion = null, libres = null, etiqueta = 'Tablero', clase = '' }) {
  const partes = ['<span class="eje"></span>'];

  for (let columna = 0; columna < TAMANO; columna++) {
    partes.push(`<span class="eje">${columna + 1}</span>`);
  }

  for (let fila = 0; fila < TAMANO; fila++) {
    partes.push(`<span class="eje">${FILAS[fila]}</span>`);

    for (let columna = 0; columna < TAMANO; columna++) {
      const casilla = coord(fila, columna);
      const celda = celdas[casilla];
      const clases = `mar ${celda?.clase ?? ''}`;
      const texto = esc(etiquetaCasilla(casilla, celda));

      if (accion) {
        const apagada = libres && !libres.has(casilla) ? 'disabled' : '';

        partes.push(`<button type="button" class="${clases}" data-accion="${accion}" data-valor="${casilla}" aria-label="${texto}" ${apagada}></button>`);
      } else {
        partes.push(`<span class="${clases}" role="img" aria-label="${texto}"></span>`);
      }
    }
  }

  return `<div class="tablero ${clase}" role="group" aria-label="${esc(etiqueta)}">${partes.join('')}</div>`;
}

// Los cinco barcos de un defensor, tachados los hundidos
export function flotaRestante(disparos, defensor) {
  const caidos = hundidos(disparos, defensor);

  const fichas = BARCOS.map((barco) => {
    const fuera = caidos.includes(barco.id);
    const segmentos = '<i></i>'.repeat(barco.largo);

    return `<li class="${fuera ? 'fuera' : ''}" title="${barco.nombre}${fuera ? ' hundido' : ''}"><span class="segmentos" aria-hidden="true">${segmentos}</span><span class="nombre-barco">${barco.nombre}</span></li>`;
  });

  return `<ul class="flota-restante" aria-label="${BARCOS.length - caidos.length} de ${BARCOS.length} a flote">${fichas.join('')}</ul>`;
}

// Solo repinta si el HTML cambió, para no cortar animaciones
const ultimoHtml = new WeakMap();

export function pintar(elemento, html) {
  if (!elemento || ultimoHtml.get(elemento) === html) {
    return;
  }

  ultimoHtml.set(elemento, html);
  elemento.innerHTML = html;
}

// Monta la estructura fija de una vista una sola vez
export function esqueleto(raiz, nombreVista, html) {
  if (raiz.dataset.vista === nombreVista) {
    return;
  }

  raiz.dataset.vista = nombreVista;
  raiz.innerHTML = html;
}

export function region(raiz, clave) {
  return raiz.querySelector(`[data-region="${clave}"]`);
}
