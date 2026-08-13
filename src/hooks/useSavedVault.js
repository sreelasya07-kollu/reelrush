import { useEffect, useState } from "react";

const STORAGE_KEY = "reelrush-saved";

function readVault() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useSavedVault() {
  const [saved, setSaved] = useState(readVault);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }, [saved]);

  function isSaved(id) {
    return saved.some((item) => item.id === id);
  }

  function toggleSaved(title) {
    setSaved((current) => {
      if (current.some((item) => item.id === title.id)) {
        return current.filter((item) => item.id !== title.id);
      }
      return [...current, title];
    });
  }

  function clearSaved() {
    setSaved([]);
  }

  return { saved, isSaved, toggleSaved, clearSaved };
}
