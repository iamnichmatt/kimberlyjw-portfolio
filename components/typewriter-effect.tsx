"use client"

import { useEffect, useState } from "react"

interface TypewriterEffectProps {
  titles: string[]
  className?: string
}

export default function TypewriterEffect({ titles, className = "" }: TypewriterEffectProps) {
  const [displayText, setDisplayText] = useState("")
  const [titleIndex, setTitleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const typingSpeed = 150
    const deletingSpeed = 100
    const pauseBetweenTitles = 2000

    const timeout = setTimeout(
      () => {
        const currentTitle = titles[titleIndex]

        if (isDeleting) {
          setDisplayText(currentTitle.substring(0, charIndex - 1))
          setCharIndex((prev) => prev - 1)

          if (charIndex === 0) {
            setIsDeleting(false)
            setTitleIndex((prev) => (prev + 1) % titles.length)
          }
        } else {
          setDisplayText(currentTitle.substring(0, charIndex + 1))
          setCharIndex((prev) => prev + 1)

          if (charIndex === currentTitle.length) {
            setIsDeleting(true)
            return setTimeout(() => {}, pauseBetweenTitles)
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed,
    )

    return () => clearTimeout(timeout)
  }, [titles, titleIndex, charIndex, isDeleting])

  return <p className={`inline-block border-r-2 border-current animate-pulse ${className}`}>{displayText}</p>
}
