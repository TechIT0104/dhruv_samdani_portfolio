import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { islands } from "../data";
import { Ship } from "./ui";
import GearSwitch from "./GearSwitch";

const LINKS = islands.filter((i) => i.id !== "top" && i.id !== "news");

export default function Nav({ active = 0 }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });
  const shipLeft = useTransform(
    progress,
    (v) => `calc(${(v * 100).toFixed(3)}% - ${(v * 28).toFixed(2)}px)`,
  );
  const activeId = islands[active]?.id;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b-[3px] border-ink bg-parchment/[0.97]"
          : "border-b-[3px] border-transparent"
      }`}
    >
      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2"
          aria-label="Back to the top"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border-[3px] border-ink bg-blood text-white shadow-comic transition-transform duration-300 group-hover:-rotate-12">
            <span className="font-bangers text-xl leading-none">DS</span>
          </span>
          <span className="hidden font-bangers text-2xl tracking-wide text-ink sm:block lg:hidden xl:block">
            Dhruv<span className="text-blood">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {LINKS.map(({ id, label }) => {
            const on = id === activeId;
            return (
              <a
                key={id}
                href={`#${id}`}
                className={`relative rounded-md border-2 px-2.5 py-1.5 font-wanted text-[13px] font-bold uppercase tracking-wider transition-colors ${
                  on
                    ? "border-ink text-coal"
                    : "border-transparent text-ink/75 hover:border-ink hover:bg-pow hover:text-coal"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-[4px] bg-pow"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {label}
              </a>
            );
          })}
          <a
            href="#denden"
            className="btn-comic ml-2 bg-ink px-5 py-2 text-sm text-parchment shadow-pow"
          >
            Recruit me
          </a>
          <GearSwitch className="ml-3" />
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <GearSwitch />
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-md border-[3px] border-ink bg-pow text-coal shadow-comic"
          >
            <span className="font-bangers text-xl leading-none">
              {open ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </nav>

      {/* voyage progress: a rope along the bottom of the bar with our ship riding it */}
      <div
        className={`pointer-events-none absolute inset-x-0 -bottom-[3px] h-[3px] transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`}
        aria-hidden="true"
      >
        <motion.div
          style={{ scaleX: progress, originX: 0 }}
          className="absolute inset-0 bg-blood"
        />
        <motion.div
          style={{ left: shipLeft }}
          className="absolute bottom-0 w-7"
        >
          <div className="animate-rock">
            <Ship className="w-full" />
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t-[3px] border-ink bg-parchment lg:hidden"
          >
            <div className="px-5 pb-4 pt-3">
              <div className="grid grid-cols-2 gap-2">
                {LINKS.map(({ id, label, sea }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`rounded-md border-2 border-ink px-3 py-2 text-center ${id === activeId ? "bg-pow text-coal" : "bg-cream"}`}
                  >
                    <span className="block font-wanted text-sm font-bold uppercase">
                      {label}
                    </span>
                    <span className="block font-wanted text-[10px] uppercase tracking-widest text-ink/55">
                      {sea}
                    </span>
                  </a>
                ))}
              </div>
              <a
                href="#denden"
                onClick={() => setOpen(false)}
                className="btn-comic mt-3 w-full bg-ink text-parchment"
              >
                Recruit me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
