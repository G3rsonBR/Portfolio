import Image from "next/image"
import { personal } from "@/data/portfolio"

export function About() {
  return (
    <section id="about" className="flex items-center justify-center bg-neutral-100 px-4 py-20 dark:bg-neutral-900 md:min-h-screen md:py-0">
      <div className="w-full max-w-4xl mx-auto">
        <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl">
          Sobre mim
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-[auto_1fr] md:items-center">
          <Image
            src={personal.avatar}
            alt={personal.name}
            width={256}
            height={256}
            priority
            className="size-48 justify-self-center rounded-2xl object-cover shadow-sm md:size-64 md:justify-self-auto"
          />
          <div className="max-w-xl">
            <div className="space-y-4">
              {personal.bio.map((paragraph, i) => (
                <p key={i} className="text-lg text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
