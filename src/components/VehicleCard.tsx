import { ArrowUpRight, GitCompareArrows, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import type { Vehicle } from '../domain/types';
import { useAppStore } from '../store/useAppStore';
import { compactLkr } from '../utils/format';
import { VehiclePhoto } from './VehiclePhoto';

export function VehicleCard({ vehicle, list = false }: { vehicle: Vehicle; list?: boolean }) {
  const { favourites, compare, toggleFavourite, toggleCompare } = useAppStore();
  const fav = favourites.includes(vehicle.id); const compared = compare.includes(vehicle.id);
  return <article className={`vehicle-card ${list ? 'vehicle-card--list' : ''}`}>
    <div className="vehicle-card__media"><VehiclePhoto vehicle={vehicle}/><div className="badges">{vehicle.featured && <span>Featured</span>}{vehicle.configurable && <span>3D</span>}{vehicle.fuel === 'Electric' && <span>EV</span>}</div></div>
    <div className="vehicle-card__content">
      <div className="eyebrow">{vehicle.brand} · {vehicle.year}</div><h3>{vehicle.model}</h3>
      <div className="spec-row"><span>{vehicle.fuel}</span><span>{vehicle.power} hp</span><span>{vehicle.seats} seats</span></div>
      <div className="price-row"><div><small>Demonstration price</small><strong>{compactLkr(vehicle.price)}</strong></div><div className="card-actions">
        <button className={`icon-btn ${fav ? 'active' : ''}`} aria-label={`${fav ? 'Remove from' : 'Add to'} favourites`} onClick={() => { toggleFavourite(vehicle.id); toast.success(fav ? 'Removed from favourites' : 'Saved to favourites'); }}><Heart size={18} fill={fav ? 'currentColor' : 'none'}/></button>
        <button className={`icon-btn ${compared ? 'active' : ''}`} aria-label={`${compared ? 'Remove from' : 'Add to'} comparison`} onClick={() => { const ok = toggleCompare(vehicle.id); if (ok) toast.success(compared ? 'Removed from comparison' : 'Added to comparison'); else toast.error('Compare up to four vehicles'); }}><GitCompareArrows size={18}/></button>
      </div></div>
      <Link className="text-link" to={`/vehicles/${vehicle.slug}`}>View details <ArrowUpRight size={17}/></Link>
    </div>
  </article>;
}
