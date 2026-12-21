import { motion } from "framer-motion";
import config from "@/config";
import Marquee from "./Marquee";

export default function ComplimentStrip() {
  return (
    <section className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#f9f9f7_0%,#f6ece2_50%,#f9f9f7_100%)] py-8 sm:py-10">
      <div className="paper-fiber pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply" />
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <Marquee items={config.complimentPills} direction="left" duration={26} />
      </motion.div>
    </section>
  );
}

export function VibeTagStrip() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0d0b09] py-9 sm:py-12">
      <div className="paper-grain-dark pointer-events-none absolute inset-0 opacity-25" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/15 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-300/15 to-transparent" />
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <Marquee items={config.vibeTags} direction="right" variant="tag" duration={32} />
      </motion.div>
    </section>
  );
}
