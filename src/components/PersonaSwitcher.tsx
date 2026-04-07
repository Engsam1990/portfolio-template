import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Code2, Palette, Rocket, ChevronUp } from "lucide-react";
import { usePersona } from "@/config/PersonaContext";
import type { PersonaType } from "@/config/siteConfig";

const personas: { key: PersonaType; label: string; icon: typeof Code2; desc: string }[] = [
  { key: "developer", label: "Developer", icon: Code2, desc: "Tech-focused portfolio" },
  { key: "designer", label: "Designer", icon: Palette, desc: "Creative & visual" },
  { key: "freelancer", label: "Freelancer", icon: Rocket, desc: "Business-oriented" },
];

const PersonaSwitcher = () => {
  const { persona, setPersona } = usePersona();
  const [isOpen, setIsOpen] = useState(false);

  const current = personas.find((p) => p.key === persona)!;

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute bottom-full left-0 mb-3 w-64"
          >
            <div className="glass-strong rounded-2xl p-2 space-y-1">
              <p className="text-xs text-muted-foreground px-3 py-2 font-medium uppercase tracking-wider">
                Choose Template Style
              </p>
              {personas.map((p) => (
                <button
                  key={p.key}
                  onClick={() => {
                    setPersona(p.key);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-left ${
                    persona === p.key
                      ? "bg-primary/20 text-primary"
                      : "hover:bg-secondary/80 text-foreground"
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg ${
                      persona === p.key ? "bg-primary/20" : "bg-secondary"
                    }`}
                  >
                    <p.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{p.label}</p>
                    <p className="text-xs text-muted-foreground">{p.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 rounded-2xl glass-strong glow hover:scale-105 transition-all"
        whileTap={{ scale: 0.95 }}
      >
        <current.icon className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium">{current.label}</span>
        <ChevronUp
          className={`w-3 h-3 text-muted-foreground transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </motion.button>
    </div>
  );
};

export default PersonaSwitcher;
