import type { Vehicle } from "../domain/types";
import { photosFor } from "../data/vehiclePhotos";

export function VehiclePhoto({
  vehicle,
  priority = false,
  photoIndex = 0,
}: {
  vehicle: Vehicle;
  priority?: boolean;
  photoIndex?: number;
}) {
  const photo = photosFor(vehicle)[photoIndex] ?? photosFor(vehicle)[0];
  return (
    <div className="vehicle-art">
      <img
        src={`${import.meta.env.BASE_URL}images/vehicles/${photo.file}`}
        alt={`${vehicle.brand} ${vehicle.model}, ${photo.view.toLowerCase()}`}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </div>
  );
}
