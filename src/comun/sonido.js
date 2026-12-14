// Efectos cortos generados con Web Audio, sin archivos

let contexto = null;

function audio() {
  contexto ??= new AudioContext();

  if (contexto.state === 'suspended') {
    contexto.resume();
  }

  return contexto;
}

// Ruido que baja de agudo a grave: salpicadura
function salpicar(ctx, inicio) {
  const duracion = 0.5;
  const muestras = ctx.createBuffer(1, ctx.sampleRate * duracion, ctx.sampleRate);
  const datos = muestras.getChannelData(0);

  for (let i = 0; i < datos.length; i++) {
    datos[i] = (Math.random() * 2 - 1) * (1 - i / datos.length);
  }

  const fuente = ctx.createBufferSource();
  const filtro = ctx.createBiquadFilter();
  const volumen = ctx.createGain();

  fuente.buffer = muestras;
  filtro.type = 'lowpass';
  filtro.frequency.setValueAtTime(3000, inicio);
  filtro.frequency.exponentialRampToValueAtTime(300, inicio + duracion);
  volumen.gain.value = 0.35;

  fuente.connect(filtro).connect(volumen).connect(ctx.destination);
  fuente.start(inicio);
}

// Golpe grave: impacto
function golpe(ctx, inicio, largo = 0.35) {
  const oscilador = ctx.createOscillator();
  const volumen = ctx.createGain();

  oscilador.type = 'triangle';
  oscilador.frequency.setValueAtTime(160, inicio);
  oscilador.frequency.exponentialRampToValueAtTime(40, inicio + largo);
  volumen.gain.setValueAtTime(0.6, inicio);
  volumen.gain.exponentialRampToValueAtTime(0.001, inicio + largo);

  oscilador.connect(volumen).connect(ctx.destination);
  oscilador.start(inicio);
  oscilador.stop(inicio + largo);
}

export function sonar(resultado) {
  try {
    const ctx = audio();
    const ahora = ctx.currentTime;

    if (resultado === 'agua') {
      salpicar(ctx, ahora);
    } else if (resultado === 'tocado') {
      golpe(ctx, ahora);
    } else {
      golpe(ctx, ahora);
      golpe(ctx, ahora + 0.18, 0.8);
    }
  } catch {
    // Navegador sin Web Audio: el juego sigue en silencio
  }
}
