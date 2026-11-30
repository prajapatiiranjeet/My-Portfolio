import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code2, Server, Database, Monitor, Wrench, BookOpen } from "lucide-react";
import { skillCategories } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 size={20} />,
  Server: <Server size={20} />,
  Database: <Database size={20} />,
  Monitor: <Monitor size={20} />,
  Wrench: <Wrench size={20} />,
  BookOpen: <BookOpen size={20} />,
};

const Skills = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

  return (
    <section id="skills" className="swiss-band py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl sm:text-4xl font-bold text-foreground text-center mb-14"
        >
          Technical Skills
        </motion.h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.52, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="swiss-card p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-primary">{iconMap[cat.icon]}</span>
                <h3 className="font-sans font-semibold text-foreground">{cat.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="swiss-chip text-claude-text-secondary text-xs font-mono px-0 py-1.5 mr-2 border-b border-claude-border"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
