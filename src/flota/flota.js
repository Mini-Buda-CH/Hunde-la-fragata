// Tablero de 10 por 10 y flota clásica. Funciones puras.

export const FILAS = 'ABCDEFGHIJ';

export const TAMANO = 10;

export const BARCOS = [
  { id: 'portaaviones', nombre: 'Portaaviones', largo: 5 },
  { id: 'acorazado', nombre: 'Acorazado', largo: 4 },
  { id: 'destructor', nombre: 'Destructor', largo: 3 },
  { id: 'submarino', nombre: 'Submarino', largo: 3 },
  { id: 'patrullero', nombre: 'Patrullero', largo: 2 },
];

export const CASILLAS_FLOTA = BARCOS.reduce((suma, barco) => suma + barco.largo, 0);

// Textos de error al validar una flota
export const ERRORES_FLOTA = {
  forma: 'La flota no tiene los cinco barcos',
  largo: (nombre, largo) => `${nombre} ocupa ${largo} casillas`,
  fuera: (nombre) => `${nombre} se sale del tablero`,
  recto: (nombre) => `${nombre} debe ir recto, en horizontal o vertical`,
  hueco: (nombre) => `${nombre} no puede tener huecos`,
  encima: (casilla) => `Dos barcos comparten ${casilla}`,
};

export function barcoPorId(id) {
  return BARCOS.find((barco) => barco.id === id);
}

export function coord(fila, columna) {
  return `${FILAS[fila]}${columna + 1}`;
}

// Lee A1 a J10. Devuelve null si no es una coordenada del tablero.
export function leer(texto) {
  const partes = /^([A-J])(10|[1-9])$/.exec(String(texto ?? ''));

  if (!partes) {
    return null;
  }

  return {
    fila: FILAS.indexOf(partes[1]),
    columna: Number(partes[2]) - 1,
  };
}

export function coordValida(texto) {
  return leer(texto) !== null;
}

export function todasLasCoordenadas() {
  const lista = [];

  for (let fila = 0; fila < TAMANO; fila++) {
    for (let columna = 0; columna < TAMANO; columna++) {
      lista.push(coord(fila, columna));
    }
  }

  return lista;
}

// Casillas de un barco desde su proa. Null si se sale del tablero.
export function casillasDesde(inicio, largo, horizontal) {
  const origen = typeof inicio === 'string' ? leer(inicio) : inicio;

  if (!origen) {
    return null;
  }

  const lista = [];

  for (let i = 0; i < largo; i++) {
    const fila = origen.fila + (horizontal ? 0 : i);
    const columna = origen.columna + (horizontal ? i : 0);

    if (fila >= TAMANO || columna >= TAMANO) {
      return null;
    }

    lista.push(coord(fila, columna));
  }

  return lista;
}

// Comprueba un barco suelto: largo, límites, recto y continuo
function errorDeBarco(barco, casillas) {
  if (!Array.isArray(casillas) || casillas.length !== barco.largo) {
    return ERRORES_FLOTA.largo(barco.nombre, barco.largo);
  }

  const puntos = casillas.map(leer);

  if (puntos.some((punto) => punto === null)) {
    return ERRORES_FLOTA.fuera(barco.nombre);
  }

  const mismaFila = puntos.every((punto) => punto.fila === puntos[0].fila);
  const mismaColumna = puntos.every((punto) => punto.columna === puntos[0].columna);

  if (!mismaFila && !mismaColumna) {
    return ERRORES_FLOTA.recto(barco.nombre);
  }

  const eje = puntos.map((punto) => (mismaFila ? punto.columna : punto.fila)).sort((a, b) => a - b);

  for (let i = 1; i < eje.length; i++) {
    if (eje[i] !== eje[i - 1] + 1) {
      return ERRORES_FLOTA.hueco(barco.nombre);
    }
  }

  return null;
}

// Flota: { portaaviones: ['A1', ...], ... }. Devuelve el error o null.
export function validarFlota(flota) {
  if (!flota || typeof flota !== 'object') {
    return ERRORES_FLOTA.forma;
  }

  const claves = Object.keys(flota);

  if (claves.length !== BARCOS.length || BARCOS.some((barco) => !claves.includes(barco.id))) {
    return ERRORES_FLOTA.forma;
  }

  const ocupadas = new Set();

  for (const barco of BARCOS) {
    const error = errorDeBarco(barco, flota[barco.id]);

    if (error) {
      return error;
    }

    for (const casilla of flota[barco.id]) {
      if (ocupadas.has(casilla)) {
        return ERRORES_FLOTA.encima(casilla);
      }

      ocupadas.add(casilla);
    }
  }

  return null;
}

// Copia limpia con solo los cinco barcos y sus casillas
export function limpiarFlota(flota) {
  const copia = {};

  for (const barco of BARCOS) {
    const casillas = flota?.[barco.id];

    copia[barco.id] = Array.isArray(casillas) ? casillas.map(String) : [];
  }

  return copia;
}

export function barcoEn(flota, casilla) {
  return BARCOS.find((barco) => flota?.[barco.id]?.includes(casilla)) ?? null;
}

// Coloca los cinco barcos al azar sin solaparse. El contacto está permitido.
export function flotaAleatoria(azar = Math.random) {
  const flota = {};
  const ocupadas = new Set();

  for (const barco of BARCOS) {
    let casillas = null;

    while (!casillas) {
      const horizontal = azar() < 0.5;
      const fila = Math.floor(azar() * TAMANO);
      const columna = Math.floor(azar() * TAMANO);
      const intento = casillasDesde({ fila, columna }, barco.largo, horizontal);

      if (intento && intento.every((casilla) => !ocupadas.has(casilla))) {
        casillas = intento;
      }
    }

    casillas.forEach((casilla) => ocupadas.add(casilla));
    flota[barco.id] = casillas;
  }

  return flota;
}
