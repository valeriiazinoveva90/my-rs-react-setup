export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  // tempC: temperature in this item's units
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}
