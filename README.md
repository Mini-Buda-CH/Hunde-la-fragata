# Batalla Naval

Duelo de batalla naval para una sala. Dos jugadores esconden su flota y disparan desde el celular, una laptop arbitra a ciegas y una pantalla proyectada muestra el duelo al público. Funciona entre navegadores con P2P (WebRTC por PeerJS), sin servidor propio.

## Cómo se juega

1. En la laptop: **Crear sala**. Aparece un QR y una clave de 5 letras. **Proyector** abre otra ventana para la TV.
2. Cada persona escanea el QR (o escribe la clave) y pone su nombre. Entra como espectador.
3. El monitor sienta a dos personas con **J1** y **J2**, elige si al acertar se nombra el barco y si hay reloj por disparo, e inicia.
4. Cada jugador esconde sus cinco barcos: arrastra cada pieza al tablero, doble toque o la tecla R para girar, o **Aleatorio**. Confirma con **Listo**. Con teclado, las flechas recorren el tablero.
5. Se sortea quién empieza. En su turno el jugador toca una casilla para apuntar y la toca otra vez (o pulsa **Disparar**) para tirar. La sala responde agua, tocado o hundido.
6. Gana quien hunde los cinco barcos del rival. Se revelan las dos flotas y la victoria se suma al marcador de la sesión.
7. Si un jugador pierde la señal o la laptop recarga, el duelo y el reloj se pausan; al volver sigue donde estaba. El monitor puede dar la victoria al que sigue conectado. Mientras la sala está abierta, la pantalla de la laptop no se apaga.

Reglas completas en [docs/requerimientos.md](docs/requerimientos.md) y en el [manual](docs/manual-batalla-naval.md).

## Tecnologías

- HTML, CSS y JavaScript con módulos nativos. Sin compilación.
- [PeerJS](https://peerjs.com/) para la conexión P2P y [qrcode](https://www.npmjs.com/package/qrcode) para el QR, cargados desde jsDelivr con el import map de `index.html`.
- Sonidos con Web Audio, sin archivos. Vibración del celular con `navigator.vibrate`.

## Estructura

```
index.html                 página única
manifest.webmanifest       instalación como app
sw.js                      caché sin conexión
assets/logo/               logos e íconos
src/
  main.js                  une red, reglas y vistas
  flota/flota.js           coordenadas y validación de la flota (funciones puras)
  duelo/duelo.js           reglas del duelo y lo que ve cada quien (funciones puras)
  red/red.js               conexión P2P
  comun/                   ayudas de HTML y sonido
  inicio/                  portada y perfil
  monitor/                 lobby y panel del árbitro
  proyector/               tableros para el público
  jugador/                 colocar la flota y disparar en el celular
  estilos/                 tokens, base y componentes
docs/                      requerimientos y manual
```

## Licencia

MIT. Ver [LICENSE](LICENSE).
