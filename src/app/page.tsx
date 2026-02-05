// src/app/page.tsx (Home)
import Image from 'next/image'

export default function Home() {
  return (
    <section className="text-center py-16 space-y-8">
      <h1 className="text-4xl font-bold">Hi, I am Maryam Rasheed</h1>
      <div className="flex flex-col items-center space-y-4">
        <Image
          src="/maina.jpeg"
          alt="Profile picture"
          width={160}
          height={160}
          className="rounded-full border shadow"
        />
        <h2 className="text-1.5xl font-semibold">An AI Enthusiast & Developer</h2>
        <p className="text-muted-foreground">
          I design and develop AI-powered applications, from machine learning models to full-stack intelligent systems.
My goal is to bridge the gap between humans and technology through automation, creativity, and innovation.
        </p>
      </div>
    </section>
  )
}
