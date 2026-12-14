// Pantalla para el público: los dos tableros de disparos, el turno y el último disparo

import { rival } from '../duelo/duelo.js';
import { esc, logo, nombre, colorAsiento, tablero, marcas, flotaRestante, textoDisparo, barraTiempo, pintar, esqueleto, region } from '../comun/html.js';
import { montarLobby } from '../monitor/lobby.js';

// Una columna por jugador: su tablero de disparos sobre el mar del rival
export function columnas(estado, ahora) {
  return estado.asientos.map((atacante) => {
    const defensor = rival(estado, atacante);
    const flota = estado.flotas[defensor] ?? null;
    const turno = estado.turno === atacante;
    const insignia = turno ? '<span class="pastilla">Dispara</span>' : '';
    const reloj = turno && estado.segundos ? barraTiempo(estado.turnoHasta, estado.segundos * 1000, ahora) : '';

    return `
      <section class="columna ${turno ? 'en-turno' : ''}" ${colorAsiento(estado, atacante)}>
        <header class="columna-cabeza">
          <span class="ficha-color"></span>
          <h2 class="subtitulo">${esc(nombre(estado, atacante))}</h2>
          ${insignia}
        </header>
        ${reloj}
        ${tablero({ celdas: marcas(estado.disparos, atacante, defensor, flota), etiqueta: `Disparos de ${nombre(estado, atacante)} al mar de ${nombre(estado, defensor)}` })}
        <p class="tenue">Flota de ${esc(nombre(estado, defensor))}</p>
        ${flotaRestante(estado.disparos, defensor)}
      </section>
    `;
  });
}

export function ultimoDisparo(estado) {
  const disparo = estado.disparos.at(-1);

  if (!disparo) {
    return `<p class="cuerpo">Empieza ${esc(nombre(estado, estado.turno))}.</p>`;
  }

  return `
    <div class="impacto ${disparo.resultado}" data-n="${disparo.n}">
      <p class="impacto-casilla">${disparo.casilla}</p>
      <p class="impacto-texto">${esc(textoDisparo(disparo))}</p>
      <p class="tenue">Disparo ${disparo.n} de ${esc(nombre(estado, disparo.de))}</p>
    </div>
  `;
}

export function centro(estado) {
  if (estado.fase === 'colocar') {
    const listos = estado.asientos.map((id) => {
      const listo = estado.listos[id];

      return `<li ${colorAsiento(estado, id)}><span class="ficha-color"></span><span class="nombre">${esc(nombre(estado, id))}</span><span class="${listo ? 'pastilla' : 'tenue'}">${listo ? 'Flota lista' : 'Colocando'}</span></li>`;
    });

    return `
      <div class="aviso-centro">
        <h2 class="subtitulo">Colocando flotas</h2>
        <p class="tenue">Cada jugador esconde sus cinco barcos en su celular.</p>
        <ul class="ganadores">${listos.join('')}</ul>
      </div>
    `;
  }

  if (estado.fase === 'fin') {
    const disparos = estado.disparos.filter((disparo) => disparo.de === estado.ganador).length;
    const motivo = estado.motivo === 'abandono' ? 'El rival se desconectó.' : `Hundió la flota completa en ${disparos} disparos.`;

    return `
      <div class="anuncio" ${colorAsiento(estado, estado.ganador)}>
        <p class="titulo">Victoria</p>
        <p class="anuncio-nombres">${esc(nombre(estado, estado.ganador))}</p>
        <p class="tenue">${motivo}</p>
      </div>
    `;
  }

  const pausa = estado.pausa ? '<p class="pastilla pausa">En pausa: un jugador perdió la señal</p>' : '';

  return `${pausa}${ultimoDisparo(estado)}`;
}

export function montarProyector(raiz, ctx) {
  const { estado, ahora } = ctx;

  if (estado.fase === 'lobby') {
    montarLobby(raiz, ctx);
    return;
  }

  esqueleto(raiz, 'proyector', `
    <main class="proyector-vista">
      <header class="barra">${logo()}<p class="clave-mini" data-region="sala"></p></header>
      <div class="proyector-columna" data-region="uno"></div>
      <section class="proyector-centro" data-region="centro" aria-live="polite"></section>
      <div class="proyector-columna" data-region="dos"></div>
    </main>
  `);

  const [uno, dos] = columnas(estado, ahora);

  pintar(region(raiz, 'sala'), `Sala <strong>${esc(estado.codigo)}</strong>`);
  pintar(region(raiz, 'uno'), uno);
  pintar(region(raiz, 'centro'), centro(estado));
  pintar(region(raiz, 'dos'), dos);
}
