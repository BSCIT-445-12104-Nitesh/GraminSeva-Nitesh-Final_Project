export interface LocationData {
  name: string;
  latitude: number;
  longitude: number;
}

export async function searchLocation(query: string): Promise<LocationData[]> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (!data.results) {
      return [];
    }

    return data.results.map((result: any) => ({
      name: result.name + (result.admin1 ? `, ${result.admin1}` : '') + (result.country ? `, ${result.country}` : ''),
      latitude: result.latitude,
      longitude: result.longitude
    }));
  } catch (error) {
    console.error('Error searching location:', error);
    return [];
  }
}
