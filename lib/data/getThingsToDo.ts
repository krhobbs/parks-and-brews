import { NPSThingToDo } from "@/types/nps-data";

export const getThingsToDo = async (parkCode: string) => {
  const response = await fetch(
    `https://developer.nps.gov/api/v1/thingstodo?parkCode=${parkCode}&q=hiking&sort=-relevanceScore&api_key=${process.env.NPS_API_KEY}`
  );

  const data: NPSThingToDo[] = (await response.json()).data;

  const hikingThings = data.filter((thing) => {
    return thing.tags.includes("hiking");
  });

  return hikingThings;
};
