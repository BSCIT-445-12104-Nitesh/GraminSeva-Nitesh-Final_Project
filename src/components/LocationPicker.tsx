import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Loader2, Navigation } from 'lucide-react';
import { LocationData, searchLocation } from '../services/geocodingService';

interface LocationPickerProps {
  onLocationSelect: (location: LocationData) => void;
}

export function LocationPicker({ onLocationSelect }: LocationPickerProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<LocationData[]>([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [gettingCurrentLocation, setGettingCurrentLocation] = useState(false);
  const searchTimeout = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      setShowResults(false);
      return;
    }

    searchTimeout.current && clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(async () => {
      setLoading(true);
      const searchResults = await searchLocation(query);
      setResults(searchResults);
      setShowResults(true);
      setLoading(false);
    }, 500);

    return () => {
      searchTimeout.current && clearTimeout(searchTimeout.current);
    };
  }, [query]);

  const getCurrentLocation = () => {
    setGettingCurrentLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          // Get location name from coordinates
          const url = `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${latitude}&longitude=${longitude}`;
          try {
            const response = await fetch(url);
            const data = await response.json();
            const locationName = data.results?.[0]?.name || 'Current Location';
            onLocationSelect({
              name: locationName,
              latitude,
              longitude
            });
          } catch (error) {
            console.error('Error getting location name:', error);
            onLocationSelect({
              name: 'Current Location',
              latitude,
              longitude
            });
          }
          setGettingCurrentLocation(false);
        },
        (error) => {
          console.error('Error getting current location:', error);
          setGettingCurrentLocation(false);
        }
      );
    }
  };

  return (
    <div className="relative">
      <div className="flex gap-2 mb-4">
        <div className="relative flex-1">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a city..."
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onFocus={() => setShowResults(true)}
          />
          {loading && (
            <div className="absolute right-3 top-2.5">
              <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
            </div>
          )}
        </div>
        <button
          onClick={getCurrentLocation}
          disabled={gettingCurrentLocation}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {gettingCurrentLocation ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Navigation className="w-5 h-5" />
          )}
        </button>
      </div>

      {showResults && results.length > 0 && (
        <div className="absolute z-10 w-full bg-white border rounded-lg shadow-lg mt-1">
          {results.map((result, index) => (
            <button
              key={index}
              className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2"
              onClick={() => {
                onLocationSelect(result);
                setShowResults(false);
                setQuery('');
              }}
            >
              <MapPin className="w-4 h-4 text-gray-400" />
              <span>{result.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
