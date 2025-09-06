import { useEffect, useState } from "react";

interface ScrambledTextProps {
  text: string;
  className?: string;
  scrambleSpeed?: number;
  revealSpeed?: number;
  enableFuzzyEffect?: boolean;
}

export function ScrambledText({
  text,
  className = "",
  scrambleSpeed = 50,
  revealSpeed = 100,
  enableFuzzyEffect = true,
}: ScrambledTextProps): JSX.Element {
  const [displayText, setDisplayText] = useState("");
  const [isScrambling, setIsScrambling] = useState(true);
  const [isFuzzy, setIsFuzzy] = useState(false);

  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(() =>
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return text[index];
            }
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
        setIsScrambling(false);
        setDisplayText(text); // Ensure final text is correct

        // Start fuzzy effect after scrambling is done
        if (enableFuzzyEffect) {
          setTimeout(() => {
            setIsFuzzy(true);
          }, 1000); // Wait 1 second after scrambling finishes
        }
      }

      iteration += 1 / 3;
    }, scrambleSpeed);

    return () => clearInterval(interval);
  }, [text, scrambleSpeed, characters, enableFuzzyEffect]);

  return (
    <span
      className={`${className} ${isFuzzy ? "fuzzy-active" : ""}`}
      data-scrambling={isScrambling}
      data-fuzzy={isFuzzy}
    >
      {displayText}
    </span>
  );
}
