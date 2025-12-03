
"use client";

import { useState } from "react";
import { Flight, searchFlight } from "@/lib/api";

export default function FlightSearch() {
  const [flightNumber, setFlightNumber] = useState("");
  const [flight, setFlight] = useState<Flight | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!flightNumber.trim()) return;

    setLoading(true);
    setError("");
    setFlight(null);
    setHasSearched(true);

    try {
      const result = await searchFlight(flightNumber);
      if (result) {
        setFlight(result);
      } else {
        setError("Flight not found. Please check the flight number.");
      }
    } catch (err) {
      setError("An error occurred while searching for the flight.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">CP's Flight Tracker</h2>
      <form onSubmit={handleSearch} className="space-y-4">
        <div>
          <label htmlFor="flightNumber" className="block text-sm font-medium text-gray-700 mb-1">
            Flight Number
          </label>
          <input
            type="text"
            id="flightNumber"
            value={flightNumber}
            onChange={(e) => setFlightNumber(e.target.value)}
            placeholder="e.g., AA123"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          {loading ? "Searching..." : "Search Flight"}
        </button>
      </form>

      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-center">
          {error}
        </div>
      )}

      {flight && (
        <div className="mt-6 space-y-4 border-t pt-6">
          <h3 className="text-xl font-semibold text-gray-800 text-center">Flight Details</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="block text-gray-500 text-xs uppercase tracking-wide">Start Location</span>
              <span className="font-semibold text-gray-900">{flight.startLocation}</span>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="block text-gray-500 text-xs uppercase tracking-wide">End Location</span>
              <span className="font-semibold text-gray-900">{flight.endLocation}</span>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="block text-gray-500 text-xs uppercase tracking-wide">Start Time</span>
              <span className="font-semibold text-gray-900">
                {new Date(flight.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              <span className="block text-xs text-gray-400">{new Date(flight.startTime).toLocaleDateString()}</span>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <span className="block text-gray-500 text-xs uppercase tracking-wide">End Time</span>
              <span className="font-semibold text-gray-900">
                {new Date(flight.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              <span className="block text-xs text-gray-400">{new Date(flight.endTime).toLocaleDateString()}</span>
            </div>
            <div className="col-span-2 bg-gray-50 p-3 rounded-lg text-center">
              <span className="block text-gray-500 text-xs uppercase tracking-wide">Time Zone</span>
              <span className="font-semibold text-gray-900">{flight.timeZone}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
