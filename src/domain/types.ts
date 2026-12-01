export type FuelType = 'Petrol' | 'Diesel' | 'Hybrid' | 'Plug-in Hybrid' | 'Electric';
export type Category = 'Luxury' | 'Sports' | 'SUV' | 'Sedan' | 'Electric' | 'Hybrid' | 'Performance' | 'Pickup';

export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  category: Category;
  price: number;
  fuel: FuelType;
  transmission: 'Automatic' | 'Manual';
  drive: 'FWD' | 'RWD' | 'AWD' | '4WD';
  seats: number;
  power: number;
  torque: number;
  acceleration: number;
  topSpeed: number;
  range?: number;
  battery?: number;
  engine?: number;
  efficiency: string;
  boot: number;
  featured?: boolean;
  configurable?: boolean;
  color: string;
  description: string;
  features: { comfort: string[]; technology: string[]; safety: string[]; performance: string[] };
}

export interface Configuration {
  id: string;
  vehicleId: string;
  color: string;
  wheel: string;
  interior: string;
  package: string;
  total: number;
  createdAt: string;
}
