import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { type PersonaType, type SiteConfig, personaConfigs, defaultPersona } from "./siteConfig";

interface PersonaContextValue {
  persona: PersonaType;
  config: SiteConfig;
  setPersona: (p: PersonaType) => void;
}

const PersonaContext = createContext<PersonaContextValue | null>(null);

export function PersonaProvider({ children }: { children: ReactNode }) {
  const [persona, setPersonaState] = useState<PersonaType>(() => {
    const saved = localStorage.getItem("portfolio-persona");
    return (saved as PersonaType) || defaultPersona;
  });

  const config = personaConfigs[persona];

  const setPersona = (p: PersonaType) => {
    setPersonaState(p);
    localStorage.setItem("portfolio-persona", p);
  };

  // Apply theme colors dynamically
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--primary", config.theme.primary);
    root.style.setProperty("--accent", config.theme.accent);
    root.style.setProperty("--glow-primary", config.theme.glowPrimary);
    root.style.setProperty("--glow-accent", config.theme.glowAccent);
    root.style.setProperty("--ring", config.theme.primary);

    // Update font import
    const existingLink = document.getElementById("persona-font-link");
    if (existingLink) existingLink.remove();
    const link = document.createElement("link");
    link.id = "persona-font-link";
    link.rel = "stylesheet";
    link.href = config.fonts.importUrl;
    document.head.appendChild(link);

    // Apply fonts
    document.body.style.fontFamily = config.fonts.body;
    root.style.setProperty("--font-heading", config.fonts.heading);
    root.style.setProperty("--font-body", config.fonts.body);
  }, [config]);

  return (
    <PersonaContext.Provider value={{ persona, config, setPersona }}>
      {children}
    </PersonaContext.Provider>
  );
}

export function usePersona() {
  const ctx = useContext(PersonaContext);
  if (!ctx) throw new Error("usePersona must be used within PersonaProvider");
  return ctx;
}
