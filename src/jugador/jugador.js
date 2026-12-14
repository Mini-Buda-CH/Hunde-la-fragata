// Pantalla del celular: colocar la flota, disparar y ver la propia. Sin asiento, mirar.

import { rival, sentado } from '../duelo/duelo.js';
import { esc, logo, icono, nombre, colorAsiento, tablero, marcas, flotaRestante, textoDisparo, barraTiempo, pintar, esqueleto, region } from '../comun/html.js';
import { todasLasCoordenadas } from '../flota/flota.js';
import { columnas, centro } from '../proyector/proyector.js';
import { vistaColocar, completo } from './colocar.js';

// Textos de estado del jugador
const TEXTOS = {
  espera: 'Estás en la sala. El anfitrión elige quién juega.',
  sentado: (numero) => `Eres el Jugador ${numero}. Espera a que el anfitrión inicie el duelo.`,
  listo: 'Flota lista. Esperando al rival.',
  tuTurno: 'Tu turno',
  suTurno: (quien) => `Dispara ${quien}`,
  pausa: 'En pausa: un jugador perdió la señal',
  ganaste: 'Ganaste',
  perdiste: 'Perdiste',
  apunta: 'Toca una casilla del mar rival',
};

function resumen(estado) {
  const ultimo = estado.disparos.at(-1);

  return ultimo ? `${nombre(estado, ultimo.de)}: ${ultimo.casilla}, ${textoDisparo(ultimo).toLowerCase()}` : 'Aún no hay disparos.';
}

function cabeza(estado, yo, texto, ahora) {
  const turno = estado.fase === 'jugando' && !estado.pausa && estado.turno === yo.id;
  const reloj = turno && estado.segundos ? barraTiempo(estado.turnoHasta, estado.segundos * 1000, ahora) : '';
  const detalle = estado.fase === 'colocar' ? '' : `<p class="tenue">${esc(resumen(estado))}</p>`;

  return `
    <div class="cabeza ${turno ? 'en-turno' : ''}" ${colorAsiento(estado, yo.id)}>
      <div class="cabeza-texto">
        <h1 class="subtitulo">${esc(texto)}</h1>
        ${detalle}
      </div>
    </div>
    ${reloj}
  `;
}

function titular(estado, yo) {
  if (estado.fase === 'fin') {
    return estado.ganador === yo.id ? TEXTOS.ganaste : TEXTOS.perdiste;
  }

  if (estado.pausa) {
    return TEXTOS.pausa;
  }

  return estado.turno === yo.id ? TEXTOS.tuTurno : TEXTOS.suTurno(nombre(estado, estado.turno));
}

function puedoDisparar(estado, yo) {
  return estado.fase === 'jugando' && !estado.pausa && estado.turno === yo.id;
}

// Duelo en curso o terminado para quien juega
function duelo(estado, ctx) {
  const { yo, mira } = ctx;
  const otro = rival(estado, yo.id);
  const puedo = puedoDisparar(estado, yo);
  const usadas = new Set(estado.disparos.filter((disparo) => disparo.de === yo.id).map((disparo) => disparo.casilla));
  const libres = new Set(todasLasCoordenadas().filter((casilla) => !usadas.has(casilla)));
  const objetivo = marcas(estado.disparos, yo.id, otro, estado.flotas[otro] ?? null);

  if (puedo && mira && libres.has(mira)) {
    objetivo[mira] = { clase: 'mira' };
  }

  const propio = marcas(estado.disparos, otro, yo.id, estado.flotas[yo.id] ?? null);

  return `
    <section class="tarjeta">
      <h2 class="subtitulo">Mar de ${esc(nombre(estado, otro))}</h2>
      ${tablero({ celdas: objetivo, accion: puedo ? 'apuntar' : null, libres, etiqueta: `Mar de ${nombre(estado, otro)}`, clase: 'objetivo' })}
      ${flotaRestante(estado.disparos, otro)}
    </section>
    <section class="tarjeta">
      <h2 class="subtitulo">Tu flota</h2>
      ${tablero({ celdas: propio, etiqueta: 'Tu flota y los disparos que recibiste', clase: 'propio' })}
    </section>
  `;
}

function pie(estado, ctx) {
  const { yo, mira } = ctx;

  if (estado.fase === 'colocar' && !estado.listos[yo.id]) {
    const listo = completo(ctx.borrador);

    return `<button class="primario grande" data-accion="listo" ${listo ? '' : 'disabled'}>${listo ? 'Flota lista' : 'Coloca los cinco barcos'}</button>`;
  }

  if (estado.fase === 'colocar') {
    return '<button class="fantasma" data-accion="editar">Cambiar flota</button>';
  }

  if (!puedoDisparar(estado, yo)) {
    return '';
  }

  return `<button class="primario grande" data-accion="disparar" ${mira ? '' : 'disabled'}>${mira ? `Disparar a ${mira}` : TEXTOS.apunta}</button>`;
}

function espectador(estado, ctx) {
  if (estado.fase === 'lobby') {
    return `<section class="tarjeta"><h1 class="subtitulo">Sala ${esc(estado.codigo)}</h1><p class="tenue">${TEXTOS.espera}</p></section>`;
  }

  const [uno, dos] = columnas(estado, ctx.ahora);

  return `<section class="tarjeta espectador">${centro(estado)}</section>${uno}${dos}`;
}

function cuerpo(estado, ctx) {
  const { yo } = ctx;

  if (!sentado(estado, yo.id)) {
    return espectador(estado, ctx);
  }

  if (estado.fase === 'lobby') {
    return `<section class="tarjeta" ${colorAsiento(estado, yo.id)}><h1 class="subtitulo">Sala ${esc(estado.codigo)}</h1><p class="tenue">${TEXTOS.sentado(estado.asientos.indexOf(yo.id) + 1)}</p></section>`;
  }

  if (estado.fase === 'colocar' && !estado.listos[yo.id]) {
    return vistaColocar(ctx);
  }

  if (estado.fase === 'colocar') {
    return `
      ${cabeza(estado, yo, TEXTOS.listo, ctx.ahora)}
      <section class="tarjeta"><h2 class="subtitulo">Tu flota</h2>${tablero({ celdas: marcas([], null, yo.id, estado.flotas[yo.id]), etiqueta: 'Tu flota' })}</section>
    `;
  }

  return `${cabeza(estado, yo, titular(estado, yo), ctx.ahora)}${duelo(estado, ctx)}`;
}

export function montarJugador(raiz, ctx) {
  const { estado, yo } = ctx;

  esqueleto(raiz, 'jugador', `
    <main class="jugador">
      <header class="barra">${logo()}<p class="clave-mini" data-region="sala"></p><button class="fantasma" data-accion="salir" aria-label="Salir de la sala">${icono('salir')}</button></header>
      <div class="jugador-cuerpo" data-region="cuerpo"></div>
      <div class="pie" data-region="pie"></div>
      <p class="solo-lector" role="status" data-region="lector"></p>
    </main>
  `);

  pintar(region(raiz, 'sala'), `<strong>${esc(yo.nombre)}</strong>Sala ${esc(estado.codigo)}`);
  pintar(region(raiz, 'cuerpo'), cuerpo(estado, ctx));
  pintar(region(raiz, 'pie'), sentado(estado, yo.id) ? pie(estado, ctx) : '');
  pintar(region(raiz, 'lector'), estado.disparos.length ? esc(resumen(estado)) : '');
}
