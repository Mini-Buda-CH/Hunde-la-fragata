// Panel del anfitrión: árbitro a ciegas. Usa la vista pública, nunca las flotas ocultas.

import { buscarPersona } from '../duelo/duelo.js';
import { esc, logo, icono, nombre, colorAsiento, textoDisparo, pintar, esqueleto, region } from '../comun/html.js';
import { montarLobby, textoReloj } from './lobby.js';
import { columnas, centro } from '../proyector/proyector.js';

function mandos(estado) {
  if (estado.fase === 'fin') {
    return '<button class="primario grande" data-accion="nuevoDuelo">Nuevo duelo</button><p class="tenue">Vuelves al lobby para cambiar jugadores.</p>';
  }

  if (estado.pausa) {
    const presente = estado.asientos.find((id) => buscarPersona(estado, id)?.conectado);
    const otorgar = presente ? `<button class="secundario" data-accion="otorgar">Dar la victoria a ${esc(nombre(estado, presente))}</button>` : '';

    return `
      <div class="reclamo">
        <h2 class="subtitulo">En pausa</h2>
        <p>Un jugador perdió la señal. Si vuelve, sigue donde estaba.</p>
        ${otorgar}
      </div>
    `;
  }

  if (estado.fase === 'colocar') {
    return '<p class="tenue">Esperando a que los dos jugadores confirmen su flota.</p>';
  }

  return `<p class="tenue">Turno de <strong>${esc(nombre(estado, estado.turno))}</strong>. ${textoReloj(estado.segundos)}.</p>`;
}

function registro(estado) {
  if (estado.disparos.length === 0) {
    return '<p class="tenue">Aún no hay disparos.</p>';
  }

  // El más reciente primero para que siempre se vea
  const filas = estado.disparos.map((disparo) => `
    <li class="${disparo.resultado}" ${colorAsiento(estado, disparo.de)}>
      <span class="dato">${disparo.n}</span>
      <span class="ficha-color"></span>
      <span class="nombre">${esc(nombre(estado, disparo.de))}</span>
      <strong>${disparo.casilla}</strong>
      <span class="resultado-texto">${esc(textoDisparo(disparo))}</span>
    </li>
  `).reverse();

  return `<ol class="bitacora">${filas.join('')}</ol>`;
}

function marcador(estado) {
  const filas = [...estado.personas]
    .filter((persona) => persona.victorias > 0 || estado.asientos.includes(persona.id))
    .sort((a, b) => b.victorias - a.victorias)
    .map((persona) => `
      <li class="${persona.conectado ? '' : 'desconectado'}" ${colorAsiento(estado, persona.id)}>
        <span class="ficha-color"></span>
        <span class="nombre">${esc(persona.nombre)}</span>
        ${persona.conectado ? '' : '<span class="etiqueta-roja">Sin señal</span>'}
        <span class="dato puntos">${persona.victorias}</span>
      </li>
    `);

  return `<ul class="avance">${filas.join('')}</ul>`;
}

export function montarMonitor(raiz, ctx) {
  const { estado, ahora, sonido } = ctx;

  if (estado.fase === 'lobby') {
    montarLobby(raiz, ctx);
    return;
  }

  esqueleto(raiz, 'panel', `
    <main class="monitor panel">
      <header class="barra">
        ${logo()}
        <p class="clave-mini" data-region="sala"></p>
        <div class="mandos" data-region="barra"></div>
      </header>
      <div class="proyector-columna" data-region="uno"></div>
      <section class="panel-centro">
        <div class="tarjeta panel-actual" data-region="centro" aria-live="polite"></div>
        <div class="tarjeta" data-region="mandos"></div>
        <div class="tarjeta desliza">
          <h2 class="subtitulo">Registro</h2>
          <div data-region="registro"></div>
        </div>
        <div class="tarjeta">
          <h2 class="subtitulo">Victorias</h2>
          <div data-region="marcador"></div>
        </div>
      </section>
      <div class="proyector-columna" data-region="dos"></div>
    </main>
  `);

  const [uno, dos] = columnas(estado, ahora);

  pintar(region(raiz, 'sala'), `Sala <strong>${esc(estado.codigo)}</strong> · Duelo ${estado.numero}`);
  pintar(region(raiz, 'barra'), `
    <button class="fantasma" data-accion="sonido" aria-pressed="${sonido}">${icono(sonido ? 'sonido' : 'silencio')}Sonido</button>
    <button class="fantasma" data-accion="abrirProyector">${icono('proyector')}Proyector</button>
    <button class="fantasma" data-accion="salir">${icono('salir')}Salir</button>
  `);
  pintar(region(raiz, 'uno'), uno);
  pintar(region(raiz, 'centro'), centro(estado));
  pintar(region(raiz, 'mandos'), mandos(estado));
  pintar(region(raiz, 'registro'), registro(estado));
  pintar(region(raiz, 'marcador'), marcador(estado));
  pintar(region(raiz, 'dos'), dos);
}
