import React, { useState, useEffect } from 'react';
import { MapPin, Loader2 } from 'lucide-react';
import { searchLocation } from '../services/geocodingService';
import type { LocationData } from '../services/geocodingService';

interface VillagePickerProps {
  onSelect: (location: LocationData) => void;
  defaultValue?: string;
  defaultCoordinates?: { latitude: number; longitude: number };
}

export function VillagePicker({ onSelect, defaultValue, defaultCoordinates }: VillagePickerProps) {
  const [query, setQuery] = useState(defaultValue || '');
  const [results, setResults] = useState<LocationData[]>([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (!query || query.length < 2) {
      setResults([]);
      return;
    }

    const fetchLocations = async () => {
      setLoading(true);
      try {
        const locations = await searchLocation(query);
        // Filter to show only Indian locations
        const indianLocations = locations.filter(loc => 
          loc.name.toLowerCase().includes('india') || 
          loc.name.split(',').some(part => part.trim().toLowerCase() === 'india')
        );
        setResults(indianLocations);
      } catch (error) {
        console.error('Error fetching locations:', error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchLocations, 500);
    return () => clearTimeout(timeoutId);
  }, [query]);

  return (
    <div className="relative">
      <div className="flex items-center border rounded-lg overflow-hidden">
        <MapPin className="w-5 h-5 text-gray-400 ml-3" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowResults(true);
          }}
          placeholder="Search for village or city..."
          className="w-full px-3 py-2 focus:outline-none"
        />
        {loading && <Loader2 className="w-5 h-5 text-gray-400 animate-spin mr-3" />}
      </div>

      {showResults && results.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {results.map((result, index) => (
            <button
              key={index}
              className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center"
              onClick={() => {
                onSelect(result);
                setQuery(result.name);
                setShowResults(false);
              }}
            >
              <MapPin className="w-4 h-4 text-gray-400 mr-2" />
              <div>
                <div className="font-medium">{result.name.split(',')[0]}</div>
                <div className="text-sm text-gray-500">
                  {result.name.split(',').slice(1).join(',')}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
