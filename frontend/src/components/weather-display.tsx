"use client";

import { WeatherIcon } from "@/components/weather-icons";
import { WeatherData } from "@/types/weather";

interface WeatherDisplayProps {
  weatherData: WeatherData;
}

export function WeatherDisplay({ weatherData }: WeatherDisplayProps) {
  const { location, current, forecast } = weatherData;
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const today = new Date().getDay();
  const dayNames = ["Today"];
  for (let i = 1; i < 7; i++) {
    const dayIndex = (today + i) % 7;
    dayNames.push(days[dayIndex]);
  }

  return (
    <div className="flex flex-col">
      <div className="flex items-center mb-4">
        <div className="text-3xl font-light mr-4">
          {Math.round(current.temp_c)}°
        </div>
        <div className="w-10 h-10">
          <WeatherIcon icon={current.condition.icon} />
        </div>
        <div className="ml-4">
          <h1 className="text-xl font-light">{location.name}</h1>
          <p className="text-xl text-gray-400">{current.condition.text}</p>
        </div>
      </div>

      {/* Weekly forecast */}
      <div className="grid grid-cols-7 gap-2 text-center">
        {dayNames.map((day, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="mb-2">{day}</div>
            <div className="w-10 h-10 my-2">
              <WeatherIcon
                icon={forecast.forecastday[index]?.day.condition.icon || ""}
              />
            </div>
            <div className="text-md font-normal">
              {Math.round(forecast.forecastday[index]?.day.avgtemp_c || 0)}°
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
