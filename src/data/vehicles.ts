import type { Vehicle } from '../domain/types';

const common = {
  transmission: 'Automatic' as const,
  features: {
    comfort: ['Dual-zone climate control', 'Power-adjustable seats', 'Premium upholstery'],
    technology: ['Digital cockpit', 'Wireless smartphone integration', 'Navigation'],
    safety: ['Adaptive cruise control', 'Lane support', 'Automatic emergency braking'],
    performance: ['Selectable drive modes', 'Performance braking system'],
  },
};

export const vehicles: Vehicle[] = [
  { id:'bmw-m4', slug:'bmw-m4-competition', brand:'BMW', model:'M4 Competition', year:2025, category:'Performance', price:72000000, fuel:'Petrol', drive:'RWD', seats:4, power:503, torque:650, acceleration:3.9, topSpeed:250, engine:3.0, efficiency:'10.1 L/100 km', boot:440, featured:true, configurable:true, color:'#d2ad52', description:'A focused grand tourer blending dramatic performance with everyday refinement.', ...common },
  { id:'bmw-x5', slug:'bmw-x5', brand:'BMW', model:'X5', year:2025, category:'SUV', price:68500000, fuel:'Plug-in Hybrid', drive:'AWD', seats:5, power:483, torque:700, acceleration:4.8, topSpeed:250, engine:3.0, range:64, efficiency:'1.1 L/100 km combined', boot:500, featured:true, color:'#304a63', description:'Executive SUV comfort with assured all-wheel-drive capability.', ...common },
  { id:'bmw-i4', slug:'bmw-i4', brand:'BMW', model:'i4', year:2025, category:'Electric', price:59500000, fuel:'Electric', drive:'RWD', seats:5, power:335, torque:430, acceleration:5.6, topSpeed:190, range:483, battery:83.9, efficiency:'18.5 kWh/100 km', boot:470, configurable:true, color:'#466d82', description:'Electric performance in an elegant four-door gran coupé form.', ...common },
  { id:'mb-c', slug:'mercedes-benz-c-class', brand:'Mercedes-Benz', model:'C-Class', year:2025, category:'Sedan', price:51000000, fuel:'Hybrid', drive:'RWD', seats:5, power:255, torque:400, acceleration:6.0, topSpeed:250, engine:2.0, efficiency:'6.5 L/100 km', boot:455, featured:true, color:'#b9b9b7', description:'A poised luxury sedan with intelligent comfort and understated presence.', ...common },
  { id:'mb-g', slug:'mercedes-benz-g-class', brand:'Mercedes-Benz', model:'G-Class', year:2025, category:'Luxury', price:148000000, fuel:'Petrol', drive:'4WD', seats:5, power:577, torque:850, acceleration:4.4, topSpeed:220, engine:4.0, efficiency:'14.7 L/100 km', boot:640, color:'#26352e', description:'Iconic architecture, genuine off-road capability and handcrafted luxury.', ...common },
  { id:'mb-eqs', slug:'mercedes-benz-eqs', brand:'Mercedes-Benz', model:'EQS', year:2025, category:'Electric', price:99000000, fuel:'Electric', drive:'AWD', seats:5, power:516, torque:855, acceleration:4.3, topSpeed:210, range:547, battery:118, efficiency:'20.0 kWh/100 km', boot:610, color:'#394a59', description:'A serene electric flagship shaped around comfort and aerodynamic calm.', ...common },
  { id:'audi-rs7', slug:'audi-rs7', brand:'Audi', model:'RS7', year:2025, category:'Performance', price:103000000, fuel:'Petrol', drive:'AWD', seats:5, power:621, torque:850, acceleration:3.4, topSpeed:305, engine:4.0, efficiency:'12.6 L/100 km', boot:535, featured:true, configurable:true, color:'#55605d', description:'Supercar pace meets the utility and elegance of a five-door fastback.', ...common },
  { id:'audi-q7', slug:'audi-q7', brand:'Audi', model:'Q7', year:2025, category:'SUV', price:75500000, fuel:'Diesel', drive:'AWD', seats:7, power:286, torque:600, acceleration:6.1, topSpeed:241, engine:3.0, efficiency:'8.0 L/100 km', boot:780, color:'#6e7070', description:'Three-row versatility paired with calm, confident quattro dynamics.', ...common },
  { id:'audi-etron', slug:'audi-e-tron-gt', brand:'Audi', model:'e-tron GT', year:2025, category:'Electric', price:112000000, fuel:'Electric', drive:'AWD', seats:5, power:670, torque:850, acceleration:3.4, topSpeed:245, range:488, battery:105, efficiency:'19.8 kWh/100 km', boot:405, color:'#835b4c', description:'A low-slung electric grand tourer with precise, effortless performance.', ...common },
  { id:'porsche-911', slug:'porsche-911-carrera', brand:'Porsche', model:'911 Carrera', year:2025, category:'Sports', price:125000000, fuel:'Petrol', drive:'RWD', seats:4, power:388, torque:450, acceleration:4.1, topSpeed:294, engine:3.0, efficiency:'10.1 L/100 km', boot:135, featured:true, color:'#a84637', description:'The definitive rear-engine sports car, evolved with measured precision.', ...common },
  { id:'porsche-taycan', slug:'porsche-taycan', brand:'Porsche', model:'Taycan', year:2025, category:'Electric', price:118000000, fuel:'Electric', drive:'AWD', seats:4, power:536, torque:650, acceleration:3.7, topSpeed:250, range:503, battery:105, efficiency:'18.7 kWh/100 km', boot:407, color:'#71434b', description:'An electric sports saloon engineered for repeatable, responsive performance.', ...common },
  { id:'tesla-3', slug:'tesla-model-3', brand:'Tesla', model:'Model 3', year:2025, category:'Electric', price:38500000, fuel:'Electric', drive:'RWD', seats:5, power:283, torque:420, acceleration:6.1, topSpeed:201, range:513, battery:60, efficiency:'13.2 kWh/100 km', boot:594, featured:true, color:'#952f35', description:'Minimal, efficient electric mobility with long-range practicality.', ...common },
  { id:'tesla-y', slug:'tesla-model-y', brand:'Tesla', model:'Model Y', year:2025, category:'Electric', price:46000000, fuel:'Electric', drive:'AWD', seats:5, power:384, torque:493, acceleration:5.0, topSpeed:217, range:533, battery:79, efficiency:'15.7 kWh/100 km', boot:854, color:'#454f57', description:'A spacious electric crossover designed around useful everyday range.', ...common },
  { id:'toyota-lc', slug:'toyota-land-cruiser', brand:'Toyota', model:'Land Cruiser', year:2025, category:'SUV', price:82000000, fuel:'Diesel', drive:'4WD', seats:7, power:304, torque:700, acceleration:8.0, topSpeed:210, engine:3.3, efficiency:'9.5 L/100 km', boot:620, color:'#b8b19d', description:'Proven long-distance durability with modern safety and passenger comfort.', ...common },
  { id:'rr-sport', slug:'range-rover-sport', brand:'Land Rover', model:'Range Rover Sport', year:2025, category:'Luxury', price:130000000, fuel:'Plug-in Hybrid', drive:'AWD', seats:5, power:542, torque:800, acceleration:4.9, topSpeed:242, engine:3.0, range:80, efficiency:'0.9 L/100 km combined', boot:647, color:'#4b5447', description:'Modernist luxury, commanding proportions and all-terrain composure.', ...common },
  { id:'lexus-rx', slug:'lexus-rx', brand:'Lexus', model:'RX', year:2025, category:'Hybrid', price:59000000, fuel:'Hybrid', drive:'AWD', seats:5, power:366, torque:550, acceleration:6.2, topSpeed:210, engine:2.4, efficiency:'7.1 L/100 km', boot:612, color:'#323c4f', description:'Quiet craftsmanship and smooth hybrid power in a refined crossover.', ...common },
];

export const brands = [...new Set(vehicles.map((vehicle) => vehicle.brand))];
export const bySlug = (slug?: string) => vehicles.find((vehicle) => vehicle.slug === slug);

export function relatedVehicles(vehicle: Vehicle) {
  return vehicles
    .filter((candidate) => candidate.id !== vehicle.id)
    .map((candidate) => ({ candidate, score: Number(candidate.category === vehicle.category) * 3 + Number(candidate.fuel === vehicle.fuel) * 2 + Number(candidate.brand === vehicle.brand) + (1 - Math.min(Math.abs(candidate.price - vehicle.price) / vehicle.price, 1)) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ candidate }) => candidate);
}
