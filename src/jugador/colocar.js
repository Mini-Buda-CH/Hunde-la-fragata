// Colocación de la flota en el celular: arrastrar, tocar o teclado

import { BARCOS, barcoPorId, casillasDesde, flotaAleatoria, leer } from '../flota/flota.js';
import { esc, icono, tablero } from '../comun/html.js';

// Borrador: { barco: { inicio: 'A1', horizontal: true } }
export function casillasDe(borrador, id) {
  const pieza = borrador[id];

  return pieza ? casillasDesde(pieza.inicio, barcoPorId(id).largo, pieza.horizontal) : null;
}

export function flotaDe(borrador) {
  const flota = {};

  for (const barco of BARCOS) {
    flota[barco.id] = casillasDe(borrador, barco.id) ?? [];
  }

  return flota;
}

export function completo(borrador) {
  return BARCOS.every((barco) => casillasDe(borrador, barco.id));
}

// Casillas que ocuparía el barco o null si se sale o pisa otro
export function cabe(borrador, id, inicio, horizontal) {
  const casillas = casillasDesde(inicio, barcoPorId(id).largo, horizontal);

  if (!casillas) {
    return null;
  }

  const otras = new Set(BARCOS.filter((barco) => barco.id !== id).flatMap((barco) => casillasDe(borrador, barco.id) ?? []));

  return casillas.some((casilla) => otras.has(casilla)) ? null : casillas;
}

export function borradorAleatorio() {
  const flota = flotaAleatoria();
  const borrador = {};

  for (const barco of BARCOS) {
    const [primera, segunda] = flota[barco.id];

    borrador[barco.id] = {
      inicio: primera,
      horizontal: leer(primera).fila === leer(segunda).fila,
    };
  }

  return borrador;
}

function celdas(borrador, seleccion) {
  const lista = {};

  for (const barco of BARCOS) {
    for (const casilla of casillasDe(borrador, barco.id) ?? []) {
      lista[casilla] = {
        clase: `barco ${barco.id === seleccion ? 'seleccionado' : ''}`,
        barco: barco.id,
      };
    }
  }

  return lista;
}

function muelle(borrador, seleccion) {
  const piezas = BARCOS.map((barco) => {
    const puesto = Boolean(borrador[barco.id]);
    const segmentos = '<i></i>'.repeat(barco.largo);

    return `
      <li>
        <button type="button" class="pieza ${puesto ? 'puesta' : ''}" data-accion="elegir" data-valor="${barco.id}" data-barco="${barco.id}" aria-pressed="${barco.id === seleccion}">
          <span class="segmentos" aria-hidden="true">${segmentos}</span>
          <span>${barco.nombre} <small>${barco.largo}</small></span>
        </button>
      </li>
    `;
  });

  return `<ul class="muelle" aria-label="Barcos">${piezas.join('')}</ul>`;
}

export function vistaColocar(ctx) {
  const { borrador, seleccion } = ctx;
  const elegido = barcoPorId(seleccion);
  const pista = elegido ? `${esc(elegido.nombre)}: toca una casilla para su proa o arrástralo. Doble toque o <kbd>R</kbd> para girar.` : 'Arrastra cada barco al mar, o elige uno y toca una casilla.';

  // Las casillas con barco llevan su id para poder arrastrarlo desde el mar
  const rejilla = tablero({ celdas: celdas(borrador, seleccion), accion: 'colocar', etiqueta: 'Tu mar: coloca tus barcos', clase: 'colocando' })
    .replace(/data-valor="([A-J]\d+)"/g, (texto, casilla) => {
      const barco = BARCOS.find((pieza) => casillasDe(borrador, pieza.id)?.includes(casilla));

      return barco ? `${texto} data-barco="${barco.id}"` : texto;
    });

  return `
    <section class="tarjeta colocar">
      <h2 class="subtitulo">Esconde tu flota</h2>
      <p class="tenue">${pista}</p>
      ${rejilla}
      ${muelle(borrador, seleccion)}
      <div class="grupo">
        <button type="button" class="fantasma" data-accion="girar" ${elegido ? '' : 'disabled'}>${icono('girar')}Girar</button>
        <button type="button" class="fantasma" data-accion="aleatorio">${icono('azar')}Aleatorio</button>
      </div>
    </section>
  `;
}

let finArrastre = 0;

// Tras arrastrar, el clic que sigue no cuenta como toque
export function recienArrastrado() {
  return Date.now() - finArrastre < 400;
}

// Arrastre con eventos de puntero. Llama a soltar(barco, casilla, horizontal) al terminar.
export function activarArrastre(raiz, { borrador, horizontalDe, soltar }) {
  let arrastre = null;

  function limpiar() {
    raiz.querySelectorAll('.previa, .previa-mal').forEach((celda) => celda.classList.remove('previa', 'previa-mal'));
  }

  function casillaBajo(x, y) {
    return document.elementFromPoint(x, y)?.closest('.mar[data-valor]')?.dataset.valor ?? null;
  }

  function mover(evento) {
    if (!arrastre) {
      return;
    }

    const lejos = Math.hypot(evento.clientX - arrastre.x, evento.clientY - arrastre.y) > 6;

    if (!arrastre.fantasma && !lejos) {
      return;
    }

    if (!arrastre.fantasma) {
      const fantasma = document.createElement('div');

      // Del mismo tamaño que las casillas del mar
      arrastre.lado = raiz.querySelector('.colocando .mar')?.getBoundingClientRect().width ?? 32;
      fantasma.className = `fantasma-barco ${arrastre.horizontal ? '' : 'vertical'}`;
      fantasma.style.setProperty('--lado', `${arrastre.lado}px`);
      fantasma.innerHTML = '<i></i>'.repeat(barcoPorId(arrastre.id).largo);
      document.body.append(fantasma);
      arrastre.fantasma = fantasma;
    }

    evento.preventDefault();
    arrastre.fantasma.style.translate = `${evento.clientX - arrastre.lado / 2}px ${evento.clientY - arrastre.lado / 2}px`;
    limpiar();

    const inicio = casillaBajo(evento.clientX, evento.clientY);

    arrastre.inicio = inicio;

    if (!inicio) {
      return;
    }

    const largo = barcoPorId(arrastre.id).largo;
    const valido = cabe(borrador(), arrastre.id, inicio, arrastre.horizontal);
    const casillas = valido ?? casillasDesde(inicio, largo, arrastre.horizontal) ?? [inicio];

    for (const casilla of casillas) {
      raiz.querySelector(`.mar[data-valor="${casilla}"]`)?.classList.add(valido ? 'previa' : 'previa-mal');
    }
  }

  function terminar() {
    if (!arrastre) {
      return;
    }

    const { fantasma, id, inicio, horizontal } = arrastre;

    arrastre = null;
    limpiar();

    if (!fantasma) {
      return;
    }

    fantasma.remove();

    finArrastre = Date.now();

    if (inicio) {
      soltar(id, inicio, horizontal);
    }
  }

  raiz.addEventListener('pointerdown', (evento) => {
    const pieza = evento.target.closest('.colocar [data-barco]');

    if (!pieza || evento.button > 0) {
      return;
    }

    arrastre = {
      id: pieza.dataset.barco,
      horizontal: horizontalDe(pieza.dataset.barco),
      x: evento.clientX,
      y: evento.clientY,
      fantasma: null,
      inicio: null,
    };
  });

  window.addEventListener('pointermove', mover, { passive: false });
  window.addEventListener('pointerup', terminar);
  window.addEventListener('pointercancel', terminar);
}
