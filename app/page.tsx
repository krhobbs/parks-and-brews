import { ParkCard } from "@/components/ParkCard";
import { getParks } from "@/lib/data/getParks";

export default async function Home() {
  const parks = await getParks();
  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <header className="mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-3">National Parks & Brews</h1>
        <p className="text-lg text-stone-600">Explore America's naturla wonders and discover nearby craft breweries</p>
      </header>

      <main className="flex flex-col gap-6">
        {parks.map((park) => {
          return (
            <div key={park.parkCode}>
              <ParkCard park={park} />
            </div>
          )
        })}
      </main>
    </div>
  );
}
