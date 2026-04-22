import React, { useState, useEffect } from 'react';
import { Cloud, Droplets, Sun, Wind, ThermometerSun, Sprout } from 'lucide-react';
import { WeatherCard } from '../components/WeatherCard';
import { LocationPicker } from '../components/LocationPicker';
import { getUserProfile } from '../services/profileService';
import type { LocationData } from '../services/geocodingService';

const cropRecommendations = [
  {
    name: 'Wheat',
    season: 'Rabi',
    waterRequirement: 'Moderate',
    soilType: 'Loamy',
    duration: '120-150 days'
  },
  {
    name: 'Rice',
    season: 'Kharif',
    waterRequirement: 'High',
    soilType: 'Clay',
    duration: '90-120 days'
  },
  {
    name: 'Pulses',
    season: 'Both',
    waterRequirement: 'Low',
    soilType: 'Sandy loam',
    duration: '80-90 days'
  }
];

const marketPrices = [
  { crop: 'Wheat', price: '₹2,015/quintal', trend: 'up' },
  { crop: 'Rice', price: '₹1,968/quintal', trend: 'down' },
  { crop: 'Maize', price: '₹1,850/quintal', trend: 'up' },
  { crop: 'Soybean', price: '₹3,950/quintal', trend: 'stable' }
];

export function Agriculture() {
  const [selectedLocation, setSelectedLocation] = useState<LocationData>({
    name: 'New Delhi, India',
    latitude: 28.6139,
    longitude: 77.2090
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfileLocation() {
      try {
        const profile = await getUserProfile();
        if (profile?.latitude && profile?.longitude && profile?.village) {
          setSelectedLocation({
            name: profile.village,
            latitude: profile.latitude,
            longitude: profile.longitude
          });
        }
      } catch (error) {
        console.error('Error loading profile location:', error);
      } finally {
        setLoading(false);
      }
    }

    loadProfileLocation();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Agriculture Dashboard</h1>
        <p className="mt-1 text-gray-500">Weather updates, crop recommendations, and market prices</p>
      </div>

      {/* Weather Section */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Weather Information</h2>
          <p className="mt-1 text-sm text-gray-500">Current weather for {selectedLocation.name}</p>
        </div>
        <div className="p-6">
          <LocationPicker onLocationSelect={setSelectedLocation} />
          <div className="mt-4">
            <WeatherCard latitude={selectedLocation.latitude} longitude={selectedLocation.longitude} />
          </div>
        </div>
      </div>

      {/* Crop Recommendations */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Crop Recommendations</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cropRecommendations.map((crop) => (
              <div key={crop.name} className="p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Sprout className="w-5 h-5 text-green-600" />
                  <h3 className="font-medium text-gray-900">{crop.name}</h3>
                </div>
                <div className="mt-4 space-y-2">
                  <p className="text-sm text-gray-600">Season: {crop.season}</p>
                  <p className="text-sm text-gray-600">Water: {crop.waterRequirement}</p>
                  <p className="text-sm text-gray-600">Soil: {crop.soilType}</p>
                  <p className="text-sm text-gray-600">Duration: {crop.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market Prices */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Market Prices</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {marketPrices.map((item) => (
              <div key={item.crop} className="p-4 border rounded-lg">
                <h3 className="font-medium text-gray-900">{item.crop}</h3>
                <p className="mt-2 text-lg font-semibold text-gray-900">{item.price}</p>
                <p className={`text-sm ${
                  item.trend === 'up' ? 'text-green-600' : 
                  item.trend === 'down' ? 'text-red-600' : 
                  'text-gray-600'
                }`}>
                  Trend: {item.trend}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}