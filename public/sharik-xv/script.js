/* =====================================================================
   CONFIGURACIÓN EDITABLE DE LA INVITACIÓN (fredegapro.com)
   Cambia aquí el nombre, la fecha, el lugar, WhatsApp y mensajes.
   ===================================================================== */
const INVITATION_CONFIG = {
  name: "Sharik Andrea De la Hoz Escorcia",
  parents: "Johan De La Hoz & Malka Escorcia",
  dateShort: "Sábado · 16 de Enero · 2027",
  dateFull: "Sábado, 16 de enero del 2027",
  time: "7:30 PM",
  venue: "Patio Internacional",
  address: "Calle 21 # 22-23, Barrio Centro, Soledad",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Patio+Internacional+Calle+21+22-23+Barrio+Centro+Soledad+Atlantico",
  whatsappNumber: "573008185333",
  targetDateISO: "2027-01-16T19:30:00-05:00",
  musicTitle: "A Fulana — Joe Arroyo",
  youtubeVideoId: "2t6QFr2DS74", // Audio oficial Discos Fuentes
  youtubeFallbackId: "HEE06XWOdCg", // Video letra oficial Discos Fuentes
  useLocalAudio: false, // Cambia a true si subes assets/a-fulana.mp3
  localAudioPath: "assets/a-fulana.mp3",
  welcomeMessage:
    "“Con el corazón lleno de alegría, te invitamos a celebrar quince años de magia, tradición y buen sabor carnavalero. Será un honor contar con tu presencia.”",
  gallery: [
    { src: "assets/foto-mural-rosa.jpg", caption: "" },
    { src: "assets/foto-casa-colonial.jpg", caption: "" },
    { src: "assets/foto-perfil-mural.jpg", caption: "" },
    { src: "assets/foto-calle-luces.jpg", caption: "" }
  ]
};

/* Leer cupos e invitado desde la ruta (/sharik1 ... /sharik10) o query (?cupos=1..10&invitado=Nombre) */
function getPassParams() {
  const params = new URLSearchParams(window.location.search);
  const pathMatch = window.location.pathname.match(/\/sharik(\d+)\/?$/i);
  const rawCupos = pathMatch ? Number(pathMatch[1]) : Number(params.get("cupos"));
  const hasValidCupos = Number.isInteger(rawCupos) && rawCupos >= 1 && rawCupos <= 10;
  const cupos = hasValidCupos ? rawCupos : null;
  const invitado = (params.get("invitado") || "").trim().slice(0, 60);
  return { cupos, invitado };
}

function formatCuposLabel(cupos) {
  return cupos === 1
    ? "Válida para 1 persona (1 cupo)"
    : `Válida para ${cupos} personas (${cupos} cupos)`;
}

/* Aplicar datos configurables al DOM */
function hydrateConfig() {
  const { cupos, invitado } = getPassParams();

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (key === "nameStacked") {
      el.innerHTML = "<span>Sharik Andrea</span><span>De la Hoz Escorcia</span>";
      return;
    }
    if (INVITATION_CONFIG[key]) {
      el.textContent = INVITATION_CONFIG[key];
    }
  });
  const mapsLink = document.getElementById("maps-link");
  if (mapsLink) {
    mapsLink.href = INVITATION_CONFIG.mapsUrl;
  }

  // Saludo personalizado y cupos (sin la palabra "pase")
  const welcomeGuest = document.getElementById("welcome-guest-name");
  if (welcomeGuest && invitado) {
    welcomeGuest.textContent = `Para: ${invitado}`;
    welcomeGuest.hidden = false;
  }
  const welcomeCupos = document.getElementById("welcome-cupos-badge");
  const rsvpCupos = document.getElementById("rsvp-cupos-badge");
  const cuposBannerVal = document.getElementById("cupos-banner-value");
  if (cupos) {
    const label = formatCuposLabel(cupos);
    if (welcomeCupos) {
      welcomeCupos.textContent = label;
      welcomeCupos.hidden = false;
    }
    if (cuposBannerVal) {
      cuposBannerVal.textContent = cupos === 1 ? "1 cupo" : `${cupos} cupos`;
    }
    if (rsvpCupos) {
      rsvpCupos.hidden = false;
    }
  }

  // Enlace directo de confirmación al WhatsApp incluyendo cupos si aplica
  const waBtn = document.getElementById("whatsapp-confirm-btn");
  if (waBtn) {
    const cupoPart = cupos ? ` (${cupos} ${cupos === 1 ? "cupo" : "cupos"})` : "";
    const guestPart = invitado ? ` Soy ${invitado}.` : "";
    const msg = `¡Hola! Confirmo mi asistencia${cupoPart} a los 15 Años de ${INVITATION_CONFIG.name} el ${INVITATION_CONFIG.dateFull.toLowerCase()}.${guestPart}`;
    waBtn.href = `https://wa.me/${INVITATION_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  return { cupos, invitado };
}

/* Reproductor de música de fondo: "A Fulana — Joe Arroyo" */
const MusicController = {
  ytPlayer: null,
  ytReady: false,
  usingFallbackId: false,
  usingLocalAudio: false,
  wantPlaying: false,
  isPlaying: false,
  apiLoaded: false,

  setButtonState(playing) {
    this.isPlaying = playing;
    const btn = document.getElementById("ambient-toggle");
    if (!btn) return;
    btn.classList.toggle("muted", !playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.title = playing
      ? `Pausar ${INVITATION_CONFIG.musicTitle}`
      : `Reproducir ${INVITATION_CONFIG.musicTitle}`;
  },

  init() {
    const btn = document.getElementById("ambient-toggle");
    btn?.addEventListener("click", () => this.toggle());

    const localAudio = document.getElementById("local-music-player");
    if (localAudio && INVITATION_CONFIG.useLocalAudio && INVITATION_CONFIG.localAudioPath) {
      this.usingLocalAudio = true;
      localAudio.src = INVITATION_CONFIG.localAudioPath;
      if (this.wantPlaying) this.play();
    } else {
      this.loadYouTubeAPI();
    }
  },

  loadYouTubeAPI() {
    if (this.apiLoaded) return;
    this.apiLoaded = true;

    window.onYouTubeIframeAPIReady = () => {
      if (!window.YT || !window.YT.Player) return;
      this.ytPlayer = new window.YT.Player("yt-music-player", {
        height: "1",
        width: "1",
        videoId: INVITATION_CONFIG.youtubeVideoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: INVITATION_CONFIG.youtubeVideoId,
          playsinline: 1,
          rel: 0,
          modestbranding: 1
        },
        events: {
          onReady: () => {
            this.ytReady = true;
            try {
              this.ytPlayer.setVolume(80);
            } catch (_) {}
            if (this.wantPlaying) {
              this.play();
            }
          },
          onStateChange: (e) => {
            if (e.data === 1) {
              this.setButtonState(true);
            } else if (e.data === 2) {
              this.setButtonState(false);
            } else if (e.data === 0) {
              // Repetir canción al terminar
              this.ytPlayer.playVideo();
            }
          },
          onError: () => {
            if (!this.usingFallbackId && INVITATION_CONFIG.youtubeFallbackId && this.ytPlayer) {
              this.usingFallbackId = true;
              this.ytPlayer.loadVideoById({
                videoId: INVITATION_CONFIG.youtubeFallbackId,
                startSeconds: 0
              });
              if (this.wantPlaying) {
                this.ytPlayer.playVideo();
              }
            }
          }
        }
      });
    };

    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  },

  play(withToast = true) {
    this.wantPlaying = true;
    if (this.usingLocalAudio) {
      const localAudio = document.getElementById("local-music-player");
      localAudio
        ?.play()
        .then(() => {
          this.setButtonState(true);
          if (withToast) showToast(`♪ Reproduciendo: ${INVITATION_CONFIG.musicTitle}`);
        })
        .catch(() => this.setButtonState(false));
      return;
    }

    if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.unMute();
        this.ytPlayer.playVideo();
        this.setButtonState(true);
        if (withToast) showToast(`♪ Reproduciendo: ${INVITATION_CONFIG.musicTitle}`);
      } catch (_) {
        this.setButtonState(false);
      }
    } else if (withToast) {
      this.setButtonState(true);
      showToast(`♪ Iniciando: ${INVITATION_CONFIG.musicTitle}`);
    }
  },

  pause(withToast = true) {
    this.wantPlaying = false;
    if (this.usingLocalAudio) {
      document.getElementById("local-music-player")?.pause();
    } else if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.pauseVideo();
      } catch (_) {}
    }
    this.setButtonState(false);
    if (withToast) showToast("Música en pausa");
  },

  toggle() {
    if (this.isPlaying || this.wantPlaying) {
      this.pause(true);
    } else {
      this.play(true);
    }
  }
};

/* Utilitarios de copia no usados en la vista pública */

/* Toast utilitario */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
}

/* Overlay de bienvenida */
function initWelcomeOverlay() {
  const overlay = document.getElementById("welcome-overlay");
  const openBtn = document.getElementById("open-invitation-btn");
  const openCta = document.getElementById("open-invitation-cta");

  function openInvitation() {
    overlay.classList.add("hidden");
    document.body.classList.remove("locked");
    MusicController.play(true);
    // Revelar secciones visibles tras abrir
    document.querySelectorAll(".reveal").forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        sec.classList.add("visible");
      }
    });
  }

  openBtn?.addEventListener("click", openInvitation);
  openCta?.addEventListener("click", openInvitation);
}

/* Cuenta regresiva en tiempo real */
function initCountdown() {
  const target = new Date(INVITATION_CONFIG.targetDateISO).getTime();
  const elDays = document.getElementById("cd-days");
  const elHours = document.getElementById("cd-hours");
  const elMinutes = document.getElementById("cd-minutes");
  const elSeconds = document.getElementById("cd-seconds");

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function tick() {
    const now = Date.now();
    const diff = Math.max(0, target - now);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    elDays.textContent = pad(days);
    elHours.textContent = pad(hours);
    elMinutes.textContent = pad(minutes);
    elSeconds.textContent = pad(seconds);
  }

  tick();
  setInterval(tick, 1000);
}

/* Scroll reveal */
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* Galería + Lightbox */
function initGalleryLightbox() {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  let currentIndex = 0;

  function showSlide(index) {
    const total = INVITATION_CONFIG.gallery.length;
    currentIndex = (index + total) % total;
    const item = INVITATION_CONFIG.gallery[currentIndex];
    img.src = item.src;
    img.alt = item.caption;
    caption.textContent = item.caption;
  }

  function open(index) {
    showSlide(index);
    lightbox.hidden = false;
    document.body.classList.add("locked");
  }

  function close() {
    lightbox.hidden = true;
    document.body.classList.remove("locked");
  }

  document.querySelectorAll(".gallery-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      open(Number(btn.dataset.index || 0));
    });
  });

  closeBtn?.addEventListener("click", close);
  prevBtn?.addEventListener("click", () => showSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => showSlide(currentIndex + 1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
    if (e.key === "ArrowRight") showSlide(currentIndex + 1);
  });
}

/* Formulario RSVP + vista previa de WhatsApp */
function initRSVP() {
  const form = document.getElementById("rsvp-form");
  const preview = document.getElementById("rsvp-preview");
  const previewText = document.getElementById("rsvp-preview-text");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const guestName = document.getElementById("rsvp-name").value.trim();
    const guests = document.getElementById("rsvp-guests").value;
    const message = document.getElementById("rsvp-message").value.trim();

    if (!guestName) {
      showToast("Por favor escribe tu nombre para confirmar.");
      return;
    }

    const composed = `¡Hola! Confirmo asistencia a los 15 Años de ${INVITATION_CONFIG.name}.\nNombre: ${guestName}\nAsistentes: ${guests}${message ? `\nMensaje: ${message}` : ""}`;
    previewText.textContent = composed;
    preview.hidden = false;

    showToast(`¡Gracias ${guestName}! Tu confirmación está lista.`);
  });
}

/* Partículas discretas y coloridas de Carnaval en canvas (siempre activas) */
function initSparkles() {
  const canvas = document.getElementById("sparkles-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const colors = ["#f9c80e", "#e91e63", "#00b4d8", "#7cb518", "#ba68c8", "#ff7043", "#f6e2a1"];
  let particles = [];
  let rafId = null;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function makeParticle(randomY = false) {
    const isStar = Math.random() < 0.25;
    return {
      x: Math.random() * canvas.width,
      y: randomY ? Math.random() * canvas.height : canvas.height + 12 + Math.random() * 40,
      r: isStar ? 2.5 + Math.random() * 2.0 : 1.4 + Math.random() * 1.8,
      vy: 0.25 + Math.random() * 0.4,
      baseAlpha: 0.22 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      swaySpeed: 0.01 + Math.random() * 0.016,
      swayAmp: 0.25 + Math.random() * 0.45,
      pulseSpeed: 0.015 + Math.random() * 0.02,
      isStar,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  function createParticles() {
    const count = Math.min(52, Math.max(36, Math.floor(window.innerWidth / 26)));
    particles = Array.from({ length: count }, () => makeParticle(true));
  }

  function drawStar(x, y, r) {
    const inner = r * 0.36;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : inner;
      const angle = (Math.PI / 4) * i;
      const px = x + Math.cos(angle) * rad;
      const py = y + Math.sin(angle) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.phase += p.swaySpeed;
      p.y -= p.vy;
      p.x += Math.sin(p.phase) * p.swayAmp;

      if (p.y < -14) {
        Object.assign(p, makeParticle(false));
      }

      const twinkle = 0.72 + 0.28 * Math.sin(p.phase * (p.pulseSpeed / p.swaySpeed));
      ctx.save();
      ctx.globalAlpha = p.baseAlpha * twinkle;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;

      if (p.isStar) {
        drawStar(p.x, p.y, p.r);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    rafId = requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateConfig();
  initWelcomeOverlay();
  initCountdown();
  initScrollReveal();
  initGalleryLightbox();
  initSparkles();
  MusicController.init();
});
