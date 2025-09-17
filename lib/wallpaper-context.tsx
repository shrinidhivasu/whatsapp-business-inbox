"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type WallpaperType = "white" | "blue" | "pink" | "green" | "dark" | "neon"

interface WallpaperContextType {
  currentWallpaper: WallpaperType
  setWallpaper: (wallpaper: WallpaperType) => void
  getWallpaperClass: (wallpaper: WallpaperType) => string
}

const WallpaperContext = createContext<WallpaperContextType | undefined>(undefined)

export function WallpaperProvider({ children }: { children: ReactNode }) {
  const [currentWallpaper, setCurrentWallpaper] = useState<WallpaperType>("white")

  useEffect(() => {
    const saved = localStorage.getItem("chat-wallpaper") as WallpaperType
    if (saved) {
      setCurrentWallpaper(saved)
    }
  }, [])

  const setWallpaper = (wallpaper: WallpaperType) => {
    setCurrentWallpaper(wallpaper)
    localStorage.setItem("chat-wallpaper", wallpaper)
  }

  const getWallpaperClass = (wallpaper: WallpaperType) => {
    switch (wallpaper) {
      case "white":
        return "bg-white"
      case "blue":
        return "gradient-chat-bg-blue"
      case "pink":
        return "gradient-chat-bg-pink"
      case "green":
        return "gradient-chat-bg-green"
      case "dark":
        return "gradient-chat-bg-dark"
      case "neon":
        return "gradient-chat-bg-neon"
      default:
        return "bg-white"
    }
  }

  return (
    <WallpaperContext.Provider value={{ currentWallpaper, setWallpaper, getWallpaperClass }}>
      {children}
    </WallpaperContext.Provider>
  )
}

export function useWallpaper() {
  const context = useContext(WallpaperContext)
  if (context === undefined) {
    throw new Error("useWallpaper must be used within a WallpaperProvider")
  }
  return context
}
