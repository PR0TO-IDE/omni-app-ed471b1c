"use client"

import React, { useCallback } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface TouchControlsProps {
  onMove: (dir: "left" | "right") => void
  onFire: () => void
}

export const TouchControls: React.FC<TouchControlsProps> = ({ onMove, onFire }) => {
  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>, dir: "left" | "right") => {
      e.preventDefault()
      onMove(dir)
    },
    [onMove]
  )

  const handleTouchEnd = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    e.preventDefault()
  }, [])

  const handleFire = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault()
      onFire()
    },
    [onFire]
  )

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 flex justify-between items-center",
        "bg-black/60 p-2",
        "min-h-[60px]"
      )}
    >
      <div
        className={cn("flex-1 mr-1", "h-full")}
        onTouchStart={e => handleTouchStart(e, "left")}
        onTouchEnd={handleTouchEnd}
      >
        <Button
          variant="ghost"
          className={cn("w-full h-full text-white", "text-lg")}
        >
          
        </Button>
      </div>
      <div className={cn("flex-none mx-1", "h-full")}>
        <Button
          variant="ghost"
          className={cn("h-12 w-12 text-white", "text-2xl")}
          onClick={handleFire}
          onTouchStart={handleFire}
        >
          
        </Button>
      </div>
      <div
        className={cn("flex-1 ml-1", "h-full")}
        onTouchStart={e => handleTouchStart(e, "right")}
        onTouchEnd={handleTouchEnd}
      >
        <Button
          variant="ghost"
          className={cn("w-full h-full text-white", "text-lg")}
        >
          
        </Button>
      </div>
    </div>
  )
}
