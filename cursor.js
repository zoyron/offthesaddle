/* ------------------------------------------------------------------
   Off The Saddle — shared red-ball cursor
   The ball is positioned straight from the pointer event: no easing loop,
   no catch-up lag. Only its size (hover / press) animates, via CSS.
   ------------------------------------------------------------------ */
(function () {
  "use strict";

  if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;

  // Anything the ball should "open up" over.
  var INTERACTIVE =
    'a, button, [role="button"], summary, label, input, select, textarea, ' +
    '[data-cursor="hover"], .tile, .project-strip, .patch-sticker, .glass-pill, .mini-box';

  var root = document.documentElement;
  var ball = document.createElement("div");
  ball.className = "red-cursor";
  ball.setAttribute("aria-hidden", "true");
  document.body.appendChild(ball);

  var active = false;

  function place(x, y) {
    ball.style.transform = "translate3d(" + x + "px," + y + "px,0)";
  }

  function show() {
    if (!active) {
      active = true;
      root.classList.add("has-ots-cursor");
    }
    ball.classList.add("is-visible");
  }

  function setHover(target) {
    var hit = target && target.closest ? target.closest(INTERACTIVE) : null;
    ball.classList.toggle("is-hovering", Boolean(hit));
  }

  // pointermove fires at the display rate and is already frame-aligned, so
  // writing the transform directly here is the lowest-latency path there is.
  window.addEventListener(
    "pointermove",
    function (e) {
      if (e.pointerType === "touch") return;
      place(e.clientX, e.clientY);
      show();
    },
    { passive: true }
  );

  document.addEventListener(
    "pointerover",
    function (e) {
      if (e.pointerType === "touch") return;
      setHover(e.target);
    },
    { passive: true }
  );

  document.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "touch") return;
    place(e.clientX, e.clientY);
    show();
    ball.classList.add("is-down");
  });

  function release() {
    ball.classList.remove("is-down");
  }
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  window.addEventListener("blur", release);

  // Tuck the ball away when the pointer leaves the window.
  document.documentElement.addEventListener("mouseleave", function () {
    ball.classList.remove("is-visible", "is-hovering", "is-down");
  });
  document.documentElement.addEventListener("mouseenter", function () {
    if (active) ball.classList.add("is-visible");
  });
})();
