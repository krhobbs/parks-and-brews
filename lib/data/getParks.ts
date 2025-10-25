import { NPSPark, NPSParksResponse } from "@/types/nps-data";
import { getNearbyBreweries } from "./getNearbyBreweries";

export const getParks = async (): Promise<
  (NPSPark & { nearbyBreweries: number })[]
> => {
  const response = await fetch(
    `https://developer.nps.gov/api/v1/parks?limit=474&api_key=${process.env.NPS_API_KEY}`
  );
  const data: NPSParksResponse = await response.json();
  const nationalParks = data.data.filter((park) => {
    return park.designation === "National Park";
  });

  return await Promise.all(
    nationalParks.map(async (park) => {
      const nearbyBreweries = (
        await getNearbyBreweries(park.latitude, park.longitude)
      ).length;
      return {
        ...park,
        nearbyBreweries: nearbyBreweries,
      };
    })
  );
};
