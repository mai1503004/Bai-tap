"use client"

import { useState, useEffect } from "react"

export function useLanguage() {
  const [language, setLanguage] = useState<"vi" | "en">("vi")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("language") as "vi" | "en" | null
    setLanguage(stored || "vi")
    setMounted(true)
  }, [])

  const changeLanguage = (lang: "vi" | "en") => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  return { language, changeLanguage, mounted }
}
