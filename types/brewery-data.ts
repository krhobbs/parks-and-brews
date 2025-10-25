export interface OpenBreweryDBBrewery {
  id: string;
  name: string;
  brewery_type: string;
  street: string;
  address_1: string;
  address_2: string | null;
  address_3: string | null;
  city: string;
  state: string;
  state_province: string;
  postal_code: string;
  country: string;
  phone: string;
  website_url: string;
  latitude: number;
  longitude: number;
}
