import { NPSPark } from "@/types/nps-data"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

interface ParkCardProps {
  park: NPSPark & { nearbyBreweries: number }
}

export const ParkCard = ({ park }: ParkCardProps) => {
  return (
    <section className="group flex flex-col sm:flex-row md:gap-4 justify-between bg-white rounded-lg border border-stone-300 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="flex gap-4">
        <div className="w-32 h-32 flex-none overflow-hidden">
          <img className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" height='200' width='200' src={park.images[0].url} alt={park.images[0].altText} />
        </div>

        <div className="py-4 pr-4">
          <h2 className="text-lg font-bold text-stone-800 mb-1">
            {park.name}
          </h2>
          <address className="not-italic text-sm text-stone-600 mb-2">
            {park.addresses[0].city}, {park.addresses[0].stateCode}
          </address>
          <p className="text-sm font-medium text-emerald-700">
            {park.nearbyBreweries > 0 ? park.nearbyBreweries : 'No'} breweries nearby!
          </p>
        </div>
      </div>

      <Link href={`/park/${park.parkCode}`} className="shrink-0">
        <div className="w-full sm:w-16 h-12 sm:h-32 flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white transition-colors duration-300 group-hover:bg-emerald-700">
          <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </Link>

    </section>
  )
}