/* =========================================================
   main.js
   ---------------------------------------------------------
   1. 모바일 메뉴 열기 / 닫기
   2. 카테고리 슬라이드 (Swiper.js)
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  initMobileMenu();
  initCategorySwiper();
  initHeroSwiper();
});

/* ---------------------------------------------------------
   1. 모바일 메뉴
   - 햄버거 버튼을 누르면 헤더에 .is-open 클래스를 붙였다 뗍니다.
   - 실제 보이고 숨기는 모양은 responsive.css에서 처리합니다.
   --------------------------------------------------------- */
function initMobileMenu() {
  var header = document.querySelector(".header");
  var menuButton = document.querySelector(".header__menu-btn");
  var menuLinks = document.querySelectorAll(".gnb__link");

  if (!header || !menuButton) return;

  // 메뉴 열기/닫기 공통 함수 (isOpen: true면 열기, false면 닫기)
  function setMenu(isOpen) {
    header.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("is-menu-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  }

  // 햄버거 버튼 클릭 → 현재 상태의 반대로
  menuButton.addEventListener("click", function () {
    setMenu(!header.classList.contains("is-open"));
  });

<<<<<<< HEAD
  var menuPanel = document.querySelector(".gnb");
  if (menuPanel) {
    menuPanel.addEventListener("click", function (event) {
      if (event.target === menuPanel) setMenu(false);
    });
  }

=======
>>>>>>> c6062577dd88e2ca2f1cb8a8ca4dcab973a7f7a3
  // 메뉴 안의 링크를 누르면 자동으로 닫기
  menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  // ESC 키로 닫기
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header.classList.contains("is-open")) {
      setMenu(false);
      menuButton.focus();
    }
  });

  // 화면을 태블릿 이상으로 넓히면 메뉴 상태 초기화
  var tabletQuery = window.matchMedia("(min-width: 768px)");
  tabletQuery.addEventListener("change", function (event) {
    if (event.matches) setMenu(false);
  });
}

/* ---------------------------------------------------------
   2. 카테고리 슬라이드 (Swiper.js)
   - 모바일·태블릿 : 카드 폭은 CSS(responsive.css)에서 지정,
                     손가락으로 옆으로 넘겨 봅니다.
   - 데스크톱      : 5개가 한 줄에 모두 보이므로
                     슬라이드가 자동으로 잠깁니다(watchOverflow).
   ※ breakpoints의 숫자는 "이 너비 이상일 때" 적용됩니다.
   --------------------------------------------------------- */
function initCategorySwiper() {
  // Swiper 라이브러리가 불러와지지 않았다면 실행하지 않음
  if (typeof Swiper === "undefined") return;
  if (!document.querySelector(".category-swiper")) return;

  new Swiper(".category-swiper", {
    slidesPerView: "auto", // 슬라이드 폭은 CSS 값을 그대로 사용
    spaceBetween: 16, // 모바일 카드 사이 간격(px)
    grabCursor: true,
    watchOverflow: true, // 넘길 내용이 없으면 슬라이드 기능 잠금
    breakpoints: {
      // 태블릿 (768px 이상)
      768: {
        slidesPerView: "auto",
        spaceBetween: 48,
      },
      // 데스크톱 (1200px 이상) : 5개를 한 줄에 꽉 채움
      1200: {
        slidesPerView: 5,
        spaceBetween: 48,
      },
    },
    a11y: {
      prevSlideMessage: "이전 카테고리",
      nextSlideMessage: "다음 카테고리",
    },
  });
}

function initHeroSwiper() {
  var heroSwiper = document.querySelector(".hero-swiper");

  if (!heroSwiper || typeof Swiper === "undefined") return;

  // 이미지의 실제 비율에 따라 가로 사진 슬라이드에 클래스를 붙인다.
  heroSwiper.querySelectorAll(".swiper-slide img").forEach(function (image) {
    function markLandscape() {
      if (image.naturalWidth > image.naturalHeight) {
        image.closest(".swiper-slide").classList.add("hero-slide--landscape");
      }
    }

    if (image.complete) {
      markLandscape();
    } else {
      image.addEventListener("load", markLandscape, { once: true });
    }
  });

  new Swiper(heroSwiper, {
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: -24,
    loop: true,
    grabCursor: true,
    simulateTouch: true,
    pagination: {
      el: heroSwiper.querySelector(".hero-swiper__progress"),
      type: "progressbar",
    },
    breakpoints: {
      768: {
        spaceBetween: -36,
      },
      1200: {
        spaceBetween: -48,
      },
    },
  });
}
