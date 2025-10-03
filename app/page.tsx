"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Github, Linkedin, Instagram } from "lucide-react"
import ThreeScene from "@/components/three-scene"
import ScrollIndicator from "@/components/scroll-indicator"
import ProjectModal from "@/components/project-modal"
import CertificateModal from "@/components/certificate-modal"

export default function Portfolio() {
  const [headerVisible, setHeaderVisible] = useState(false)
  const [welcomeVisible, setWelcomeVisible] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [figmaModalOpen, setFigmaModalOpen] = useState(false)
  const [taraModalOpen, setTaraModalOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [displayedText, setDisplayedText] = useState("")
  const [currentJobIndex, setCurrentJobIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showAllCertificates, setShowAllCertificates] = useState(false)
  const [certificateModal, setCertificateModal] = useState<{
    isOpen: boolean
    title: string
    imageSrc: string
    description?: string
  }>({
    isOpen: false,
    title: "",
    imageSrc: "",
    description: "",
  })

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = Math.min(scrollTop / docHeight, 1)

      setScrollProgress(progress)

      const shouldShowHeader = scrollTop > window.innerHeight * 0.5
      setHeaderVisible(shouldShowHeader)
      setWelcomeVisible(!shouldShowHeader)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const jobTitles = ["CREATIVE DEVELOPER", "CONTENT CREATOR"]
    const currentText = jobTitles[currentJobIndex]
    const typingSpeed = 100
    const deletingSpeed = 50
    const pauseDuration = 3000

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayedText.length < currentText.length) {
            setDisplayedText(currentText.slice(0, displayedText.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), pauseDuration)
          }
        } else {
          if (displayedText.length > 0) {
            setDisplayedText(currentText.slice(0, displayedText.length - 1))
          } else {
            setIsDeleting(false)
            setCurrentJobIndex((prev) => (prev + 1) % jobTitles.length)
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed,
    )

    return () => clearTimeout(timeout)
  }, [displayedText, isDeleting, currentJobIndex])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const sections = document.querySelectorAll(".content-section")
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const openCertificateModal = (cert: { title: string; imageSrc: string; description?: string }) => {
    setCertificateModal({
      isOpen: true,
      title: cert.title,
      imageSrc: cert.imageSrc,
      description: cert.description,
    })
  }

  const closeCertificateModal = () => {
    setCertificateModal({
      isOpen: false,
      title: "",
      imageSrc: "",
      description: "",
    })
  }

  const getBackgroundGradient = () => {
    const oceanColor = [182, 202, 212] // #b6cad4 (OCEAN)
    const sandColor = [255, 243, 229] // #fff3e5 (SAND)

    const interpolateColor = (c1: number[], c2: number[], t: number) =>
      c1.map((v, i) => Math.round(v + (c2[i] - v) * t))

    const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

    const r = Math.min(Math.max(scrollProgress, 0), 1)

    // Phase A: 0 → 0.90 ocean → sand (ease)
    // Phase B: 0.90 → 1.00 sand → ocean (gentle tail)
    let blend = 0
    if (r <= 0.9) {
      blend = easeInOut(r / 0.9)
    } else {
      const tail = (r - 0.9) / 0.1
      blend = 1 - easeInOut(tail)
    }

    const topColor = oceanColor
    const bottomColor = interpolateColor(oceanColor, sandColor, blend)
    const midColor = interpolateColor(oceanColor, bottomColor, 0.45)

    return `linear-gradient(180deg,
      rgb(${topColor.join(",")}) 0%,
      rgb(${midColor.join(",")}) 65%,
      rgb(${bottomColor.join(",")}) 100%)`
  }

  const allCertificates = [
    {
      title: "JavaScript (Basic) - HackerRank",
      organization: "HackerRank",
      date: "September 28, 2025",
      description: ["Earned certification in JavaScript fundamentals and basic programming concepts."],
      certificateImage: "/images/certificates/javascript-basic.png",
    },
    {
      title: "Software Engineer - HackerRank",
      organization: "HackerRank",
      date: "September 25, 2025",
      description: ["Earned certification in software engineering principles and problem-solving skills."],
      certificateImage: "/images/certificates/software-engineer.png",
    },
    {
      title: "CSS (Basic) - HackerRank",
      organization: "HackerRank",
      date: "September 25, 2025",
      description: ["Earned certification in CSS fundamentals and styling techniques."],
      certificateImage: "/images/certificates/css-basic.png",
    },
    {
      title: "HIMTI Care Activist (IT Student Association)",
      organization: "BINUS University",
      date: "2024/2025",
      description: [
        "Selected for a competitive leadership development program (LDKP 2024) based on high potential demonstrated during member orientation events.",
        "Produced and edited the official recap video for TECHNO 2024, the university's main orientation event for over 500 new students, showcasing skills in video production and post-production.",
      ],
      certificateImage: "/images/certificates/himti-care.png",
    },
    {
      title: "Digital Marketer",
      organization: "BINUS University",
      date: "Oct 2023 – May 2024",
      description: [
        'As a key team member, I managed the end-to-end project lifecycle for digital content, from concept to final delivery. My leadership on 6 specific projects involved analyzing performance data to achieve over 212K+ views, and a highlight was engineering the innovative "Class Takeover" concept, which was adopted as a scalable flagship series. Overall, I contributed to a collaborative effort that produced over 20 digital assets and generated more than 1 million total views.',
      ],
      certificateImage: null,
      showNoCertTooltip: true,
    },
    {
      title: "Social Media & Content Intern",
      organization: "HMBDY",
      date: "May 2025 – July 2025",
      description: [
        "Directed the end-to-end content strategy for Instagram and TikTok, leveraging viral content to drive substantial growth, including a 212% increase in profile visits and an 80.5% rise in link taps, with campaigns reaching over 84K views.",
      ],
      certificateImage: "/images/certificates/hmbdy-certificate.png",
    },
    {
      title: "Coordinator of IT & Communication, Student Council",
      organization: "Petra 1 Christian Senior High School",
      date: "2021-2022",
      description: [
        "Spearheaded the Student Council's digital engagement strategy, single-handedly growing the official TikTok account to 3,000+ followers and generating over 2.5 million views within a few months.",
      ],
      certificateImage: "/images/certificates/osis-2021-2022.jpg",
    },
    {
      title: "Production Club PIC",
      organization: "Petra 1 Christian Senior High School",
      date: "2021-2022",
      description: [
        "Selected as the top candidate from 40 peers to lead the new PSALMS Production club, where I managed all operations, directed creative projects from concept to completion, and served as a primary songwriter and musician.",
      ],
      certificateImage: "/images/certificates/pic-psalms-2021-2022.jpg",
    },
    {
      title: "English Festival Committee",
      organization: "Petra 1 Christian Senior High School",
      date: "2022",
      description: [
        "Owned the social media content production for the English Festival's promotional campaign, managing all creation, editing, and publishing for the official Instagram account to drive student engagement and awareness.",
      ],
      certificateImage: "/images/certificates/publication-kimberly-joseph-wirawan.jpg",
    },
  ]

  const displayedCertificates = showAllCertificates ? allCertificates : allCertificates.slice(0, 3)

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    // header heights: h-20 (80px) mobile, h-24 (96px) desktop
    const headerHeight = window.innerWidth >= 768 ? 96 : 80
    const y = el.getBoundingClientRect().top + window.scrollY - headerHeight - 4
    window.scrollTo({ top: y, behavior: "smooth" })
  }

  return (
    <div className="min-h-screen text-gray-900 relative overflow-x-hidden">
      <div
        className="fixed inset-0 w-full h-full -z-10"
        style={{
          background: getBackgroundGradient(),
          transition: "background 0.3s ease-out",
        }}
      />

      <ThreeScene scrollProgress={scrollProgress} />

      {/* Header */}
      <header
        className={`fixed top-0 left-0 w-full z-50 px-4 md:px-8 transition-all duration-400 ${
          headerVisible ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        style={{
          backgroundColor: "rgba(26, 26, 26, 0.9)",
          backdropFilter: "blur(25px)",
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.3)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center h-20 md:h-24">
          <Link
            href="#"
            className="text-lg md:text-xl font-normal text-white font-[family-name:var(--font-luxury)]"
            onClick={(e) => {
              e.preventDefault()
              setMobileMenuOpen(false)
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
          >
            Kimberly JW
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex">
            {["about", "skills", "projects", "education", "certifications", "contact"].map((item) => (
              <Link
                key={item}
                href={`#${item}`}
                className="text-white font-normal text-base lg:text-lg ml-6 lg:ml-10 relative pb-1 hover:after:scale-x-100 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white after:scale-x-0 after:origin-right after:transition-transform after:duration-300 hover:after:origin-left capitalize"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item)
                }}
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <div
              className={`w-7 h-0.5 bg-white transition-transform duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <div
              className={`w-7 h-0.5 bg-white my-2 transition-opacity duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`}
            />
            <div
              className={`w-7 h-0.5 bg-white transition-transform duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav
          className={`md:hidden fixed top-0 right-0 w-3/4 max-w-xs h-screen bg-gray-900/95 backdrop-blur-md flex flex-col justify-center items-center gap-6 transition-transform duration-400 ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {["about", "skills", "projects", "education", "certifications", "contact"].map((item) => (
            <Link
              key={item}
              href={`#${item}`}
              className="text-white text-xl capitalize"
              onClick={(e) => {
                e.preventDefault()
                setMobileMenuOpen(false)
                // small delay to allow panel to close before scrolling
                setTimeout(() => scrollToSection(item), 50)
              }}
            >
              {item}
            </Link>
          ))}
        </nav>
      </header>

      {/* Welcome Section */}
      <section
        id="welcome"
        className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center p-4 md:p-8 w-full transition-all duration-600 ${
          welcomeVisible ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="relative">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light leading-none tracking-[0.15em] relative z-10 text-gray-800 font-luxury whitespace-nowrap py-0 text-center mb-4 px-0 border-0 leading-7">
            KIMBERLY JW
          </h1>
          <div className="text-xs sm:text-sm md:text-base font-medium tracking-[0.3em] text-gray-700 relative z-10 h-6 py-0">
            {displayedText}
            <span className="animate-pulse">|</span>
          </div>
        </div>
      </section>

      {/* Scroll Indicator */}
      <ScrollIndicator />

      {/* Main Content */}
      <main className="content-section max-w-4xl mx-auto p-6 sm:p-8 md:p-20 text-center opacity-0 translate-y-10 transition-all duration-600 mb-[400px]">
        {/* ID Card Section */}
        <section
          id="id-card"
          className="content-section opacity-0 translate-y-10 transition-all duration-600 leading-7 border-0 my-0 py-4 mx-auto"
          style={{
            width: "min(680px, calc(100% - 2rem))", // always keep ~1rem gutter per side
            marginTop: "100vh",
            marginBottom: "2rem",
            padding: "clamp(0.75rem, 2vw, 1.5rem)",
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: "24px",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.1)",
            minHeight: "clamp(360px, 55vh, 520px)",
            scrollMarginTop: "110px",
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-[35%_1fr] gap-3 sm:gap-4 w-full h-full">
            <div className="flex sm:block items-center justify-center">
              <Image
                src="/images/pfpclose.jpg"
                alt="Kimberly Joseph"
                width={220}
                height={264}
                className="rounded-2xl shadow-lg object-cover h-32 sm:h-full sm:aspect-[5/6] sm:w-full w-auto py-0.5 px-0.5"
              />
            </div>

            <div className="flex flex-col justify-between h-full text-left">
              <div className="border-white/30 border-b sm:pb-3 py-1 px-0">
                <h2 className="font-normal leading-tight text-gray-900 sm:mb-2 text-xl sm:text-2xl md:text-3xl mx-0">
                  Kimberly Joseph Wirawan
                </h2>
                <p className="text-[10px] sm:text-xs font-medium text-gray-700 uppercase tracking-wider py-0">
                  SHE/HER
                </p>
              </div>

              {/* Details grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:gap-y-4 sm:py-4 py-1 px-0">
                <div>
                  <div className="text-[10px] sm:text-xs uppercase text-gray-600">Birth</div>
                  <div className="font-medium text-gray-900 text-xs sm:text-sm md:text-base">25 DEC 2005</div>
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs uppercase text-gray-600">GPA</div>
                  <div className="font-medium text-gray-900 text-xs sm:text-sm md:text-base">3.43 / 4.00</div>
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs uppercase text-gray-600">Location</div>
                  <div className="font-medium text-gray-900 text-xs sm:text-sm md:text-base">Tangerang, Banten</div>
                </div>
                <div className="relative group">
                  <div className="text-[10px] sm:text-xs uppercase text-gray-600">Languages</div>
                  <div className="font-medium text-gray-900 text-xs sm:text-sm md:text-base">ID | ENG | CHN</div>
                  {/* tooltip kept intact */}
                  <div className="absolute top-full left-0 mt-2 w-80 bg-black/90 text-white text-left rounded-lg p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-20 shadow-xl">
                    <ul className="space-y-2 text-sm">
                      <li>
                        <strong>Indonesian:</strong> Native
                      </li>
                      <li>
                        <strong>English:</strong> Professional Proficiency
                      </li>
                      <li>
                        <strong>Chinese:</strong> Elementary Proficiency
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-2">
                  <div className="text-[10px] sm:text-xs uppercase text-gray-600">Status</div>
                  <div className="font-medium text-gray-900 text-xs sm:text-sm md:text-base">
                    Computer Science Student (3rd Year)
                  </div>
                </div>
              </div>

              <div className="sm:pt-1.5 mt-1 sm:mt-2 py-1 px-1">
                <Link
                  href="/CV - KIMBERLY JOSEPH WIRAWAN.pdf"
                  download="CV - KIMBERLY JOSEPH WIRAWAN.pdf"
                  className="inline-block sm:px-4 sm:py-2 bg-gray-900 text-white rounded-full font-medium text-center hover:bg-gray-700 hover:-translate-y-1 transition-all duration-300 text-xs sm:text-sm leading-7 px-3 py-0.5 h-fit w-fit"
                >
                  Download CV
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="content-section max-w-6xl mx-auto p-6 sm:p-8 md:p-20 text-left opacity-0 translate-y-10 transition-all duration-600 mr-auto mb-11"
          style={{
            background: "rgba(26, 26, 26, 0.9)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "24px",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
            scrollMarginTop: "110px",
          }}
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-6 text-center"
            style={{ color: "#b6cad4" }}
          >
            About Me
          </h2>
          <p className="text-sm sm:text-base md:text-lg leading-relaxed text-center" style={{ color: "#b6cad4" }}>
            A third-year Computer Science student driven to see gaps and build solutions. My background in digital
            marketing bridges creative vision with technical execution; I used data to decode user behavior, a strategy
            that empowered me to engineer a flagship series from scratch and drive campaigns to over a million views. I
            now channel that same analytical energy into writing clean, efficient code, with the ambition to architect
            intuitive, data-driven experiences that solve real-world problems.
          </p>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          className="content-section max-w-6xl mx-auto p-6 sm:p-8 md:p-20 text-center opacity-0 translate-y-10 transition-all duration-600 mb-11"
          style={{
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: "24px",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
            scrollMarginTop: "110px",
          }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-3">
            Programming Languages & Softwares
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 md:mb-10 ml-0">
            A collection of the primary languages, frameworks, and tools I work with.
          </p>
          <div className="flex justify-center py-1.5">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 sm:gap-6 md:gap-10 max-w-5xl px-1 py-1">
              {[
                { name: "C++", icon: "/images/skills/cpp.png" },
                { name: "C#", icon: "/images/skills/csharp.png" },
                { name: "HTML", icon: "/images/skills/html.png" },
                { name: "CSS", icon: "/images/skills/css.png" },
                { name: "JavaScript", icon: "/images/skills/javascript.png" },
                { name: "Java", icon: "/images/skills/java.png" },
                { name: "Python", icon: "/images/skills/python.png" },
                { name: "Figma", icon: "/images/skills/figma.png" },
                { name: "Unity", icon: "/images/skills/unity.png" },
                { name: "Node.js", icon: "/images/skills/nodejs.png" },
              ].map((skill) => (
                <div
                  key={skill.name}
                  className="relative flex flex-col items-center gap-2 sm:gap-3 w-10 sm:w-12 md:w-16 text-center group"
                >
                  <Image
                    src={skill.icon || "/placeholder.svg"}
                    alt={`${skill.name} Logo`}
                    width={64}
                    height={64}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 w-full h-auto"
                  />
                  <div className="absolute -bottom-8 sm:-bottom-10 left-1/2 -translate-x-1/2 bg-black/90 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-medium opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 whitespace-nowrap z-20">
                    {skill.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="content-section max-w-6xl mx-auto p-6 sm:p-8 md:p-20 text-center opacity-0 translate-y-10 transition-all duration-600 mb-11"
          style={{
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: "24px",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
            scrollMarginTop: "110px",
          }}
        >
          <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-2">Browse My Recent</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-6 md:mb-10">
            Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-6 md:gap-10 text-left">
            {/* Asphalt 9 Project */}
            <div
              className="group cursor-pointer rounded-3xl overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2"
              onClick={() => setFigmaModalOpen(true)}
            >
              <div className="relative aspect-[4/3] bg-gray-200 overflow-hidden">
                <Image
                  src="/images/a9-preview.png"
                  alt="Asphalt 9: Rejends Preview"
                  fill
                  className="object-cover transition-transform duration-400 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white transform translate-y-16 transition-transform duration-400 group-hover:translate-y-0">
                  <h3 className="text-xl md:text-2xl font-normal mb-2">Asphalt 9: Rejends</h3>
                  <p className="text-white/85 mb-4 text-sm md:text-base">
                    A website redesign concept for the game Asphalt 9: Legends.
                  </p>
                  <div className="opacity-0 transition-opacity duration-300 delay-100 group-hover:opacity-100">
                    <div className="flex justify-center">
                      <button className="px-4 py-2 border border-white rounded-full text-sm font-medium hover:bg-white hover:text-gray-900 transition-colors">
                        View Prototype
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* TARA Project */}
            <div
              className="group cursor-pointer rounded-3xl overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2"
              onClick={() => setTaraModalOpen(true)}
            >
              <div className="relative aspect-[4/3] bg-gray-200 overflow-hidden">
                <Image
                  src="/images/tara-logo.png"
                  alt="TARA: A Sign Language App Preview"
                  fill
                  className="object-contain transition-transform duration-400 group-hover:scale-105 p-8"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white transform translate-y-16 transition-transform duration-400 group-hover:translate-y-0">
                  <h3 className="text-xl md:text-2xl font-normal mb-2">TARA: A Sign Language App</h3>
                  <p className="text-white/85 mb-4 text-sm md:text-base">
                    A mobile application prototype for learning and translating sign language.
                  </p>
                  <div className="opacity-0 transition-opacity duration-300 delay-100 group-hover:opacity-100 flex justify-center gap-4">
                    <button className="px-4 py-2 border border-white rounded-full text-sm font-medium hover:bg-white hover:text-gray-900 transition-colors">
                      View Prototype
                    </button>
                    <Link
                      href="https://github.com/cerii05/Tara"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 border border-white rounded-full text-sm font-medium hover:bg-white hover:text-gray-900 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      GitHub
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section
          id="education"
          className="content-section max-w-4xl mx-auto p-6 sm:p-8 md:p-20 text-center opacity-0 translate-y-10 transition-all duration-600 mb-11"
          style={{
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: "24px",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
            scrollMarginTop: "110px",
          }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-8 md:mb-10">
            Education
          </h2>

          <div className="space-y-6 md:space-y-8 text-left">
            <div className="p-4 md:p-6 border border-white/20 rounded-xl">
              <h3 className="text-lg sm:text-xl md:text-2xl font-normal mb-1">BINUS University Alam Sutera</h3>
              <p className="text-gray-600 font-medium mb-1 text-xs md:text-sm">
                Tangerang, Banten, Indonesia | August 2023 – Present
              </p>
              <p className="font-medium mb-4 text-sm md:text-base">Computer Science – Bachelor of Computer Science</p>
              <ul className="space-y-2 text-gray-700 text-sm md:text-base">
                <li className="flex items-start">
                  <span className="mr-3 font-bold">·</span>
                  Entry Scholarship
                </li>
                <li className="flex items-start">
                  <span className="mr-3 font-bold">·</span>
                  GPA: 3.43 / 4.00
                </li>
              </ul>
            </div>

            <div className="p-4 md:p-6 border border-white/20 rounded-xl">
              <h3 className="text-lg sm:text-xl md:text-2xl font-normal mb-1">Petra 1 Christian High School</h3>
              <p className="text-gray-600 font-medium mb-1 text-xs md:text-sm">
                Surabaya, East Java, Indonesia | July 2020 – 2023
              </p>
              <p className="font-medium mb-4 text-sm md:text-base">Natural Science – High School Diploma</p>
              <ul className="space-y-2 text-gray-700 text-sm md:text-base">
                <li className="flex items-start">
                  <span className="mr-3 font-bold">·</span>
                  Entry Scholarship
                </li>
                <li className="flex items-start">
                  <span className="mr-3 font-bold">·</span>
                  Active in 5 student organizations and volunteered for major event committees.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Certifications & Experiences Section */}
        <section
          id="certifications"
          className="content-section max-w-6xl mx-auto p-6 sm:p-8 md:p-20 text-left opacity-0 translate-y-10 transition-all duration-600 mb-11"
          style={{
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: "24px",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
            scrollMarginTop: "110px",
          }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-8 md:mb-10 text-center">
            Certifications & Experiences
          </h2>
          <div className="space-y-6 relative">
            {displayedCertificates.map((cert, index) => (
              <div
                key={index}
                className={`relative group p-4 md:p-6 border border-white/20 rounded-xl hover:-translate-y-1 hover:shadow-lg hover:bg-white/10 transition-all duration-300 ${cert.certificateImage ? "cursor-pointer" : ""}`}
                onClick={() =>
                  cert.certificateImage &&
                  openCertificateModal({
                    title: cert.title,
                    imageSrc: cert.certificateImage,
                    description: `${cert.organization} • ${cert.date}`,
                  })
                }
              >
                <h3 className="text-lg sm:text-xl md:text-2xl font-normal tracking-tight mb-1">{cert.title}</h3>
                <p className="text-gray-700 text-xs md:text-sm mb-1">{cert.organization}</p>
                <p className="text-gray-600 text-[10px] md:text-xs mb-4">{cert.date}</p>
                <ul className="space-y-2 text-sm md:text-base">
                  {cert.description.map((item, i) => (
                    <li key={i} className="flex items-start leading-relaxed">
                      <span className="mr-3 mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>

                {cert.showNoCertTooltip && (
                  <div
                    className="absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center text-black text-xs font-bold cursor-help group/tooltip"
                    style={{
                      background: "rgba(255, 255, 255, 0.6)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255, 255, 255, 0.7)",
                    }}
                    aria-label="No certification"
                    title="No certification"
                  >
                    ?
                  </div>
                )}

                {cert.certificateImage && (
                  <div className="absolute top-1/2 right-4 -translate-y-1/2 w-72 md:w-80 lg:w-96 max-w-[90%] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-20 pointer-events-none hidden md:block">
                    <div className="bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden">
                      <Image
                        src={cert.certificateImage || "/placeholder.svg"}
                        alt={cert.title}
                        width={384}
                        height={256}
                        className="w-full h-56 object-cover"
                      />
                      <div className="p-3 bg-white">
                        <p className="text-xs text-gray-600 text-center">{cert.title}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {!showAllCertificates && (
            <div className="flex justify-center mt-8">
              <button
                onClick={() => setShowAllCertificates(true)}
                className="py-3 bg-gray-900 text-white rounded-full font-medium text-sm hover:bg-gray-700 hover:-translate-y-1 transition-all duration-300 px-10"
              >
                View All
              </button>
            </div>
          )}
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="content-section max-w-4xl mx-auto p-6 sm:p-8 md:p-20 text-center opacity-0 translate-y-10 transition-all duration-600 mb-0"
          style={{
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: "24px",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
            scrollMarginTop: "110px",
          }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-4 sm:mb-6">
            Get In Touch
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 sm:mb-8">
            If you're looking for a creative collaborator, let's connect!
          </p>

          <Link
            href="mailto:kimberlyjsphw@gmail.com"
            className="inline-block px-6 sm:px-8 py-2.5 sm:py-3 bg-black text-white rounded-full font-semibold hover:bg-gray-900 hover:-translate-y-0.5 transition-all duration-300 mb-8 sm:mb-12 shadow-[0_8px_20px_rgba(0,0,0,0.25)] text-sm sm:text-base"
          >
            Email Me
          </Link>

          <div className="flex justify-center gap-4 sm:gap-6">
            {[
              { icon: Instagram, href: "https://www.instagram.com/kimberlyjsph", label: "Instagram" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/kimberlyjosephw/", label: "LinkedIn" },
              { icon: Github, href: "https://github.com/kimberlyjs", label: "GitHub" },
            ].map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-white/20 border border-white/25 rounded-2xl hover:bg-white/30 hover:-translate-y-0.5 transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon size={24} className="sm:w-7 sm:h-7" />
              </Link>
            ))}
          </div>
        </section>

        {/* Leave empty space so the diamond remains visible behind */}
        <div aria-hidden="true" className="md:h-0.5 h-80" />
      </main>

      {/* Footer */}
      <footer className="text-center py-12 sm:py-16 text-gray-600 text-sm sm:text-base">
        <p>&copy; 2025 Kimberly Joseph</p>
      </footer>

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={certificateModal.isOpen}
        onClose={closeCertificateModal}
        title={certificateModal.title}
        imageSrc={certificateModal.imageSrc}
        description={certificateModal.description}
      />

      {/* Project Modals */}
      <ProjectModal
        isOpen={figmaModalOpen}
        onClose={() => setFigmaModalOpen(false)}
        title="Asphalt 9: Rejends"
        embedUrl="https://embed.figma.com/design/fqjv1GWbt7PrX4RurEV3JR/Asphalt-9--Rejends-Website?node-id=0-1&embed-host=share"
      />

      <ProjectModal
        isOpen={taraModalOpen}
        onClose={() => setTaraModalOpen(false)}
        title="TARA: A Sign Language App"
        embedUrl="https://embed.figma.com/design/03cv4Dp7mgbQzJjaqiAJr5/TARA?node-id=0-1&embed-host=share"
      />
    </div>
  )
}
