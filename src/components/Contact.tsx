import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Linkedin, Github } from "lucide-react";
import { personalInfo } from "@/lib/data";

const Contact = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

  return (
    <section id="contact" className="py-24 px-6 bg-background" ref={ref}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl sm:text-4xl font-bold italic text-foreground mb-4"
        >
          Let's Connect
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.56, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="text-claude-text-secondary font-sans mb-10"
        >
          I'm always open to discussing new opportunities, collaborations, or just talking tech.
        </motion.p>

        <motion.a
          href={`mailto:${personalInfo.email}`}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.52, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 text-lg sm:text-xl font-medium text-primary hover:underline underline-offset-4 mb-10"
        >
          <Mail size={20} />
          {personalInfo.email}
        </motion.a>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.52, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-4"
        >
          <motion.a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="swiss-button w-12 h-12 rounded-none border border-claude-border bg-transparent flex items-center justify-center text-claude-text-secondary focus-visible:outline-none"
          >
            <Linkedin size={20} />
          </motion.a>
          <motion.a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="swiss-button w-12 h-12 rounded-none border border-claude-border bg-transparent flex items-center justify-center text-claude-text-secondary focus-visible:outline-none"
          >
            <Github size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
