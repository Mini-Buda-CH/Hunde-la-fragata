// Portada y perfil antes de entrar a una sala

import { esc, logo } from '../comun/html.js';

function portada(ctx) {
  return `
    <main class="inicio">
      ${logo('logo-grande')}
      <h1 class="titulo">Batalla Naval</h1>
      <p class="cuerpo">Dos flotas escondidas, un disparo por turno y toda la sala mirando la pantalla grande.</p>
      <div class="acciones">
        <button class="primario grande" data-accion="crear">Crear sala</button>
        <form class="unirse" data-formulario="unirse">
          <label for="codigo">¿Ya hay una sala? Escribe su clave</label>
          <div class="fila">
            <input id="codigo" name="codigo" autocomplete="off" autocapitalize="characters" maxlength="5" placeholder="ABCDE" value="${esc(ctx.codigo)}" required />
            <button class="secundario" type="submit">Unirme</button>
          </div>
        </form>
      </div>
    </main>
  `;
}

function perfil(ctx) {
  return `
    <main class="inicio perfil">
      ${logo()}
      <h1 class="titulo">Sala ${esc(ctx.codigo)}</h1>
      <form class="formulario" data-formulario="perfil">
        <label for="nombre">Tu nombre</label>
        <input id="nombre" name="nombre" maxlength="20" autocomplete="nickname" value="${esc(ctx.yo.nombre)}" required />
        <p class="tenue">Entras como espectador. El anfitrión elige quién juega.</p>
        <button class="primario grande" type="submit">Entrar</button>
        <button class="fantasma" type="button" data-accion="volver">Volver</button>
      </form>
    </main>
  `;
}

export function montarInicio(raiz, ctx) {
  const nombreVista = `inicio-${ctx.pantalla}`;

  if (raiz.dataset.vista === nombreVista) {
    return;
  }

  raiz.dataset.vista = nombreVista;
  raiz.innerHTML = ctx.pantalla === 'perfil' ? perfil(ctx) : portada(ctx);
}
