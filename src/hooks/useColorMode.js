import { useState } from "react";

const STORAGE_KEY = "reelrush-mode";

export function useColorMode() {
  const [isNight, setIsNight] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) !== "day";
  });

  function toggleMode() {
    setIsNight((current) => {
      const next = !current;
      localStorage.setItem(STORAGE_KEY, next ? "night" : "day");
      return next;
    });
  }

  return { isNight, toggleMode };
}
