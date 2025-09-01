// Initialize WOW.js
// new WOW().init();

/* ==========================================================================
                       SCROLLER ANIMATION
   ========================================================================== */

const scrollers = document.querySelectorAll(".scroller");

// If a user hasn't opted in for reduced motion, then we add the animation
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addAnimation();
}

function addAnimation() {
  scrollers.forEach((scroller) => {
    // add data-animated="true" to every `.scroller` on the page
    scroller.setAttribute("data-animated", true);

    // Make an array from the elements within `.scroller-inner`
    const scrollerInner = scroller.querySelector(".scroller__inner");
    const scrollerContent = Array.from(scrollerInner.children);

    // For each item in the array, clone it
    // add aria-hidden to it
    // add it into the `.scroller-inner`
    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      duplicatedItem.setAttribute("aria-hidden", true);
      scrollerInner.appendChild(duplicatedItem);
    });
  });
}

/*
 * ----------------------------------------------------------------------------------------
 *  SMOOTH SCROLL NAVIGATION
 * ----------------------------------------------------------------------------------------
 */

function scrollNav() {
  $(".onepage li a").click(function () {
    $(".onepage li a.active").removeClass("active");
    $(this).addClass("active");

    $("html, body")
      .stop()
      .animate(
        {
          scrollTop: $($(this).attr("href")).offset().top - 100,
        },
        1000
      );
    return false;
  });
}
scrollNav();

/*
 * ----------------------------------------------------------------------------------------
 *  ULTRA SMOOTH LENIS CONFIGURATION
 * ----------------------------------------------------------------------------------------
 */
const lenis = new Lenis({
  duration: 1.2, // How long the smooth scroll animation takes
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing for ultra smooth effect
  smooth: true, // Enable smooth scrolling
  mouseMultiplier: 1, // Mouse wheel sensitivity
  smoothTouch: false, // Disable on touch devices (better performance)
  touchMultiplier: 2, // Touch scroll sensitivity
  infinite: false, // Disable infinite scroll
  orientation: "vertical", // Scroll direction
  gestureOrientation: "vertical", // Gesture direction
  normalizeWheel: true, // Normalize wheel across browsers
  wrapper: window, // Scroll container
  content: document.documentElement, // Content to scroll
});

// Connect Lenis with ScrollTrigger
lenis.on("scroll", ScrollTrigger.update);

// Use GSAP ticker for 60fps performance
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

// Remove lag smoothing for better performance
gsap.ticker.lagSmoothing(0);
