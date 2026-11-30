import { motion, useReducedMotion, useScroll } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion() ?? false;

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="scroll-progress"
      style={{ scaleX: scrollYProgress }}
    />
  );
};

export default ScrollProgress;
