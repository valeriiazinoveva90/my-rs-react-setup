import type { Units } from '../types';

interface WeatherCardProps {
  name: string;
  temperature: number;
  units: Units;
  code: number;
}

export function WeatherCard({ name, temperature, units, code }: WeatherCardProps) {
  return (
    <article>
      <h2>{name}</h2>
      <p>
        {temperature} {units === 'metric' ? '°C' : '°F'}
      </p>
      <p>Weather code: {code}</p>
    </article>
  );
}
