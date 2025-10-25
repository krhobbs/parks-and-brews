import { OpenBreweryDBBrewery } from "@/types/brewery-data";
import { calculateDistance } from "../calculateDistance";

export const getNearbyBreweries = async (
  lat: string,
  long: string
): Promise<(OpenBreweryDBBrewery & { distance: string })[]> => {
  const response = await fetch(
    `https://api.openbrewerydb.org/v1/breweries?by_dist=${lat},${long}&per_page=20`
  );
  const data: OpenBreweryDBBrewery[] = await response.json();

  return data.reduce<(OpenBreweryDBBrewery & { distance: string })[]>(
    (acc, brewery) => {
      const distance = calculateDistance(
        parseFloat(lat),
        parseFloat(long),
        brewery.latitude,
        brewery.longitude
      );

      if (distance <= 40 && brewery.brewery_type !== "closed") {
        acc.push({ ...brewery, distance: distance.toFixed(2) });
      }
      return acc;
    },
    []
  );
};
