"use client"

import React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface GameOverOverlayProps {
  finalScore: number
  highScore: number
  onRestart: () => void
}

export const GameOverOverlay: React.FC<GameOverOverlayProps> = ({
  finalScore,
  highScore,
  onRestart,
}) => {
  return (
    <div className={cn("fixed inset-0 flex items-center justify-center bg-black/70", "p-4")}>
      <Card className={cn("w-full max-w-sm p-6", "bg-gray-800 text-white")}>
        <h2 className={cn("text-2xl font-bold mb-4 text-center")}>Game Over</h2>
        <p className={cn("text-lg mb-2 text-center")}>Score: {finalScore}</p>
        <p className={cn("text-lg mb-4 text-center")}>High Score: {highScore}</p>
        <Button
          variant="default"
          className={cn("w-full h-12 text-lg")}
          onClick={onRestart}
        >
          Restart
        </Button>
      </Card>
    </div>
  )
}
