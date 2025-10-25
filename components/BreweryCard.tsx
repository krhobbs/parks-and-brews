import { OpenBreweryDBBrewery } from "@/types/brewery-data"
import { ExternalLink } from "lucide-react"
import Link from "next/link"

interface BreweryCardProps {
  brewery: OpenBreweryDBBrewery & { distance: string }
}

export const BreweryCard = ({ brewery }: BreweryCardProps) => {
  return (
    <div className="flex flex-col gap-3 bg-white rounded-lg border border-stone-300 shadow-sm hover:shadow-md transition-shadow duration-300 h-full p-4">
      <div className="grow">
        <h1 className="font-bold text-stone-800 mb-2">
          {brewery.name}
        </h1>
        <address className="not-italic text-sm text-stone-600 mb-1">{brewery.address_1}</address>
        <p className="text-xs text-stone-500 font-medium">{brewery.distance} miles from park</p>
      </div>

      {brewery.website_url &&
        <Link
          className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
          target="_blank"
          href={brewery.website_url}>Visit Website <ExternalLink className="inline" size={14} /></Link>}
    </div>
  )
}