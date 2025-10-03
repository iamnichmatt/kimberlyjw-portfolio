"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

interface ThreeSceneProps {
  scrollProgress: number
}

export default function ThreeScene({ scrollProgress }: ThreeSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<{
    scene?: THREE.Scene
    camera?: THREE.PerspectiveCamera
    renderer?: THREE.WebGLRenderer
    diamond?: THREE.Mesh
    clock?: THREE.Clock
    currentRotationSpeed?: number
    targetRotationSpeed?: number
    lastScrollY?: number
    scrollAngle?: number
    spinAngle?: number
  }>({})
  const scrollProgressRef = useRef(0)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const scene = new THREE.Scene()
    const clock = new THREE.Clock()

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.0

    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.set(1.2, 1.6, 7.5)
    camera.lookAt(0, 1, 0)

    const ambientLight = new THREE.AmbientLight(0xffffff, 2.0)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2)
    directionalLight.position.set(5, 10, 7.5)
    scene.add(directionalLight)

    const shadowLight = new THREE.SpotLight(0xffffff, 2.5, 20, Math.PI / 4, 1)
    shadowLight.position.set(5, 5, 5)
    shadowLight.target.position.set(0, 0, 0)
    scene.add(shadowLight)
    scene.add(shadowLight.target)

    const geometry = new THREE.OctahedronGeometry(1.2)

    const material = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.9,
    })

    const diamond = new THREE.Mesh(geometry, material)
    diamond.scale.set(0.6, 1.1, 0.6)
    diamond.position.y = 0.5
    scene.add(diamond)

    const idleSpeed = 0.0012 // very slow idle spin (radians/frame)

    sceneRef.current = {
      scene,
      camera,
      renderer,
      diamond,
      clock,
      currentRotationSpeed: idleSpeed,
      targetRotationSpeed: idleSpeed,
      lastScrollY: window.scrollY,
      scrollAngle: 0,
      spinAngle: 0,
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY
      const scrollDelta = scrollTop - (sceneRef.current.lastScrollY || 0)
      sceneRef.current.lastScrollY = scrollTop

      const scrollInfluence = 0.0006
      const impulse = scrollDelta * scrollInfluence
      const maxImpulse = 0.03
      sceneRef.current.targetRotationSpeed = idleSpeed + Math.max(Math.min(impulse, maxImpulse), -maxImpulse)
    }

    const handleResize = () => {
      if (sceneRef.current.camera && sceneRef.current.renderer) {
        sceneRef.current.camera.aspect = window.innerWidth / window.innerHeight
        sceneRef.current.camera.updateProjectionMatrix()
        sceneRef.current.renderer.setSize(window.innerWidth, window.innerHeight)
      }
    }

    const animate = () => {
      requestAnimationFrame(animate)

      if (sceneRef.current.diamond && sceneRef.current.clock) {
        const elapsedTime = sceneRef.current.clock.getElapsedTime()
        const easingFactor = 0.04 // faster easing to feel “post-effect” after scroll

        sceneRef.current.currentRotationSpeed! +=
          (sceneRef.current.targetRotationSpeed! - sceneRef.current.currentRotationSpeed!) * easingFactor
        sceneRef.current.targetRotationSpeed! += (idleSpeed - sceneRef.current.targetRotationSpeed!) * 0.02

        sceneRef.current.spinAngle += sceneRef.current.currentRotationSpeed!

        sceneRef.current.diamond.position.y = 0.5 + Math.sin(elapsedTime * 0.08) * 0.015
        sceneRef.current.diamond.rotation.x = Math.sin(elapsedTime * 0.02) * 0.006
        sceneRef.current.diamond.rotation.z = Math.sin(elapsedTime * 0.025) * 0.006

        sceneRef.current.diamond.rotation.y = sceneRef.current.spinAngle
      }

      if (sceneRef.current.renderer && sceneRef.current.scene && sceneRef.current.camera) {
        sceneRef.current.renderer.render(sceneRef.current.scene, sceneRef.current.camera)
      }
    }

    animate()

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)

      if (sceneRef.current.scene) {
        sceneRef.current.scene.traverse((obj: any) => {
          if (obj.isMesh) {
            obj.geometry?.dispose?.()
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m: any) => m?.dispose?.())
            } else {
              obj.material?.dispose?.()
            }
          }
        })
      }
      if (sceneRef.current.renderer) {
        sceneRef.current.renderer.dispose()
      }
    }
  }, [])

  useEffect(() => {
    scrollProgressRef.current = scrollProgress
  }, [scrollProgress])

  return (
    <canvas
      ref={canvasRef}
      id="bg"
      className="fixed top-0 left-0 w-full h-screen pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}
