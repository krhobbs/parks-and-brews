import { BackButton } from "@/components/BackButton";
import { BreweryCard } from "@/components/BreweryCard";
import { HikeCard } from "@/components/HikeCard";
import { getNearbyBreweries } from "@/lib/data/getNearbyBreweries";
import { getPark } from "@/lib/data/getPark";
import { getThingsToDo } from "@/lib/data/getThingsToDo";
import { Beer, MountainIcon } from "lucide-react";
import Link from "next/link";

export default async function Park({ params }: PageProps<'/park/[code]'>) {
  const { code } = await params;
  const park = await getPark(code);
  const hiking = await getThingsToDo(code);
  const breweries = await getNearbyBreweries(park.latitude, park.longitude);

  return (
    <main className="relative max-w-4xl mx-auto">
      <BackButton />
      <div className="shadow-2xl rounded-lg overflow-hidden mx-4 my-8">
        <div className="aspect-video w-full overflow-hidden">
          <img
            className="h-full w-full object-cover"
            height='200'
            width='200'
            src={park.images.length > 1 ? park.images[1].url : park.images[0].url} alt={park.images.length > 1 ? park.images[1].altText : park.images[0].altText}
          />
        </div>

        <div className="bg-stone-100 px-6 md:px-10 py-8">
          <section className="mb-10">
            <h1 className="text-stone-800 text-3xl md:text-4xl font-bold mb-4">{park.name} National Park</h1>
            <p className="text-stone-700">{park.description}</p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-stone-800 mb-5 flex gap-3 items-center">
              <MountainIcon size={32} className="text-emerald-600" /> Hiking
            </h2>
            {hiking.length === 0 && <p className="text-stone-700">
              No hiking data available. Visit the{' '}
              <Link className="text-emerald-600 hover:text-emerald-700 transition-colors underline" href={park.url}>park website</Link>
              {' '}for more info on things to do.
            </p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 auto-rows-fr">
              {hiking.map((thing) => {
                return (
                  <HikeCard key={thing.id} hike={thing} />
                )
              })}
            </div>
          </section>

          {breweries.length > 0 && <section className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-stone-800 mb-5 flex gap-3 items-center">
              <Beer size={32} className="text-emerald-600" />Nearby Breweries
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 auto-rows-fr">
              {breweries.map((brewery) => {
                return (<div key={brewery.id}>
                  <BreweryCard brewery={brewery} />
                </div>)
              })}
            </div>
          </section>}
        </div>
      </div>
    </main>
  )
}