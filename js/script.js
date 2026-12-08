$(document).ready(function () {
  // Cabeçalho ganha sombra e o link da seção vira "ativo" conforme o scroll
  const secoes = $("section");
  const itensNavegacao = $("#lista-navegacao .item-navegacao");

  $(window).on("scroll", function () {
    const cabecalho = $("header");
    const posicaoScroll = $(window).scrollTop() - cabecalho.outerHeight();

    let indiceSecaoAtiva = 0;

    if (posicaoScroll <= 0) {
      cabecalho.css("box-shadow", "none");
    } else {
      cabecalho.css("box-shadow", "0 2px 10px rgba(0, 0, 0, 0.1)");

      secoes.each(function (i) {
        const secao = $(this);
        const topoSecao = secao.offset().top - cabecalho.outerHeight();
        const fundoSecao = topoSecao + secao.outerHeight();

        if (posicaoScroll >= topoSecao && posicaoScroll < fundoSecao) {
          indiceSecaoAtiva = i;
          return false;
        }
      });

      itensNavegacao.removeClass("ativo");
      $(itensNavegacao[indiceSecaoAtiva]).addClass("ativo");
    }
  });

  /* ==========================================================================
   1. SWIPER
   ========================================================================== */
  const configSwiper = {
    slidesPerView: 1,
    spaceBetween: 16,
    loop: true,
    watchOverflow: true,
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 16,
      },
      768: {
        slidesPerView: 2.1,
        spaceBetween: 24,
      },
      992: {
        slidesPerView: 2.5,
        spaceBetween: 24,
      },
      1200: {
        slidesPerView: 3,
        spaceBetween: 32,
      },
    },
  };

  // só inicializa se o carrossel existir na página
  if ($(".menu-swiper").length) {
    const swiperPizza = new Swiper(".menu-swiper", {
      ...configSwiper,
      pagination: {
        el: ".menu-swiper .swiper-pagination",
        clickable: true,
      },
    });
  }

  if ($(".drinks-swiper").length) {
    const swiperBebidas = new Swiper(".drinks-swiper", {
      ...configSwiper,
      pagination: {
        el: ".drinks-swiper .swiper-pagination",
        clickable: true,
      },
    });
  }

  // =========================
  // SCROLLREVEAL - ANIMAÇÕES
  // =========================

  // hero
  ScrollReveal().reveal(".hero-title", {
    duration: 1500,
    distance: "20%",
    origin: "left",
    reset: true,
    opacity: 0,
    delay: 200,
    easing: "ease",
  });

  ScrollReveal().reveal(".hero-tagline", {
    duration: 1500,
    distance: "20%",
    origin: "right",
    reset: true,
    delay: 300,
    easing: "ease",
  });

  ScrollReveal().reveal(".hero-description", {
    duration: 1500,
    distance: "15%",
    origin: "bottom",
    reset: true,
    delay: 400,
    easing: "ease",
  });

  ScrollReveal().reveal(".hero-buttons", {
    duration: 1500,
    distance: "20%",
    reset: true,
    opacity: 0,
    origin: "bottom",
    delay: 300,
    easing: "ease",
  });

  ScrollReveal().reveal(".titulo-secao", {
    duration: 1500,
    distance: "20%",
    reset: true,
    opacity: 0,
    origin: "bottom",
    delay: 300,
    easing: "ease",
  });

  ScrollReveal().reveal(".subtitulo-secao", {
    duration: 1500,
    distance: "20%",
    reset: true,
    opacity: 0,
    origin: "right",
    delay: 300,
    easing: "ease",
  });

  ScrollReveal().reveal(".menu-swiper", {
    duration: 2600,
    distance: "25%",
    reset: true,
    opacity: 0,
    origin: "left",
    delay: 500,
    easing: "ease",
  });

  ScrollReveal().reveal(".drinks-swiper", {
    duration: 2600,
    distance: "25%",
    reset: true,
    opacity: 0,
    origin: "right",
    delay: 500,
    easing: "ease",
  });

  ScrollReveal().reveal(".reservation-form", {
    duration: 2600,
    distance: "25%",
    reset: true,
    opacity: 0,
    origin: "bottom",
    delay: 500,
    easing: "ease",
  });
});

/* ==========================================================================
   1. VIDEO (DOM)
   ========================================================================== */

window.addEventListener("load", () => {
  const video = document.createElement("video");
  const secaoInicio = document.querySelector("#inicio");

  if (!secaoInicio) return;

  video.src = "./assets/img/video/video.webm";
  video.className = "hero-video";
  video.controls = false;
  video.autoplay = true;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "auto";

  video.addEventListener("canplaythrough", () => {
    video.classList.add("pronto");
  });

  secaoInicio.prepend(video);

  video.play().catch(() => {
    // Evita erro no console caso o navegador restrinja autoplay
  });
});

/* ==========================================================================
   1. SELEÇÃO DE ELEMENTOS (DOM)
   Menu mobile — versão segura (substitui o bloco duplicado do jQuery)
   ========================================================================== */

const botaoMobile = document.getElementById("botao-mobile");
const menuMobile = document.getElementById("menu-mobile");
const iconeMenu = botaoMobile ? botaoMobile.querySelector("img") : null;

function setEstadoMenuMobile(abrir) {
  if (!menuMobile) return;
  menuMobile.classList.toggle("ativo", abrir);

  if (iconeMenu) {
    iconeMenu.classList.toggle("icone-ativo", abrir);
    iconeMenu.src = abrir
      ? "assets/img/icones/aberto.svg"
      : "assets/img/icones/fechado.svg";
  }
}

if (botaoMobile && menuMobile) {
  botaoMobile.addEventListener("click", () => {
    const vaiAbrir = !menuMobile.classList.contains("ativo");
    setEstadoMenuMobile(vaiAbrir);
  });

  document
    .querySelectorAll("#lista-navegacao-mobile a, #menu-mobile .botao-padrao")
    .forEach((link) => {
      link.addEventListener("click", () => setEstadoMenuMobile(false));
    });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1200) {
      setEstadoMenuMobile(false);
    }
  });
}
