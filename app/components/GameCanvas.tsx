"use client"

import React, { useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface GameCanvasProps {
  onScoreUpdate: (delta: number) => void
  onGameOver: (finalScore: number) => void
  difficulty: number
  moveDirection?: "left" | "right" | null
  fire?: boolean
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  onScoreUpdate,
  onGameOver,
  difficulty,
  moveDirection,
  fire,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [playerX, setPlayerX] = useState(0)
  const [playerY, setPlayerY] = useState(0)
  const [bullets, setBullets] = useState<Array<{ x: number; y: number }>>([])
  const [enemies, setEnemies] = useState<Array<{ x: number; y: number }>>([])
  const [score, setScore] = useState(0)
  const [isGameOver, setIsGameOver] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      const width = canvas.parentElement?.clientWidth || 320
      const height = Math.round((width * 9) / 16)
      canvas.width = width
      canvas.height = height
      setPlayerX(width / 2)
      setPlayerY(height - 30)
    }

    resize()
    window.addEventListener("resize", resize)
    return () => window.removeEventListener("resize", resize)
  }, [])

  useEffect(() => {
    let animationFrameId: number
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const spawnEnemy = () => {
      const x = Math.random() * canvas.width
      setEnemies(prev => [...prev, { x, y: -20 }])
    }

    const loop = () => {
      if (isGameOver) {
        return
      }

      setPlayerX(prev => {
        const speed = 4 + difficulty
        if (moveDirection === "left") return Math.max(10, prev - speed)
        if (moveDirection === "right") return Math.min(canvas.width - 10, prev + speed)
        return prev
      })

      if (fire) {
        setBullets(prev => [...prev, { x: playerX, y: playerY }])
      }

      setBullets(prev =>
        prev
          .map(bullet => ({ ...bullet, y: bullet.y - 6 }))
          .filter(bullet => bullet.y > -10)
      )

      setEnemies(prev =>
        prev
          .map(enemy => ({ ...enemy, y: enemy.y + 2 + difficulty * 0.5 }))
          .filter(enemy => enemy.y < canvas.height + 20)
      )

      setEnemies(prevEnemies => {
        const remaining: typeof prevEnemies = []
        const updatedBullets: typeof bullets = []
        let hits = 0

        prevEnemies.forEach(enemy => {
          let hit = false
          bullets.forEach(bullet => {
            const dx = bullet.x - enemy.x
            const dy = bullet.y - enemy.y
            if (Math.hypot(dx, dy) < 15) {
              hit = true
            } else {
              updatedBullets.push(bullet)
            }
          })

          if (hit) {
            hits += 1
          } else {
            remaining.push(enemy)
          }
        })

        if (hits > 0) {
          const addedScore = hits * 10
          setScore(prev => prev + addedScore)
          onScoreUpdate(addedScore)
          setBullets(updatedBullets)
        }

        return remaining
      })

      const playerHit = enemies.some(enemy => {
        const dx = playerX - enemy.x
        const dy = playerY - enemy.y
        return Math.hypot(dx, dy) < 20
      })

      if (playerHit && !isGameOver) {
        setIsGameOver(true)
        onGameOver(score)
        return
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = "#111"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = "#0f0"
      ctx.beginPath()
      ctx.moveTo(playerX, playerY)
      ctx.lineTo(playerX - 10, playerY + 20)
      ctx.lineTo(playerX + 10, playerY + 20)
      ctx.closePath()
      ctx.fill()

      ctx.fillStyle = "#ff0"
      bullets.forEach(bullet => {
        ctx.beginPath()
        ctx.arc(bullet.x, bullet.y, 3, 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.fillStyle = "#f44"
      enemies.forEach(enemy => {
        ctx.fillRect(enemy.x - 10, enemy.y - 10, 20, 20)
      })

      if (Math.random() < 0.02 + difficulty * 0.005) {
        spawnEnemy()
      }

      animationFrameId = requestAnimationFrame(loop)
    }

    animationFrameId = requestAnimationFrame(loop)

    return () => cancelAnimationFrame(animationFrameId)
  }, [difficulty, moveDirection, fire, onScoreUpdate, onGameOver, playerX, playerY, bullets, enemies, score, isGameOver])

  return (
    <canvas
      ref={canvasRef}
      className={cn("w-full bg-black", "aspect-video")}
    />
  )
}
