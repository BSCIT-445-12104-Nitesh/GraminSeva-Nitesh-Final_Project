import { supabase } from '../lib/supabase';
import { searchLocation, LocationData } from './geocodingService';
import { getWeatherData, WeatherData } from './weatherService';

export interface UserLocation {
  id: string;
  user_id: string;
  village: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  last_updated: string;
}

export interface LocationWeatherData extends WeatherData {
  location: string;
  last_updated: string;
}

export async function saveUserLocation(userId: string, village: string, city: string, state: string): Promise<UserLocation | null> {
  try {
    // Search for coordinates using the city name
    const locations = await searchLocation(`${village}, ${city}, ${state}, India`);
    
    if (locations.length === 0) {
      throw new Error('Location not found');
    }

    const location = locations[0];
    const { data, error } = await supabase
      .from('user_locations')
      .upsert({
        user_id: userId,
        village,
        city,
        state,
        latitude: location.latitude,
        longitude: location.longitude,
        last_updated: new Date().toISOString()
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error saving user location:', error);
    return null;
  }
}

export async function getUserLocationWeather(userId: string): Promise<LocationWeatherData | null> {
  try {
    const { data: location, error } = await supabase
      .from('user_locations')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error || !location) return null;

    const weatherData = await getWeatherData(location.latitude, location.longitude);

    return {
      ...weatherData,
      location: `${location.village}, ${location.city}`,
      last_updated: location.last_updated
    };
  } catch (error) {
    console.error('Error getting user location weather:', error);
    return null;
  }
}