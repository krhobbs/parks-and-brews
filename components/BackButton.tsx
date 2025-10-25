'use client'

import { ChevronLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export const BackButton = () => {
  const router = useRouter();

  return (
    <button
      aria-label="return to previous page"
      type="button"
      onClick={() => router.back()}
      className="flex items-center justify-center absolute top-4 left-8 z-10 rounded-full bg-white/95 backdrop-blur-sm w-11 h-11 shadow-lg hover:shadow-xl hover:bg-white transition-all duration-300 cursor-pointer border border-stone-300"
    >
      <ChevronLeft className="-translate-x-px" />
    </button>
  )
}