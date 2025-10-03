"use client"

import { useState } from "react"
import Image from "next/image"

interface CertificatePreviewProps {
  title: string
  imageSrc: string
  description?: string
  onClick: () => void
}

export default function CertificatePreview({ title, imageSrc, description, onClick }: CertificatePreviewProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="relative group cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black/50"
      role="button"
      tabIndex={0}
      aria-label={`View certificate: ${title}`}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onClick()
        }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Certificate Thumbnail */}
      <div className="relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 group-hover:scale-105">
        <Image
          src={imageSrc || "/placeholder.svg"}
          alt={title}
          width={300}
          height={200}
          className="object-cover w-full h-48"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
      </div>

      {/* Title */}
      <p className="text-sm font-medium mt-2 text-center">{title}</p>

      {/* Hover/Focus Preview */}
      {isHovered && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 z-20 pointer-events-none">
          <div className="bg-white rounded-lg shadow-2xl border border-gray-200 p-4 max-w-xs">
            <Image
              src={imageSrc || "/placeholder.svg"}
              alt={title}
              width={280}
              height={200}
              className="rounded-md shadow-sm object-cover w-full h-32"
            />
            <p className="text-xs font-medium mt-2 text-gray-900">{title}</p>
            {description && <p className="text-xs text-gray-600 mt-1">{description}</p>}
            <p className="text-xs text-blue-600 mt-2">Click to view full size</p>
          </div>
          {/* Arrow */}
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-l border-t border-gray-200 rotate-45" />
        </div>
      )}
    </div>
  )
}
