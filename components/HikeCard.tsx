import { NPSThingToDo } from "@/types/nps-data"
import { ExternalLink } from "lucide-react"
import Link from "next/link"

interface HikeCardProps {
  hike: NPSThingToDo
}

export const HikeCard = ({ hike }: HikeCardProps) => {
  return (
    <section className="flex gap-3 bg-white rounded-lg border border-stone-300 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden min-h-20">
      {hike.images[0].url &&
        <div className="aspect-square w-20 flex-none overflow-hidden">
          <img className="h-full w-full object-cover hover:scale-105 transition-transform duration-300" height='200' width='200' src={hike.images[0].url} alt={hike.images[0].altText} />
        </div>}

      <div className="py-3 pr-3 flex flex-col justify-center">
        <h3 className="font-semibold text-stone-800 text-sm mb-1">
          {hike.title}
        </h3>
        {hike.url &&
          <div className="inline-flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700 font-medium transition-colors">
            <Link href={hike.url} target="_blank">More Info <ExternalLink className="inline -translate-y-px" size={11} /></Link>
          </div>}
      </div>
    </section>
  )
}