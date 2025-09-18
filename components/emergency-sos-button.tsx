"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"
import Link from "next/link"

export function EmergencySOSButton() {
  const [isPressed, setIsPressed] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        asChild
        className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
      >
        <Link href="/emergency">
          <AlertTriangle className="w-8 h-8" />
        </Link>
      </Button>
    </div>
  )
}
