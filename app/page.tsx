"use client"

import React, { useEffect, useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { ScoreBoard } from "@/app/components/ScoreBoard"
import { GameCanvas } from "@/app/components/GameCanvas"
import { TouchControls } from "@/app/components/TouchControls"
import { GameOverOverlay } from "@/app/components/GameOverOverlay"
import { api } from "@/lib/api"
import { cn } from "@/lib/utils"

export default function Home() {
  const [highScore, setHighScore] = useState(0)
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [difficulty, setDifficulty] = useState(1)
  const [gameRunning, setGameRunning] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [moveDirection, setMoveDirection] = useState<"left" | "right" | null>(null)
  const [fireSignal, setFireSignal] = useState(false)

  useEffect(() => {
    ;(async () => {
      const stored = await api.get<number>("highScore", 0)
      setHighScore(stored)
    })()
  }, [])

  useEffect(() => {
    const newLevel = Math.floor(score / 100) + 1
    if (newLevel !== level) {
      setLevel(newLevel)
      setDifficulty(newLevel)
    }
  }, [score, level])

  const handleStart = useCallback(() => {
    setScore(0)
    setLevel(1)
    setDifficulty(1)
    setGameRunning(true)
    setGameOver(false)
  }, [])

  const handleScoreUpdate = useCallback(
    (delta: number) => {
      setScore(prev => {
        const newScore = prev + delta
        if (newScore > highScore) {
          setHighScore(newScore)
          api.set("highScore", newScore)
        }
        return newScore
      })
    },
    [highScore]
  )

  const handleGameOver = useCallback((finalScore: number) => {
    setGameRunning(false)
    setGameOver(true)
  }, [])

  const handleMove = useCallback((dir: "left" | "right") => {
    setMoveDirection(dir)
    setTimeout(() => setMoveDirection(null), 100)
  }, [])

  const handleFire = useCallback(() => {
    setFireSignal(true)
  }, [])

  useEffect(() => {
    if (fireSignal) {
      const id = setTimeout(() => setFireSignal(false), 50)
      return () => clearTimeout(id)
    }
  }, [fireSignal])

  return (
    <div className={cn("relative flex flex-col items-center p-2", "min-h-screen")}>
      <ScoreBoard score={score} level={level} highScore={highScore} />

      <div className={cn("w-full mt-2")}>
        {gameRunning ? (
          <GameCanvas
            onScoreUpdate={handleScoreUpdate}
            onGameOver={handleGameOver}
            difficulty={difficulty}
            moveDirection={moveDirection}
            fire={fireSignal}
          />
        ) : (
          <div className={cn("flex items-center justify-center w-full h-48 bg-gray-900")}>
            <Button variant="default" size="lg" onClick={handleStart}>
              Start Game
            </Button>
          </div>
        )}
      </div>

      {gameRunning && <TouchControls onMove={handleMove} onFire={handleFire} />}

      {gameOver && (
        <GameOverOverlay
          finalScore={score}
          highScore={highScore}
          onRestart={handleStart}
        />
      )}
    </div>
  )
}
