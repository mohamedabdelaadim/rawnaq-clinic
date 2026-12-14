import "@fontsource/newsreader/latin-400.css";
import "@fontsource/outfit/latin-400.css";
import "@fontsource/outfit/latin-600.css";
import "@fontsource/almarai/arabic-400.css";
import "@fontsource/almarai/arabic-700.css";
import "./base.css";
import "./style.css";
import { boot, gsap, reduced } from "./core.js";

boot();

// One organic outline per treatment: the frame morphs into it while the picture changes.
const SHAPES = [
  "62% 38% 54% 46% / 45% 52% 48% 55%",
  "40% 60% 35% 65% / 60% 38% 62% 40%",
  "50% 50% 30% 70% / 50% 65% 35% 50%",
  "30% 30% 62% 38% / 38% 32% 68% 62%",
  "55% 45% 65% 35% / 40% 60% 40% 60%",
];
const shape = document.querySelector(".shape"), pics = shape.querySelectorAll("img");
const buttons = document.querySelectorAll(".list button");
const pick = (b) => {
  const i = +b.dataset.i;
  buttons.forEach((x) => x.setAttribute("aria-pressed", x === b));
  pics.forEach((p, n) => p.classList.toggle("on", n === i));
  shape.style.borderRadius = SHAPES[i];
};
buttons.forEach((b) => ["click", "pointerenter", "focus"].forEach((e) => b.addEventListener(e, () => pick(b))));

const ba = document.querySelector(".ba"), range = ba.querySelector("input");
range.addEventListener("input", () => ba.style.setProperty("--p", range.value + "%"));

if (!reduced) {
  const blob = document.querySelector(".blob");
  gsap.from(blob, { clipPath: "circle(0% at 60% 45%)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath" });
  gsap.from(".hero-copy > *", { opacity: 0, y: 24, duration: 0.9, delay: 0.6, stagger: 0.1, ease: "power3.out" });
  // The hero outline keeps reshaping as the page scrolls away from it.
  gsap.to(blob, { borderRadius: "38% 62% 46% 54% / 58% 36% 64% 42%", y: 60, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 } });
}
