import { NPSParksResponse } from "@/types/nps-data";

export const getPark = async (parkCode: string) => {
  const response = await fetch(
    `https://developer.nps.gov/api/v1/parks?parkCode=${parkCode}&limit=1&sort=&api_key=${process.env.NPS_API_KEY}`
  );
  const data: NPSParksResponse = await response.json();

  return data.data[0];
};
