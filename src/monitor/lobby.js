// Lobby de la sala: lo comparten el monitor (con mandos) y el proyector (sin botones)

import { MAX_PERSONAS, RELOJES } from '../duelo/duelo.js';
import { esc, logo, icono, nombre, colorAsiento, pintar, esqueleto, region } from '../comun/html.js';

export function textoReloj(segundos) {
  return segundos ? `${segundos} s por disparo` : 'Sin reloj';
}

function ajustes(estado) {
  const tipos = [
    [false, 'Solo «tocado»'],
    [true, 'Nombrar el barco'],
  ];

  const botonesTipo = tipos.map(([valor, texto]) => {
    return `<button class="opcion" data-accion="revelar" data-valor="${valor}" aria-pressed="${estado.revelarTipo === valor}">${texto}</button>`;
  });

  const botonesReloj = RELOJES.map((segundos) => {
    return `<button class="opcion" data-accion="reloj" data-valor="${segundos}" aria-pressed="${estado.segundos === segundos}">${segundos ? `${segundos} s` : 'Sin reloj'}</button>`;
  });

  return `
    <div class="ajustes">
      <p class="etiqueta">Al acertar</p>
      <div class="grupo" role="group" aria-label="Al acertar">${botonesTipo.join('')}</div>
      <p class="etiqueta">Tiempo por disparo</p>
      <div class="grupo" role="group" aria-label="Tiempo por disparo">${botonesReloj.join('')}</div>
    </div>
  `;
}

function asientos(estado) {
  const filas = estado.asientos.map((id, indice) => {
    const quien = id ? esc(nombre(estado, id)) : '<span class="tenue">Libre</span>';
    const color = `style="--color-asiento: var(--jugador-${indice === 0 ? 'uno' : 'dos'})"`;

    return `
      <div class="asiento" ${color}>
        <span class="asiento-etiqueta">Jugador ${indice + 1}</span>
        <span class="asiento-nombre">${quien}</span>
      </div>
    `;
  });

  return `<div class="asientos">${filas[0]}<span class="contra" aria-hidden="true">vs</span>${filas[1]}</div>`;
}

function listaPersonas(estado, soloVer) {
  if (estado.personas.length === 0) {
    return '<p class="tenue">Esperando a que entre alguien.</p>';
  }

  const filas = estado.personas.map((persona) => {
    const asiento = estado.asientos.indexOf(persona.id);
    const clase = persona.conectado ? '' : 'desconectado';
    const victorias = persona.victorias ? `<span class="cuenta" title="Victorias">${persona.victorias} V</span>` : '';
    let mandos = '';

    if (!soloVer) {
      mandos = [0, 1].map((indice) => {
        const activo = asiento === indice;
        const accion = activo ? 'levantar' : 'sentar';
        const texto = activo ? `Quitar a ${persona.nombre} del asiento ${indice + 1}` : `Sentar a ${persona.nombre} como Jugador ${indice + 1}`;

        return `<button class="mini" data-accion="${accion}" data-valor="${indice}" data-persona="${esc(persona.id)}" aria-pressed="${activo}" aria-label="${esc(texto)}">J${indice + 1}</button>`;
      }).join('');
    }

    return `
      <li class="${clase}" ${colorAsiento(estado, persona.id)}>
        <span class="ficha-color"></span>
        <span class="nombre" title="${esc(persona.nombre)}">${esc(persona.nombre)}</span>
        ${victorias}
        ${mandos}
      </li>
    `;
  });

  return `<ul class="jugadores">${filas.join('')}</ul>`;
}

export function montarLobby(raiz, ctx) {
  const { estado, soloVer } = ctx;
  const barra = soloVer ? '' : `<button class="fantasma" data-accion="abrirProyector">${icono('proyector')}Proyector</button><button class="fantasma" data-accion="salir">${icono('salir')}Salir</button>`;

  esqueleto(raiz, `lobby-${soloVer}`, `
    <main class="monitor lobby ${soloVer ? 'solo-ver' : ''}">
      <header class="barra">${logo()}<div class="mandos">${barra}</div></header>
      <section class="lobby-sala">
        <h1 class="titulo">Batalla Naval</h1>
        <p class="cuerpo">Escanea el código o entra con la clave de sala.</p>
        <div class="lobby-codigo">
          <div class="qr" data-region="qr"></div>
          <p class="clave" data-region="clave"></p>
        </div>
      </section>
      <section class="lobby-panel">
        <div data-region="asientos"></div>
        <h2 class="subtitulo" data-region="titulo"></h2>
        <div class="lista-lobby" data-region="personas"></div>
        <div data-region="ajustes"></div>
        <div class="acciones" data-region="iniciar"></div>
      </section>
    </main>
  `);

  pintar(region(raiz, 'qr'), ctx.qr);
  pintar(region(raiz, 'clave'), `<span>${esc(estado.codigo)}</span><small>${esc(ctx.urlUnirse)}</small>`);
  pintar(region(raiz, 'asientos'), asientos(estado));
  pintar(region(raiz, 'titulo'), `En la sala ${estado.personas.length}/${MAX_PERSONAS}`);
  pintar(region(raiz, 'personas'), listaPersonas(estado, soloVer));

  if (soloVer) {
    pintar(region(raiz, 'ajustes'), `<p class="tenue">${estado.revelarTipo ? 'Al acertar se nombra el barco' : 'Al acertar solo se dice «tocado»'}. ${textoReloj(estado.segundos)}.</p>`);
    pintar(region(raiz, 'iniciar'), '<p class="tenue">El anfitrión iniciará el duelo.</p>');
    return;
  }

  const listos = estado.asientos.every((id) => estado.personas.some((persona) => persona.id === id && persona.conectado));

  pintar(region(raiz, 'ajustes'), ajustes(estado));
  pintar(region(raiz, 'iniciar'), `
    <button class="primario grande" data-accion="iniciar" ${listos ? '' : 'disabled'}>Iniciar duelo</button>
    <p class="tenue">${listos ? 'Cada jugador coloca su flota en su celular.' : 'Sienta a dos personas con J1 y J2.'}</p>
  `);
}
