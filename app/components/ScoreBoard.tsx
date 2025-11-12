"use client"

import React from "react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface ScoreBoardProps {
  score: number
  level: number
  highScore: number
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, level, highScore }) => {
  return (
    <Card
      className={cn(
        "flex items-center justify-between p-2",
        "bg-gray-800 text-white",
        "h-12 min-w-full"
      )}
    >
      <div className="text-sm font-medium">Score: {score}</div>
      <div className="text-sm font-medium">Level: {level}</div>
      <div className="text-sm font-medium">High: {highScore}</div>
    </Card>
  )
}
