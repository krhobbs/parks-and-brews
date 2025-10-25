export interface NPSParksResponse {
  total: string;
  limit: string;
  start: string;
  data: NPSPark[];
}

export interface NPSPark {
  id: string;
  url: string;
  fullName: string;
  parkCode: string;
  description: string;
  latitude: string;
  longitude: string;
  latLong: string;
  activities: unknown[];
  topics: NPSTopic[];
  states: string;
  contacts: NPSContacts;
  entranceFees: unknown;
  entrancePasses: unknown;
  fees: unknown;
  directionsInfo: string;
  directionsUrl: string;
  operatingHours: NPSOperatingHour[];
  addresses: NPSAddress[];
  images: NPSImage[];
  weatherInfo: string;
  name: string;
  designation: string;
  multimedia: unknown[];
  relevanceScore: number;
}

export interface NPSActivity {
  id: string;
  name: string;
}

export interface NPSTopic {
  id: string;
  name: string;
}

export interface NPSContacts {
  phoneNumbers: NPSPhoneNumber[];
  emailAddresses: NPSEmailAddress[];
}

export interface NPSPhoneNumber {
  phoneNumber: string;
  description: string;
  extension: string;
  type: string;
}

export interface NPSEmailAddress {
  description: string;
  emailAddress: string;
}

export interface NPSOperatingHour {
  exceptions: NPSOperatingException[];
  description: string;
  standardHours: Record<
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday",
    string
  >;
  name: string;
}

export interface NPSOperatingException {
  exceptionHours: Record<string, string>;
  startDate: string;
  name: string;
  endDate: string;
}

export interface NPSAddress {
  postalCode: string;
  city: string;
  stateCode: string;
  countryCode: string;
  provinceTerritoryCode: string;
  line1: string;
  type: string;
  line2: string;
  line3: string;
}

export interface NPSImage {
  credit: string;
  title: string;
  altText: string;
  caption: string;
  url: string;
}

export interface NPSThingToDo {
  id: string;
  url: string;
  title: string;
  shortDescription: string;
  images: NPSImage[];
  tags: string[];
}
