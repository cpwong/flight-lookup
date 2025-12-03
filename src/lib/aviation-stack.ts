export interface AviationStackResponse {
  pagination: Pagination;
  data: FlightData[];
}

export interface Pagination {
  limit: number;
  offset: number;
  count: number;
  total: number;
}

export interface FlightData {
  flight_date: string;
  flight_status: string;
  departure: Departure;
  arrival: Arrival;
  airline: Airline;
  flight: Flight;
  aircraft: Aircraft | null;
  live: Live | null;
}

export interface Departure {
  airport: string;
  timezone: string;
  iata: string;
  icao: string;
  terminal: string | null;
  gate: string | null;
  delay: number | null;
  scheduled: string;
  estimated: string;
  actual: string | null;
  estimated_runway: string | null;
  actual_runway: string | null;
}

export interface Arrival {
  airport: string;
  timezone: string;
  iata: string;
  icao: string;
  terminal: string | null;
  gate: string | null;
  baggage: string | null;
  scheduled: string;
  delay: number | null;
  estimated: string | null;
  actual: string | null;
  estimated_runway: string | null;
  actual_runway: string | null;
}

export interface Airline {
  name: string;
  iata: string;
  icao: string;
}

export interface Flight {
  number: string;
  iata: string;
  icao: string;
  codeshared: Codeshared | null;
}

export interface Codeshared {
  airline_name: string;
  airline_iata: string;
  airline_icao: string;
  flight_number: string;
  flight_iata: string;
  flight_icao: string;
}

export interface Aircraft {
  registration: string;
  iata: string;
  icao: string;
  icao24: string;
}

export interface Live {
  updated: string;
  latitude: number;
  longitude: number;
  altitude: number;
  direction: number;
  speed_horizontal: number;
  speed_vertical: number;
  is_ground: boolean;
}

const API_KEY = process.env.AVIATION_STACK_API_KEY;
const BASE_URL = 'http://api.aviationstack.com/v1';

if (!API_KEY) {
  console.warn('AVIATION_STACK_API_KEY is not set in environment variables.');
}

/**
 * Fetches flight status information from the Aviation Stack API.
 *
 * @param flightNumber - The IATA flight number (e.g., "KL4053").
 * @returns A Promise that resolves to the FlightData object if found, or null if not found or an error occurs.
 */
export async function getFlightStatus(flightNumber: string): Promise<FlightData | null> {
  try {
    // Fetch flight data from the API
    const response = await fetch(
      `${BASE_URL}/flights?access_key=${API_KEY}&flight_iata=${flightNumber}&limit=1`
    );

    if (!response.ok) {
      console.error('Failed to fetch flight data:', response.statusText);
      return null;
    }

    // Parse the JSON response
    const data: AviationStackResponse = await response.json();

    // Return the first matching flight if available
    if (data.data && data.data.length > 0) {
      return data.data[0];
    }

    return null;
  } catch (error) {
    console.error('Error fetching flight data:', error);
    return null;
  }
}
