import React from "react";

/**
 * Rend un texte contenant du gras Markdown (**...**) en nœuds React.
 * Volontairement minimal — le contenu ne contient que du gras.
 */
export function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}
