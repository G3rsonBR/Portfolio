"use client"

import { personal } from "@/data/portfolio"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

const WORDS = [personal.name, personal.nickname]

export function Hero() {
  const [text, setText] = useState("")
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = WORDS[wordIndex]
    let timer: ReturnType<typeof setTimeout>

    if (isDeleting) {
      if (text.length === 0) {
        timer = setTimeout(() => {
          setWordIndex((prev) => (prev + 1) % WORDS.length)
          setIsDeleting(false)
        }, 20)
        return () => clearTimeout(timer)
      }
      timer = setTimeout(() => {
        setText(current.slice(0, text.length - 1))
      }, 40)
    } else {
      if (text.length === current.length) {
        timer = setTimeout(() => setIsDeleting(true), 2000)
        return () => clearTimeout(timer)
      }
      timer = setTimeout(() => {
        setText(current.slice(0, text.length + 1))
      }, 80)
    }

    return () => clearTimeout(timer)
  }, [text, wordIndex, isDeleting])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-border)_0.5px,transparent_0.5px)] bg-[size:32px_32px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      <div className="relative text-center max-w-3xl px-4">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Olá, eu sou
          <br />
          {text}
          <span className="animate-pulse">|</span>
        </h1>
        <p className="mt-6 text-xl text-muted-foreground">
          {personal.role} — {personal.tagline}
        </p>
        <div className="mt-10 flex items-center justify-center gap-4 flex-col sm:flex-row">
          <Button asChild>
            <a href="#projects">Ver projetos</a>
          </Button>
          <Button variant="outline" asChild>
            <a href="#contato">Fale comigo</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
