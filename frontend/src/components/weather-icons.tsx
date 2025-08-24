"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
interface WeatherIconProps {
  icon: string;
}

export function WeatherIcon({ icon }: WeatherIconProps) {
  return (
    <div className="relative w-full h-full">
      <img
        src={icon ? `https:${icon}` : "/default-weather-icon.png"}
        alt="Weather icon"
        style={{ objectFit: "contain" }}
        className="w-full h-full"
      />
    </div>
  );
}
