"use server";

import { getFlightStatus } from "./aviation-stack";

export interface Flight {
  flightNumber: string;
  startTime: string;
  endTime: string;
  startLocation: string;
  endLocation: string;
  timeZone: string;
}

export const searchFlight = async (flightNumber: string): Promise<Flight | null> => {
  const flightData = await getFlightStatus(flightNumber);

  if (!flightData) {
    return null;
  }

  return {
    flightNumber: flightData.flight.iata,
    startTime: flightData.departure.scheduled,
    endTime: flightData.arrival.scheduled,
    startLocation: flightData.departure.airport,
    endLocation: flightData.arrival.airport,
    timeZone: flightData.departure.timezone,
  };
};
