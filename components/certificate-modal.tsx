"use client"
import Image from "next/image"
import { X } from "lucide-react"

interface CertificateModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  imageSrc: string
  description?: string
}

export default function CertificateModal({ isOpen, onClose, title, imageSrc, description }: CertificateModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end p-6">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden mr-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-2xl font-semibold text-gray-900">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Certificate Image */}
        <div className="p-6 flex justify-center">
          <div className="relative max-w-full">
            <Image
              src={imageSrc || "/placeholder.svg"}
              alt={title}
              width={800}
              height={600}
              className="rounded-lg shadow-lg max-w-full h-auto"
            />
          </div>
        </div>

        {/* Description */}
        {description && (
          <div className="px-6 pb-6">
            <p className="text-gray-600 text-center">{description}</p>
          </div>
        )}
      </div>
    </div>
  )
}
