import * as THREE from "./ThreeJS/build/three.module.js"

// --- Global Variables ---
let scene, camera, renderer, diamond, clock
let lastScrollY = window.scrollY
let currentRotationSpeed = 0.002
let targetRotationSpeed = 0.002

function init() {
  clock = new THREE.Clock()
  scene = new THREE.Scene()

  const canvas = document.querySelector("canvas#bg")
  renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(window.devicePixelRatio)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0

  camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.set(0, 2, 8)
  camera.lookAt(0, 1, 0)

  const ambientLight = new THREE.AmbientLight(0xffffff, 1.5)
  scene.add(ambientLight)

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight.position.set(5, 10, 7.5)
  scene.add(directionalLight)

  const textureLoader = new THREE.TextureLoader()
  const shadowTexture = textureLoader.load("assets/shadows.jpg")

  const shadowLight = new THREE.SpotLight(0xffffff, 2, 20, Math.PI / 4, 1)
  shadowLight.position.set(5, 5, 5)
  shadowLight.target.position.set(0, 0, 0)
  shadowLight.map = shadowTexture
  scene.add(shadowLight)
  scene.add(shadowLight.target)

  createDiamond()
}

const createDiamond = () => {
  const geometry = new THREE.OctahedronGeometry(1.2)

  const material = new THREE.MeshPhysicalMaterial({
    color: 0xc9d3dd,
    metalness: 0.1,
    roughness: 0.1,
    transmission: 0.8,
    opacity: 1.0,
    transparent: true,
    ior: 2.417,
    thickness: 2.0,
  })

  diamond = new THREE.Mesh(geometry, material)
  diamond.scale.set(0.8, 1.5, 0.8)
  diamond.position.y = 0.5

  scene.add(diamond)
}

function handleScroll() {
  const scrollTop = window.scrollY

  const header = document.getElementById("main-header")
  const welcomeSection = document.getElementById("welcome")
  const scrollIndicator = document.getElementById("scroll-indicator")

  if (scrollTop > window.innerHeight * 0.5) {
    header.classList.add("visible")
    welcomeSection.classList.add("fade-out")
    if (scrollIndicator) scrollIndicator.classList.add("hidden")
  } else {
    header.classList.remove("visible")
    welcomeSection.classList.remove("fade-out")
    if (scrollIndicator) scrollIndicator.classList.remove("hidden")
  }

  const scrollDelta = scrollTop - lastScrollY
  lastScrollY = scrollTop
  const idleSpeed = 0.002
  const scrollInfluence = 0.005
  targetRotationSpeed = idleSpeed + scrollDelta * scrollInfluence
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

function animate() {
  requestAnimationFrame(animate)
  const elapsedTime = clock.getElapsedTime()

  if (diamond) {
    const idleSpeed = 0.002
    const easingFactor = 0.05

    currentRotationSpeed += (targetRotationSpeed - currentRotationSpeed) * easingFactor
    targetRotationSpeed += (idleSpeed - targetRotationSpeed) * easingFactor

    diamond.rotation.y += currentRotationSpeed

    diamond.position.y = 0.5 + Math.sin(elapsedTime * 0.8) * 0.1
    diamond.rotation.x = Math.sin(elapsedTime * 0.2) * 0.05
    diamond.rotation.z = Math.sin(elapsedTime * 0.3) * 0.05
  }

  renderer.render(scene, camera)
}

function startTypewriterEffect() {
  const titleElement = document.getElementById("job-title")
  if (!titleElement) return

  const titles = ["CREATIVE DEVELOPER", "CONTENT CREATOR", "GRAPHIC DESIGNER"]
  let titleIndex = 0
  let charIndex = 0
  let isDeleting = false
  const typingSpeed = 150
  const deletingSpeed = 100
  const pauseBetweenTitles = 2000

  function type() {
    const currentTitle = titles[titleIndex]
    let typeTimeout

    if (isDeleting) {
      titleElement.textContent = currentTitle.substring(0, charIndex - 1)
      charIndex--
      typeTimeout = deletingSpeed
    } else {
      titleElement.textContent = currentTitle.substring(0, charIndex + 1)
      charIndex++
      typeTimeout = typingSpeed
    }

    if (!isDeleting && charIndex === currentTitle.length) {
      isDeleting = true
      typeTimeout = pauseBetweenTitles
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false
      titleIndex = (titleIndex + 1) % titles.length
      typeTimeout = 500
    }
    setTimeout(type, typeTimeout)
  }
  type()
}

function initIntersectionObserver() {
  const sections = document.querySelectorAll(".content-section")
  const observerOptions = { root: null, rootMargin: "0px", threshold: 0.1 }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible")
      } else {
        // Optional: remove class when it goes out of view
        // entry.target.classList.remove('is-visible');
      }
    })
  }, observerOptions)

  sections.forEach((section) => {
    observer.observe(section)
  })
}

function setupModal(triggerId, modalId) {
  const modal = document.getElementById(modalId)
  const openBtn = document.getElementById(triggerId)
  const closeBtn = modal.querySelector(".close-button")

  if (!modal || !openBtn || !closeBtn) {
    console.warn(`Modal setup failed for: ${triggerId}, ${modalId}`)
    return
  }

  openBtn.addEventListener("click", (e) => {
    e.preventDefault()
    modal.classList.add("visible")
  })

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("visible")
  })

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("visible")
    }
  })
}

// --- Main Execution ---
window.addEventListener("DOMContentLoaded", () => {
  init()
  animate()
  startTypewriterEffect()
  initIntersectionObserver()

  setupModal("open-figma-modal", "figma-modal")
  setupModal("open-tara-modal", "tara-modal")

  window.addEventListener("scroll", handleScroll, { passive: true })
  window.addEventListener("resize", onWindowResize)
  handleScroll()
})
