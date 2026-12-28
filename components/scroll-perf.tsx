"use client"

import { useEffect } from "react"

export function ScrollPerf() {
  useEffect(() => {
    const root = document.documentElement
    let timeout = 0

    const onScroll = () => {
      root.classList.add("is-scrolling")
      window.clearTimeout(timeout)
      timeout = window.setTimeout(() => {
        root.classList.remove("is-scrolling")
      }, 120)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.clearTimeout(timeout)
      root.classList.remove("is-scrolling")
    }
  }, [])

  return null
}
