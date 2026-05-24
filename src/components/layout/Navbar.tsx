"use client"

import { personal } from "@/data/portfolio"
import { ThemeToggle } from "./ThemeToggle"
import { Sheet, SheetTrigger, SheetContent, SheetClose, SheetTitle, SheetHeader } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { useState } from "react"

const sections = [
  { label: "Home", href: "#hero" },
  { label: "Sobre", href: "#about" },
  { label: "Projetos", href: "#projects" },
  { label: "Experiência", href: "#experience" },
  { label: "Contato", href: "#contact" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-border bg-background/80 px-6 py-4 backdrop-blur">
      <a href="#hero" className="text-lg font-bold">{personal.nickname}</a>
      {/* Desktop */}
      <div className="hidden items-center gap-6 md:flex">
        {sections.map((s) => (
          <a key={s.href} href={s.href} className="relative text-sm font-medium after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
            {s.label}
          </a>
        ))}
        <ThemeToggle />
      </div>
      
      {/* Mobile */}
      <div className="flex items-center gap-2 md:hidden">
        <ThemeToggle />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Abrir menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle className="md:sr-only">Navegação</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-4 px-6">
              {sections.map((s) => (
                <SheetClose key={s.href} asChild>
                  <a href={s.href} className="relative text-lg font-medium after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full" onClick={() => setOpen(false)}>
                    {s.label}
                  </a>
                </SheetClose>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}