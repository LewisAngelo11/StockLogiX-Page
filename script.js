const screens = [
  {
    id: "panel",
    title: "Panel de control",
    description: "Compara el costo de tu inventario con su valor potencial de venta. Elige un mes para revisar las entradas, ventas y mermas.",
  },
  {
    id: "inventario",
    title: "Inventario",
    description: "Filtra los productos por estado. El amarillo indica cuáles están por debajo del mínimo y el carrito muestra cuántas unidades reponer.",
  },
  {
    id: "consulta",
    title: "Consulta rápida",
    description: "Escanea o escribe un código para consultar las existencias, el precio y el margen del producto sin recorrer toda la lista.",
  },
  {
    id: "repuesto",
    back: "inventario",
    title: "Detalle del producto",
    description: "Compara las existencias con el mínimo que definiste. En este caso quedan tres unidades y necesitas una más para llegar a cuatro.",
  },
  {
    id: "alta",
    title: "Alta de productos",
    description: "Registra un producto con su cantidad inicial, mínimo, costo y precio de venta. StockLogiX calcula el margen y cuánto reponer.",
  },
  {
    id: "movimientos",
    title: "Movimientos",
    description: "Revisa las entradas y salidas por fecha. Abre cualquier movimiento para ver qué productos cambiaron, en qué cantidad y por qué.",
  },
  {
    id: "entrada",
    tab: "movimientos",
    title: "Nueva entrada",
    description: "Agrega productos al inventario por una compra o un ajuste. Antes de confirmar, revisa las cantidades y el costo total.",
  },
  {
    id: "salida",
    tab: "movimientos",
    title: "Nueva salida",
    description: "Registra una venta, una merma o un ajuste. Si es una venta, revisa el importe total y las unidades que saldrán del inventario.",
  },
  {
    id: "compra",
    back: "movimientos",
    title: "Detalle de entrada",
    description: "Verifica qué productos recibiste y cuánto costaron. Para cada uno puedes comparar las existencias antes y después de la entrada.",
    detail: true,
  },
  {
    id: "venta",
    back: "movimientos",
    title: "Detalle de venta",
    description: "Consulta el precio unitario, la cantidad y el importe de cada producto vendido. Revisa el total de la venta y cuántas unidades quedan.",
    detail: true,
  },
];

const gallery = document.querySelector("#galeria");
const preview = document.querySelector("#preview");
const demoDisplay = preview.querySelector(".display");
const zoomButton = gallery.querySelector(".zoom");
const picker = document.querySelector("#screen-picker");
const info = gallery.querySelector(".module-info");
const position = document.querySelector("#position");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let current = -1;

for (const screen of screens) {
  picker.add(new Option(screen.title, screen.id));
}

// Las capturas de compras y ventas se componen de dos partes sin datos personales.
function createCapture(screen) {
  const capture = document.createElement("span");
  capture.className = "capture";
  const parts = screen.detail ? [screen.id, screen.id + "-detalle"] : [screen.id];
  for (const part of parts) {
    const image = new Image();
    image.src = `assets/capturas/${part}.webp`;
    image.alt = "";
    capture.append(image);
  }
  return capture;
}

function screenIndex(id) {
  return screens.findIndex(screen => screen.id === id);
}

function updatePhone(display, screen) {
  const tabs = display.querySelector(".phone-menu");
  const back = display.querySelector(".phone-back");
  const hadFocus = tabs.contains(document.activeElement) || back === document.activeElement;
  tabs.hidden = Boolean(screen.back);
  back.hidden = !screen.back;

  if (screen.back) {
    back.dataset.tab = screen.back;
    back.setAttribute("aria-label", `Volver a ${screens[screenIndex(screen.back)].title}`);
  } else {
    for (const button of tabs.children) {
      if (button.dataset.tab === (screen.tab || screen.id)) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
    tabs.style.setProperty("--screen", `url("assets/capturas/${screen.id}.webp")`);
  }

  if (hadFocus) {
    const target = screen.back ? back : tabs.querySelector("[aria-current]");
    target.focus({ preventScroll: true });
  }
}

// Cada teléfono conserva su propia pantalla y su menú interactivo.
const phoneControls = document.querySelector("#phone-controls");
for (const display of document.querySelectorAll(".phone .display")) {
  display.append(phoneControls.content.cloneNode(true));
  const opener = display.querySelector("[data-screen]");
  if (opener) updatePhone(display, screens[screenIndex(opener.dataset.screen)]);

  display.addEventListener("click", event => {
    const button = event.target.closest("[data-tab]");
    if (!button) return;
    const index = screenIndex(button.dataset.tab);
    if (display === demoDisplay) {
      showScreen(index);
    } else {
      const screen = screens[index];
      opener.dataset.screen = screen.id;
      opener.setAttribute("aria-label", `Ver ${screen.title.toLowerCase()}`);
      opener.querySelector("img").src = `assets/capturas/${screen.id}.webp`;
      updatePhone(display, screen);
    }
  });
}

function showScreen(index) {
  const target = (index + screens.length) % screens.length;
  if (target === current) return;

  const animate = current !== -1 && !reducedMotion.matches;
  current = target;
  const screen = screens[current];
  const capture = createCapture(screen);
  demoDisplay.querySelector(".capture").replaceWith(capture);
  updatePhone(demoDisplay, screen);
  picker.value = screen.id;
  position.textContent = `${String(current + 1).padStart(2, "0")} / ${screens.length}`;
  document.querySelector("#demo-title").textContent = screen.title;
  document.querySelector("#description").textContent = screen.description;
  info.querySelector(".hint span").textContent = screen.back
    ? "Toca la flecha del celular para volver."
    : "Toca el menú inferior del celular.";

  if (animate) {
    const timing = { duration: 280, easing: "ease-out" };
    capture.animate([{ opacity: .35 }, { opacity: 1 }], timing);
    info.animate([
      { opacity: .35, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" },
    ], timing);
  }
  if (gallery.classList.contains("zoomed")) {
    gallery.scrollIntoView({ block: "start", behavior: "instant" });
  }
}

function setZoom(zoomed) {
  gallery.classList.toggle("zoomed", zoomed);
  zoomButton.setAttribute("aria-label", zoomed ? "Reducir captura" : "Ampliar captura");
}

function toggleZoom() {
  setZoom(!gallery.classList.contains("zoomed"));
  gallery.scrollIntoView({ block: "start", behavior: "instant" });
}

showScreen(0);
gallery.querySelector(".prev").addEventListener("click", () => showScreen(current - 1));
gallery.querySelector(".next").addEventListener("click", () => showScreen(current + 1));
picker.addEventListener("change", () => showScreen(picker.selectedIndex));
zoomButton.addEventListener("click", toggleZoom);
preview.addEventListener("click", event => {
  if (event.target.closest(".capture")) toggleZoom();
});
gallery.addEventListener("keydown", event => {
  if (event.target === picker || event.altKey || event.metaKey || event.ctrlKey) return;
  if (event.key === "Escape" && gallery.classList.contains("zoomed")) toggleZoom();
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  showScreen(current + (event.key === "ArrowLeft" ? -1 : 1));
});

// Los enlaces de la landing abren el módulo directamente en la galería.
document.querySelectorAll('a[href="#galeria"]').forEach(link => {
  link.addEventListener("click", () => {
    player.pause();
    setZoom(false);
    if (link.dataset.screen) showScreen(screenIndex(link.dataset.screen));
  });
});

let touchStart;
preview.addEventListener("touchstart", event => {
  touchStart = event.touches.length === 1 ? event.touches[0] : null;
});
preview.addEventListener("touchend", event => {
  if (!touchStart) return;
  const dx = event.changedTouches[0].clientX - touchStart.clientX;
  const dy = event.changedTouches[0].clientY - touchStart.clientY;
  if (Math.abs(dx) > Math.max(40, Math.abs(dy))) {
    if (event.cancelable) event.preventDefault();
    showScreen(current + Math.sign(-dx));
  }
});

// Solo se carga la grabación que el visitante elige reproducir.
const player = document.querySelector("#player");
const videoStage = document.querySelector(".video-stage");
const videoError = document.querySelector(".video-error");
const clips = document.querySelectorAll(".playlist button");
let selectedClip = document.querySelector(".playlist [aria-current]");

function updatePlaylist() {
  for (const clip of clips) {
    const playing = clip === selectedClip && !player.paused && !player.ended;
    clip.classList.toggle("playing", playing);
    const action = playing ? "Pausar" : "Reproducir";
    clip.setAttribute("aria-label", `${action} ${clip.querySelector("strong").textContent}`);
  }
}

function showVideoError() {
  videoError.hidden = false;
  videoError.querySelector("a").href = player.src;
  updatePlaylist();
}

async function playClip(clip) {
  if (clip === selectedClip && !player.paused) {
    player.pause();
    return;
  }
  if (clip !== selectedClip || !player.hasAttribute("src") || player.error) {
    selectedClip.removeAttribute("aria-current");
    selectedClip = clip;
    clip.setAttribute("aria-current", "true");
    player.setAttribute("aria-label", clip.querySelector("strong").textContent);
    player.src = `assets/videos/${clip.dataset.video}.mp4`;
  }
  videoError.hidden = true;
  const bounds = videoStage.getBoundingClientRect();
  if (bounds.top < header.offsetHeight - 1 || bounds.bottom > window.innerHeight) {
    videoStage.scrollIntoView({ block: "nearest", behavior: "instant" });
  }
  try {
    await player.play();
  } catch (error) {
    if (error.name !== "AbortError" && clip === selectedClip) showVideoError();
  }
}

for (const clip of clips) {
  const description = clip.querySelector("small");
  description.id = `video-${clip.dataset.video}`;
  clip.setAttribute("aria-describedby", description.id);
  clip.addEventListener("click", () => playClip(clip));
}
player.addEventListener("loadeddata", () => player.removeAttribute("aria-hidden"), { once: true });
player.addEventListener("play", updatePlaylist);
player.addEventListener("pause", updatePlaylist);
player.addEventListener("ended", updatePlaylist);
player.addEventListener("error", showVideoError);
updatePlaylist();

const nav = document.querySelector("nav");
const menu = document.querySelector(".menu");
const header = document.querySelector("header");
const links = [...nav.querySelectorAll("a")];

function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}

menu.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});

function updateNavigation() {
  const atEnd = window.scrollY + window.innerHeight >= document.body.scrollHeight - 2;
  const active = atEnd ? links.at(-1) : links.findLast(link =>
    document.querySelector(link.hash).getBoundingClientRect().top <= header.offsetHeight + 2
  );
  links.forEach(link => {
    if (link === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", updateNavigation);
window.addEventListener("resize", updateNavigation);
updateNavigation();
