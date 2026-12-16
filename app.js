const escena = document.querySelector("a-scene");
const video = document.querySelector("#santaVideo");
const target = document.querySelector("#santaTarget");
const pantallaVideo = document.querySelector("#santaPantalla");
const boton = document.querySelector("#sonido");
const mensaje = document.querySelector(".mensaje");
const textoMensaje = document.querySelector(".mensaje p");

// La tarjeta mide 756 x 1008 px (3:4). En MindAR el ancho vale 1.
const ANCHO_TARJETA = 1;
const ALTO_TARJETA = 1008 / 756;

let tarjetaVisible = false;
let sonidoActivado = false;

// Ajusta el video a la tarjeta sin estirarlo
function ajustarVideo() {
  if (!video.videoWidth || !video.videoHeight) return;

  const proporcion = video.videoHeight / video.videoWidth;
  let ancho = ANCHO_TARJETA;
  let alto = ancho * proporcion;

  if (alto > ALTO_TARJETA) {
    alto = ALTO_TARJETA;
    ancho = alto / proporcion;
  }

  pantallaVideo.setAttribute("width", ancho);
  pantallaVideo.setAttribute("height", alto);
}

if (video.readyState >= 1) ajustarVideo();
video.addEventListener("loadedmetadata", ajustarVideo);

// Cuando MindAR reconoce la tarjeta
target.addEventListener("targetFound", () => {
  tarjetaVisible = true;
  mensaje.style.display = "none";
  video.muted = !sonidoActivado;
  video.play().catch((error) => {
    console.log("No se pudo reproducir el video:", error);
  });
});

// Cuando se aparta la tarjeta
target.addEventListener("targetLost", () => {
  tarjetaVisible = false;
  mensaje.style.display = "block";
  video.pause();
});

// El botón desbloquea el sonido con un toque del usuario
boton.addEventListener("click", async () => {
  sonidoActivado = true;
  video.muted = false;
  boton.textContent = "🔊 Sonido activado";

  try {
    await video.play(); // desbloquea la reproducción con audio
    if (!tarjetaVisible) video.pause();
  } catch (error) {
    console.log("No se pudo activar el sonido:", error);
  }
});

// Si la cámara no se pudo abrir (permiso negado, por ejemplo)
escena.addEventListener("arError", () => {
  mensaje.style.display = "block";
  textoMensaje.textContent =
    "No pudimos abrir la cámara. Da el permiso y vuelve a cargar la página.";
});