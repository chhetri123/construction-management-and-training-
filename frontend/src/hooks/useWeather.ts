import { useQuery } from "@tanstack/react-query";
import { config } from "@/config/env";
import { WeatherData } from "@/types/weather";

const fetchWeather = async (): Promise<WeatherData> => {
  const response = await fetch(
    `${config.weatherApi.baseUrl}/forecast.json?key=${config.weatherApi.key}&q=${config.weatherApi.defaultLocation}&days=7&aqi=no&alerts=no`,
    {
      next: { revalidate: config.weatherApi.revalidateTime },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }

  return response.json();
};

export const useWeather = () => {
  return useQuery({
    queryKey: ["weather"],
    queryFn: fetchWeather,
    staleTime: config.weatherApi.revalidateTime * 1000, // Convert seconds to milliseconds
    gcTime: config.weatherApi.revalidateTime * 1000,
  });
};
