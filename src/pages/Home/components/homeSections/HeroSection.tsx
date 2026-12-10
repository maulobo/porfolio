import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroHeadline from "../hero/HeroHeadline";
import { projects } from "../../../../utils/projects";

const CardStack = lazy(() => import("../hero/CardStack"));

// Newest work first: the pile on the right is the studio's latest output.
const stackIds = ["14", "13", "12", "11", "10", "09"];
const stackProjects = stackIds
  .map((id) => projects.find((p) => p.id === id))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));
const stackCards = stackProjects.map((p) => ({ title: p.title, image: p.imageUrl, link: p.externalUrl ?? p.link }));

const heroTags = [
  "Web y e-commerce",
  "Software a medida",
  "Visibilidad en buscadores e IA",
  "Video y motion",
];

const useWideScreen = () => {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return wide;
};

// Pressable button: the hard shadow collapses as the button sinks.
const pressable =
  "clickable group inline-flex w-fit items-center gap-3 border-2 px-6 py-4 font-mono text-xs uppercase tracking-[0.22rem] transition-[transform,box-shadow] duration-100 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none";

const StaticPile = () => (
  <div className="relative mx-auto aspect-[4/3] w-[78%]">
    {stackCards.slice(0, 3).reverse().map((card, i) => (
      <img
        key={card.image}
        src={card.image}
        alt=""
        className="absolute inset-0 h-full w-full border-2 border-[#111111] object-cover shadow-[7px_7px_0_#d7ff4f]"
        style={{ transform: `translate(${(2 - i) * 10}px, ${(i - 2) * 12}px) rotate(${[5, -4, -1.5][i]}deg)` }}
      />
    ))}
  </div>
);

const HeroSection = () => {
  const reduceMotion = useReducedMotion() ?? false;
  const wide = useWideScreen();
  const [stackReady, setStackReady] = useState(false);
  const [top, setTop] = useState(0);
  const onTopChange = useCallback((i: number) => setTop(i), []);

  // Load the 3D pile after the headline has painted.
  useEffect(() => {
    if (!wide) return;
    const id = window.setTimeout(() => setStackReady(true), 450);
    return () => window.clearTimeout(id);
  }, [wide]);

  const current = stackCards[top] ?? stackCards[0];
  const textDelay = reduceMotion ? 0 : 0.85;

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#111111] text-white">
      <div className="relative z-10 grid min-h-screen grid-cols-1 gap-10 px-5 pb-8 pt-28 md:px-12 md:pt-32 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col justify-center lg:col-span-7">
          <HeroHeadline />

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: textDelay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 max-w-2xl text-lg leading-relaxed text-white/74 md:text-xl"
          >
            Desarrollamos software, sitios web y contenido digital con una dirección propia. Integramos creatividad,
            lógica y procesos claros para lograr soluciones funcionales, reconocibles y bien ejecutadas.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: textDelay + 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="https://wa.me/5492995831639"
              target="_blank"
              rel="noopener noreferrer"
              className={`${pressable} border-[#d7ff4f] bg-[#d7ff4f] text-black shadow-[4px_4px_0_#f3f0e8] hover:bg-white`}
            >
              Iniciar un proyecto
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              to="/work"
              className={`${pressable} border-white/80 text-white shadow-[4px_4px_0_#ff2bf9] hover:border-[#ff2bf9]`}
            >
              Ver proyectos
            </Link>
          </motion.div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-5">
          <div className="relative h-[300px] md:h-[380px] lg:h-[470px]">
            {wide && stackReady ? (
              <Suspense fallback={null}>
                <div className="absolute -bottom-6 -right-5 -top-16 left-0 md:-right-12">
                <CardStack cards={stackCards} reduceMotion={reduceMotion} onTopChange={onTopChange} />
                </div>
              </Suspense>
            ) : !wide ? (
              <div className="flex h-full items-center">
                <StaticPile />
              </div>
            ) : null}
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: textDelay + 0.4, duration: 0.5 }}
            className="mt-2 flex items-center justify-between gap-4 border-t border-white/15 pt-4"
          >
            <div className="min-w-0">
              <p className="text-sm text-white/50">{wide ? "Último trabajo · tocá la pila para pasar" : "Último trabajo"}</p>
              <p className="truncate text-xl font-semibold">{current.title}</p>
            </div>
            <a
              href={current.link}
              target="_blank"
              rel="noopener noreferrer"
              className="clickable inline-flex shrink-0 items-center gap-2 border-b border-white/40 pb-1 text-sm text-white/80 transition hover:border-[#d7ff4f] hover:text-white"
            >
              Visitar sitio
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <div className="flex flex-wrap gap-2 self-end lg:col-span-12">
          {heroTags.map((item) => (
            <span key={item} className="border border-white/24 px-4 py-2 text-sm text-white/78">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
