"use client"

import { useEffect } from "react"
import { X } from "lucide-react"

interface ProjectModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  embedUrl: string
}

export default function ProjectModal({ isOpen, onClose, title, embedUrl }: ProjectModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[1000] p-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 p-4 rounded-2xl relative w-full h-full max-w-6xl max-h-[85vh] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white hover:scale-110 transition-transform"
          aria-label="Close modal"
        >
          <X size={32} />
        </button>
        <iframe src={embedUrl} className="w-full h-full rounded-lg border-none" allowFullScreen title={title} />
      </div>
    </div>
  )
}
