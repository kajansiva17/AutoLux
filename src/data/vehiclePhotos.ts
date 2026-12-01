import type { Vehicle } from '../domain/types';
import manifest from './vehicle-photos.json';

interface Photo {
  file: string;
  title: string;
  artist: string;
  license: string;
  licenseUrl: string;
  source: string;
  view: string;
}

const vehiclePhotos: Record<string, Photo[]> = manifest;

export const photosFor = (vehicle: Vehicle) => vehiclePhotos[vehicle.id];
