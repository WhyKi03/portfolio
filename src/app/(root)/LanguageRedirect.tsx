"use client";

import { useEffect } from "react";

// Choisit la langue préférée du navigateur parmi fr/en (anglais par défaut)
export default function LanguageRedirect() {
  useEffect(() => {
    const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
    const match = preferred
      .map((l) => l.toLowerCase().slice(0, 2))
      .find((l) => l === "fr" || l === "en");
    window.location.replace(`/${match ?? "en"}/`);
  }, []);

  return null;
}
