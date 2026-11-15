import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initReveals(reduce: boolean) {
  if (reduce) return;

  gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
    gsap.from(el, {
      y: 36,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  });

  gsap.from(".sobre__foto-menor", {
    y: 60,
    opacity: 0,
    duration: 1.2,
    delay: 0.4,
    ease: "power3.out",
    scrollTrigger: { trigger: ".sobre__fotos", start: "top 80%", once: true },
  });

  gsap.utils.toArray<HTMLElement>(".reveal-img").forEach((el) => {
    gsap.from(el, {
      clipPath: "inset(12% 12% 12% 12% round 6px)",
      duration: 1.4,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 80%", once: true },
    });
    const img = el.querySelector("img");
    if (img) {
      gsap.fromTo(img, { scale: 1.12 }, {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
    }
  });

  // os três fios do topo continuam como linhas na primeira seção
  gsap.from(".fios span", {
    scaleX: 0,
    duration: 1.6,
    ease: "power2.inOut",
    stagger: 0.12,
    scrollTrigger: { trigger: ".fios", start: "top 90%", once: true },
  });

  ScrollTrigger.batch(".cartao", {
    start: "top 85%",
    once: true,
    onEnter: (els) =>
      gsap.from(els, { y: 48, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.08 }),
  });

  ScrollTrigger.batch(".temas__lista li", {
    start: "top 90%",
    once: true,
    onEnter: (els) =>
      gsap.from(els, { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.06 }),
  });

  // o fio das etapas se desenha conforme a rolagem
  const fio = document.querySelector<SVGPathElement>(".linha-etapas__fio path");
  if (fio) {
    const total = fio.getTotalLength();
    gsap.set(fio, { strokeDasharray: total, strokeDashoffset: total });
    gsap.to(fio, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { trigger: ".linha-etapas", start: "top 80%", end: "bottom 60%", scrub: true },
    });
  }
  ScrollTrigger.batch(".etapa", {
    start: "top 82%",
    once: true,
    onEnter: (els) =>
      gsap.from(els, { y: 32, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.15 }),
  });

  gsap.fromTo(".faixa__img", { yPercent: -8 }, {
    yPercent: 8,
    ease: "none",
    scrollTrigger: { trigger: ".faixa", start: "top bottom", end: "bottom top", scrub: true },
  });
  gsap.from(".faixa__frase", {
    y: 40,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: { trigger: ".faixa", start: "top 60%", once: true },
  });

  ScrollTrigger.batch(".formacao__item, .endereco", {
    start: "top 88%",
    once: true,
    onEnter: (els) =>
      gsap.from(els, { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }),
  });

  gsap.fromTo(".final__img", { scale: 1.15 }, {
    scale: 1,
    ease: "none",
    scrollTrigger: { trigger: ".final", start: "top bottom", end: "center center", scrub: true },
  });
}
