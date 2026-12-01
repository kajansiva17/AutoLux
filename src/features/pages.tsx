import {
  ArrowRight,
  BatteryCharging,
  Calculator,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  Fuel,
  GitCompareArrows,
  Grid2X2,
  Heart,
  Info,
  List,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { VehiclePhoto } from "../components/VehiclePhoto";
import { photosFor } from "../data/vehiclePhotos";
import { VehicleCard } from "../components/VehicleCard";
import { brands, bySlug, relatedVehicles, vehicles } from "../data/vehicles";
import type { Vehicle } from "../domain/types";
import { calculateFinance, ownershipAnnual } from "../services/finance";
import { useAppStore } from "../store/useAppStore";
import { compactLkr, downloadText, lkr } from "../utils/format";

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-orb" />
        <div className="hero-content">
          <div className="eyebrow gold">PREMIUM AUTOMOTIVE SHOWROOM</div>
          <h1>
            Beyond
            <br />
            <em>ordinary.</em>
          </h1>
          <p>
            Discover exceptional vehicles designed for performance, comfort, and
            innovation.
          </p>
          <div className="hero-actions">
            <Link className="btn" to="/vehicles">
              Explore collection <ArrowRight />
            </Link>
            <Link className="btn btn--glass" to="/configure/bmw-m4-competition">
              Configure your vehicle
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <b>16</b>
              <span>Curated vehicles</span>
            </div>
            <div>
              <b>8</b>
              <span>World-class brands</span>
            </div>
            <div>
              <b>3D</b>
              <span>Interactive studio</span>
            </div>
          </div>
        </div>
        <div className="hero-car">
          <VehiclePhoto vehicle={vehicles[0]} priority />
          <div className="hero-model">
            <span>Featured</span>
            <b>BMW M4 Competition</b>
            <small>From {compactLkr(vehicles[0].price)}</small>
          </div>
        </div>
        <div className="scroll-cue">SCROLL TO DISCOVER</div>
      </section>
      <section className="section">
        <SectionHead
          eyebrow="THE COLLECTION"
          title="Engineered to move you"
          copy="A considered selection of performance, luxury, and electric vehicles."
          link="/vehicles"
        />
        <div className="vehicle-grid">
          {vehicles
            .filter((v) => v.featured)
            .slice(0, 3)
            .map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
        </div>
      </section>
      <section className="section categories">
        <SectionHead eyebrow="FIND YOUR DRIVE" title="Made for every journey" />
        <div className="category-grid">
          {[
            ["Performance", "Uncompromised power"],
            ["SUV", "Capability without compromise"],
            ["Electric", "The future, in motion"],
            ["Luxury", "Refinement in every detail"],
            ["Sports", "Pure driving emotion"],
            ["Hybrid", "Efficiency, intelligently delivered"],
          ].map(([name, copy], i) => (
            <Link
              to={`/vehicles?category=${name}`}
              key={name}
              className={`category-card c${i}`}
            >
              <span>0{i + 1}</span>
              <h3>{name}</h3>
              <p>{copy}</p>
              <ArrowRight />
            </Link>
          ))}
        </div>
      </section>
      <section className="experience">
        <div className="experience-visual">
          <VehiclePhoto vehicle={vehicles[6]} />
          <div className="color-dots">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="experience-copy">
          <div className="eyebrow gold">AUTOLUX STUDIO</div>
          <h2>Make it unmistakably yours.</h2>
          <p>
            Rotate, explore, and personalise a representative vehicle in our
            real-time 3D studio. Every paint and wheel selection updates the
            geometry instantly.
          </p>
          <ul>
            <li>
              <Check />
              360° interactive viewing
            </li>
            <li>
              <Check />
              Live exterior finishes
            </li>
            <li>
              <Check />
              Configurable wheels and interiors
            </li>
            <li>
              <Check />
              Instant demonstration pricing
            </li>
          </ul>
          <Link className="btn" to="/configure/audi-rs7">
            Enter the studio <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="section electric-band">
        <div>
          <div className="eyebrow">ELECTRIC, ELEVATED</div>
          <h2>
            Silence has never felt
            <br />
            this powerful.
          </h2>
          <p>
            Explore a new generation of vehicles where exhilarating performance
            meets intelligent efficiency.
          </p>
          <Link className="btn btn--light" to="/electric">
            Explore electric <ArrowRight />
          </Link>
        </div>
        <div className="ev-metrics">
          <div>
            <BatteryCharging />
            <b>547 km</b>
            <span>Illustrative max range</span>
          </div>
          <div>
            <Zap />
            <b>22 min</b>
            <span>10–80% rapid charge*</span>
          </div>
          <div>
            <Fuel />
            <b>0</b>
            <span>Tailpipe emissions</span>
          </div>
        </div>
      </section>
      <section className="section">
        <SectionHead
          eyebrow="PLAN WITH CONFIDENCE"
          title="Finance, made transparent"
          copy="Estimate monthly payments with a clear reducing-balance calculation and full amortisation schedule."
        />
        <div className="tool-cards">
          <Link to="/finance">
            <Calculator />
            <h3>Finance calculator</h3>
            <p>Model deposits, rates, terms and fees.</p>
            <span>
              Calculate now <ArrowRight />
            </span>
          </Link>
          <Link to="/ownership-cost">
            <Sparkles />
            <h3>Ownership cost</h3>
            <p>Compare annual fuel, energy and maintenance estimates.</p>
            <span>
              Estimate costs <ArrowRight />
            </span>
          </Link>
          <Link to="/compare">
            <GitCompareArrows />
            <h3>Compare vehicles</h3>
            <p>Place up to four vehicles side-by-side.</p>
            <span>
              Start comparing <ArrowRight />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}

function SectionHead({
  eyebrow,
  title,
  copy,
  link,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  link?: string;
}) {
  return (
    <div className="section-head">
      <div>
        <div className="eyebrow gold">{eyebrow}</div>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
      {link && (
        <Link className="text-link" to={link}>
          View all vehicles <ArrowRight />
        </Link>
      )}
    </div>
  );
}

export function CataloguePage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");
  const [brand, setBrand] = useState(params.get("brand") || "All");
  const [category, setCategory] = useState(params.get("category") || "All");
  const [fuel, setFuel] = useState("All");
  const [sort, setSort] = useState("Featured");
  const [max, setMax] = useState(160);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [mobileFilters, setMobileFilters] = useState(false);
  const result = useMemo(
    () =>
      vehicles
        .filter(
          (v) =>
            (brand === "All" || v.brand === brand) &&
            (category === "All" || v.category === category) &&
            (fuel === "All" || v.fuel === fuel) &&
            v.price <= max * 1e6 &&
            `${v.brand} ${v.model} ${v.category} ${v.fuel}`
              .toLowerCase()
              .includes(query.toLowerCase()),
        )
        .sort((a, b) =>
          sort === "Price: Low to High"
            ? a.price - b.price
            : sort === "Price: High to Low"
              ? b.price - a.price
              : sort === "Newest"
                ? b.year - a.year
                : sort === "Power"
                  ? b.power - a.power
                  : sort === "Brand"
                    ? a.brand.localeCompare(b.brand)
                    : Number(b.featured) - Number(a.featured),
        ),
    [brand, category, fuel, max, query, sort],
  );
  const clear = () => {
    setBrand("All");
    setCategory("All");
    setFuel("All");
    setMax(160);
    setQuery("");
    setParams({});
  };
  const filters = (
    <>
      <label>
        Brand
        <select value={brand} onChange={(e) => setBrand(e.target.value)}>
          <option>All</option>
          {brands.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        Category
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          {[
            "Luxury",
            "Sports",
            "SUV",
            "Sedan",
            "Electric",
            "Hybrid",
            "Performance",
            "Pickup",
          ].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        Fuel type
        <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
          <option>All</option>
          {["Petrol", "Diesel", "Hybrid", "Plug-in Hybrid", "Electric"].map(
            (x) => (
              <option key={x}>{x}</option>
            ),
          )}
        </select>
      </label>
      <label>
        Maximum price <b>{max}M</b>
        <input
          type="range"
          min="35"
          max="160"
          value={max}
          onChange={(e) => setMax(Number(e.target.value))}
        />
      </label>
      <button className="text-btn" onClick={clear}>
        Clear all filters
      </button>
    </>
  );
  return (
    <div className="page">
      <PageHero
        eyebrow="THE AUTOLUX COLLECTION"
        title="Find the one that moves you."
        copy="Explore our demonstration catalogue of distinctive vehicles."
      />
      <div className="catalogue-tools">
        <div className="catalogue-search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search brand, model, category…"
          />
        </div>
        <button
          className="btn btn--secondary mobile-filter-btn"
          onClick={() => setMobileFilters(true)}
        >
          <Filter />
          Filters
        </button>
        <label className="sort">
          Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest</option>
            <option>Power</option>
            <option>Brand</option>
          </select>
        </label>
        <div className="view-toggle">
          <button
            className={layout === "grid" ? "active" : ""}
            onClick={() => setLayout("grid")}
          >
            <Grid2X2 />
          </button>
          <button
            className={layout === "list" ? "active" : ""}
            onClick={() => setLayout("list")}
          >
            <List />
          </button>
        </div>
      </div>
      <div className="catalogue-layout">
        <aside className="filters">
          <div className="filter-heading">
            <b>Filters</b>
            <span>{result.length} matches</span>
          </div>
          {filters}
        </aside>
        <div className="results">
          <div className="results-meta">
            <b>{result.length} vehicles</b>
            <span>All prices are illustrative demonstration values.</span>
          </div>
          {result.length ? (
            <div
              className={`vehicle-grid ${layout === "list" ? "list-grid" : ""}`}
            >
              {result.map((v) => (
                <VehicleCard key={v.id} vehicle={v} list={layout === "list"} />
              ))}
            </div>
          ) : (
            <Empty
              title="No vehicles found"
              copy="Try widening your price range or removing a filter."
              action={clear}
            />
          )}
        </div>
      </div>
      {mobileFilters && (
        <div
          className="drawer-backdrop"
          onClick={() => setMobileFilters(false)}
        >
          <aside className="filter-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="filter-heading">
              <b>Filters</b>
              <button
                className="icon-btn"
                onClick={() => setMobileFilters(false)}
              >
                <X />
              </button>
            </div>
            {filters}
            <button className="btn" onClick={() => setMobileFilters(false)}>
              Show {result.length} vehicles
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}

export function VehicleDetailsPage() {
  const { slug } = useParams();
  const vehicle = bySlug(slug);
  const { favourites, toggleFavourite, toggleCompare, view } = useAppStore();
  const [selection, setSelection] = useState({ slug, index: 0 });
  useEffect(() => {
    if (vehicle) view(vehicle.id);
  }, [vehicle, view]);
  if (!vehicle) return <Navigate to="/404" replace />;
  const photos = photosFor(vehicle);
  const gallery = selection.slug === slug ? selection.index : 0;
  const showPhoto = (offset: number) =>
    setSelection({
      slug,
      index: (gallery + offset + photos.length) % photos.length,
    });
  return (
    <div className="detail-page">
      <section className="detail-hero">
        <div className="detail-copy">
          <div className="eyebrow gold">
            {vehicle.brand} · {vehicle.year}
          </div>
          <h1>{vehicle.model}</h1>
          <p>{vehicle.description}</p>
          <div className="detail-price">
            <span>Demonstration price from</span>
            <b>{lkr(vehicle.price)}</b>
          </div>
          <div className="detail-actions">
            <button className="btn" onClick={() => toggleFavourite(vehicle.id)}>
              <Heart
                fill={favourites.includes(vehicle.id) ? "currentColor" : "none"}
              />
              {favourites.includes(vehicle.id) ? "Saved" : "Save vehicle"}
            </button>
            {vehicle.configurable && (
              <Link
                className="btn btn--secondary"
                to={`/configure/${vehicle.slug}`}
              >
                Configure in 3D
              </Link>
            )}
            <button
              className="btn btn--ghost"
              onClick={() => {
                toggleCompare(vehicle.id);
                toast.success("Comparison updated");
              }}
            >
              <GitCompareArrows />
              Compare
            </button>
          </div>
        </div>
        <figure className="detail-art">
          <VehiclePhoto vehicle={vehicle} photoIndex={gallery} priority />
          {photos.length > 1 && (
            <>
              <button
                className="gallery-prev"
                aria-label="Previous photo"
                onClick={() => showPhoto(-1)}
              >
                <ChevronLeft />
              </button>
              <button
                className="gallery-next"
                aria-label="Next photo"
                onClick={() => showPhoto(1)}
              >
                <ChevronRight />
              </button>
            </>
          )}
          <figcaption aria-live="polite">
            {photos[gallery].view} · Representative model photography
          </figcaption>
        </figure>
      </section>
      <section className="quick-specs">
        <div>
          <b>{vehicle.power} hp</b>
          <span>Power output</span>
        </div>
        <div>
          <b>{vehicle.acceleration}s</b>
          <span>0–100 km/h</span>
        </div>
        <div>
          <b>{vehicle.topSpeed} km/h</b>
          <span>Top speed</span>
        </div>
        <div>
          <b>{vehicle.range ? `${vehicle.range} km` : vehicle.efficiency}</b>
          <span>{vehicle.range ? "Electric range" : "Efficiency"}</span>
        </div>
      </section>
      <section className="section detail-section">
        <SectionHead eyebrow="THE NUMBERS" title="Performance, in detail" />
        <div className="spec-table">
          {[
            ["Power", `${vehicle.power} hp`],
            ["Torque", `${vehicle.torque} Nm`],
            ["Acceleration", `${vehicle.acceleration} sec`],
            ["Maximum speed", `${vehicle.topSpeed} km/h`],
            ["Transmission", vehicle.transmission],
            ["Drive", vehicle.drive],
            ["Fuel type", vehicle.fuel],
            ["Efficiency", vehicle.efficiency],
            [
              "Battery",
              vehicle.battery ? `${vehicle.battery} kWh` : "Not available",
            ],
            ["Boot capacity", `${vehicle.boot} L`],
            ["Seating", `${vehicle.seats}`],
          ].map(([a, b]) => (
            <div key={a}>
              <span>{a}</span>
              <b>{b}</b>
            </div>
          ))}
        </div>
      </section>
      <section className="section feature-section">
        <SectionHead eyebrow="EQUIPMENT" title="Considered in every detail" />
        <div className="feature-grid">
          {Object.entries(vehicle.features).map(([group, items]) => (
            <div key={group}>
              <h3>{group}</h3>
              {items.map((x) => (
                <p key={x}>
                  <Check />
                  {x}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
      <FinancePreview vehicle={vehicle} />
      <section className="section">
        <SectionHead eyebrow="YOU MAY ALSO LIKE" title="Continue exploring" />
        <div className="vehicle-grid">
          {relatedVehicles(vehicle).map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      </section>
    </div>
  );
}

function FinancePreview({ vehicle }: { vehicle: Vehicle }) {
  const finance = calculateFinance({
    price: vehicle.price,
    downPayment: vehicle.price * 0.3,
    annualRate: 11.5,
    months: 60,
  });
  return (
    <section className="finance-preview">
      <div>
        <div className="eyebrow">ILLUSTRATIVE FINANCE</div>
        <h2>
          Make it yours from
          <br />
          {lkr(finance.monthlyPayment)}
          <small>/month</small>
        </h2>
        <p>30% down payment · 11.5% annual rate · 60 months</p>
      </div>
      <Link className="btn btn--light" to={`/finance?vehicle=${vehicle.id}`}>
        Personalise estimate <ArrowRight />
      </Link>
    </section>
  );
}

export function BrandsPage() {
  return (
    <div className="page">
      <PageHero
        eyebrow="AUTOMOTIVE HOUSES"
        title="Icons of engineering."
        copy="Explore eight celebrated automotive marques in our independent demonstration catalogue."
      />
      <div className="brand-grid">
        {brands.map((b, i) => {
          const count = vehicles.filter((v) => v.brand === b).length;
          return (
            <Link
              key={b}
              to={`/brands/${b.toLowerCase().replaceAll(" ", "-")}`}
            >
              <span>0{i + 1}</span>
              <div className="brand-mark">
                {b
                  .split(/[- ]/)
                  .map((x) => x[0])
                  .join("")}
              </div>
              <h2>{b}</h2>
              <p>
                {count} demonstration {count === 1 ? "vehicle" : "vehicles"}
              </p>
              <ArrowRight />
            </Link>
          );
        })}
      </div>
      <div className="disclaimer">
        <Info />
        <p>
          AutoLux is an independent portfolio demonstration and is not an
          authorised dealer or affiliated with the vehicle manufacturers shown.
        </p>
      </div>
    </div>
  );
}
export function BrandPage() {
  const { slug } = useParams();
  const brand = brands.find(
    (b) => b.toLowerCase().replaceAll(" ", "-") === slug,
  );
  if (!brand) return <Navigate to="/404" />;
  const list = vehicles.filter((v) => v.brand === brand);
  return (
    <div className="page">
      <PageHero
        eyebrow="AUTOLUX BRAND COLLECTION"
        title={brand}
        copy={`Explore representative ${brand} vehicles. AutoLux is not officially affiliated with ${brand}.`}
      />
      <div className="vehicle-grid">
        {list.map((v) => (
          <VehicleCard key={v.id} vehicle={v} />
        ))}
      </div>
    </div>
  );
}
export function ElectricPage() {
  const evs = vehicles.filter((v) => v.fuel === "Electric");
  return (
    <div className="page">
      <PageHero
        eyebrow="ELECTRIC COLLECTION"
        title="Power, reimagined."
        copy="Long-range capability, immediate response, and lower estimated running costs."
      />
      <div className="ev-summary">
        <div>
          <BatteryCharging />
          <b>{Math.max(...evs.map((v) => v.range || 0))} km</b>
          <span>Longest illustrative range</span>
        </div>
        <div>
          <Zap />
          <b>{evs.length}</b>
          <span>Electric models</span>
        </div>
        <div>
          <Fuel />
          <b>~{lkr(12)}</b>
          <span>Illustrative cost / km*</span>
        </div>
      </div>
      <div className="vehicle-grid">
        {evs.map((v) => (
          <VehicleCard key={v.id} vehicle={v} />
        ))}
      </div>
      <ChargingCalculator />
    </div>
  );
}
function ChargingCalculator() {
  const [battery, setBattery] = useState(80),
    [start, setStart] = useState(20),
    [end, setEnd] = useState(80),
    [power, setPower] = useState(50);
  const hours = (battery * (end - start)) / 100 / (power * 0.9);
  return (
    <section className="calculator-card">
      <div>
        <div className="eyebrow gold">CHARGE PLANNER</div>
        <h2>Estimate charging time</h2>
        <p>Illustrative estimate allowing for 10% charging losses.</p>
      </div>
      <div className="calc-inputs">
        <label>
          Battery capacity (kWh)
          <input
            type="number"
            value={battery}
            onChange={(e) => setBattery(+e.target.value)}
          />
        </label>
        <label>
          Start charge (%)
          <input
            type="number"
            value={start}
            onChange={(e) => setStart(+e.target.value)}
          />
        </label>
        <label>
          Target charge (%)
          <input
            type="number"
            value={end}
            onChange={(e) => setEnd(+e.target.value)}
          />
        </label>
        <label>
          Charger power (kW)
          <input
            type="number"
            value={power}
            onChange={(e) => setPower(+e.target.value)}
          />
        </label>
      </div>
      <div className="calc-result">
        <span>Estimated time</span>
        <b>
          {hours > 0
            ? `${Math.floor(hours)}h ${Math.round((hours % 1) * 60)}m`
            : "Check inputs"}
        </b>
      </div>
    </section>
  );
}

export function ComparePage() {
  const { compare, toggleCompare, clearCompare } = useAppStore();
  const list = compare
    .map((id) => vehicles.find((v) => v.id === id))
    .filter(Boolean) as Vehicle[];
  const [diff, setDiff] = useState(false);
  const rows: [string, (v: Vehicle) => string | number][] = [
    ["Price", (v) => lkr(v.price)],
    ["Fuel", (v) => v.fuel],
    ["Power", (v) => `${v.power} hp`],
    ["Torque", (v) => `${v.torque} Nm`],
    ["0–100 km/h", (v) => `${v.acceleration}s`],
    ["Top speed", (v) => `${v.topSpeed} km/h`],
    ["Drive", (v) => v.drive],
    ["Transmission", (v) => v.transmission],
    ["Range", (v) => (v.range ? `${v.range} km` : "Not available")],
    ["Battery", (v) => (v.battery ? `${v.battery} kWh` : "Not available")],
    ["Seats", (v) => v.seats],
    ["Boot capacity", (v) => `${v.boot} L`],
  ];
  const shown = diff
    ? rows.filter(([, get]) => new Set(list.map(get)).size > 1)
    : rows;
  return (
    <div className="page">
      <PageHero
        eyebrow="SIDE BY SIDE"
        title="Compare without compromise."
        copy="Evaluate up to four vehicles. No universal winner—only the fit that is right for you."
      />
      {list.length ? (
        <>
          <div className="compare-actions">
            <label>
              <input
                type="checkbox"
                checked={diff}
                onChange={(e) => setDiff(e.target.checked)}
              />
              Show differences only
            </label>
            <button className="text-btn" onClick={clearCompare}>
              <Trash2 />
              Clear comparison
            </button>
            <button className="text-btn" onClick={() => window.print()}>
              <Download />
              Print / save PDF
            </button>
          </div>
          <div className="compare-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Specification</th>
                  {list.map((v) => (
                    <th key={v.id}>
                      <button
                        className="remove-compare"
                        onClick={() => toggleCompare(v.id)}
                      >
                        <X />
                      </button>
                      <VehiclePhoto vehicle={v} />
                      <b>
                        {v.brand} {v.model}
                      </b>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {shown.map(([name, get]) => (
                  <tr key={name}>
                    <th>{name}</th>
                    {list.map((v) => (
                      <td key={v.id}>{get(v)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <Empty
          title="Your comparison is ready when you are"
          copy="Add up to four vehicles from the collection to see specifications side-by-side."
          link="/vehicles"
        />
      )}
    </div>
  );
}

export function FinancePage() {
  const [params] = useSearchParams();
  const initial =
    vehicles.find((v) => v.id === params.get("vehicle")) || vehicles[0];
  const [vehicleId, setVehicleId] = useState(initial.id);
  const [price, setPrice] = useState(
    Number(params.get("price")) || initial.price,
  );
  const [down, setDown] = useState(Math.round(price * 0.3));
  const [rate, setRate] = useState(11.5);
  const [months, setMonths] = useState(60);
  const [fee, setFee] = useState(0);
  let result;
  try {
    result = calculateFinance({
      price,
      downPayment: down,
      annualRate: rate,
      months,
      processingFee: fee,
    });
  } catch {
    result = null;
  }
  const exportCsv = () => {
    if (!result) return;
    downloadText(
      "autolux-amortisation.csv",
      "Month,Payment,Principal,Interest,Balance\n" +
        result.schedule
          .map((r) =>
            [
              r.month,
              r.payment.toFixed(2),
              r.principal.toFixed(2),
              r.interest.toFixed(2),
              r.balance.toFixed(2),
            ].join(","),
          )
          .join("\n") +
        "\n\nIllustrative demonstration only; not a finance offer.",
      "text/csv",
    );
  };
  return (
    <div className="page">
      <PageHero
        eyebrow="FINANCIAL PLANNING"
        title="Clarity in every calculation."
        copy="Explore illustrative reducing-balance estimates. This is not an offer or financial advice."
      />
      <div className="finance-layout">
        <section className="finance-form">
          <label>
            Vehicle
            <select
              value={vehicleId}
              onChange={(e) => {
                const v = vehicles.find((x) => x.id === e.target.value)!;
                setVehicleId(v.id);
                setPrice(v.price);
                setDown(Math.round(v.price * 0.3));
              }}
            >
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.brand} {v.model}
                </option>
              ))}
            </select>
          </label>
          <label>
            Vehicle price (LKR)
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(+e.target.value)}
            />
          </label>
          <label>
            Down payment (LKR)
            <input
              type="number"
              value={down}
              onChange={(e) => setDown(+e.target.value)}
            />
            <span>
              {price ? Math.round((down / price) * 100) : 0}% of price
            </span>
          </label>
          <label>
            Annual interest rate (%)
            <input
              type="number"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(+e.target.value)}
            />
          </label>
          <label>
            Repayment period
            <select value={months} onChange={(e) => setMonths(+e.target.value)}>
              {[12, 24, 36, 48, 60, 72, 84].map((m) => (
                <option key={m} value={m}>
                  {m} months
                </option>
              ))}
            </select>
          </label>
          <label>
            Processing fee (LKR)
            <input
              type="number"
              value={fee}
              onChange={(e) => setFee(+e.target.value)}
            />
          </label>
        </section>
        {result ? (
          <section className="finance-results">
            <div className="monthly">
              <span>Estimated monthly payment</span>
              <b>{lkr(result.monthlyPayment)}</b>
              <small>for {months} months</small>
            </div>
            <div className="result-grid">
              <div>
                <span>Financed principal</span>
                <b>{lkr(result.principal)}</b>
              </div>
              <div>
                <span>Total interest</span>
                <b>{lkr(result.totalInterest)}</b>
              </div>
              <div>
                <span>Total estimated cost</span>
                <b>{lkr(result.totalCost)}</b>
              </div>
            </div>
            <div className="finance-chart">
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart
                  data={result.schedule.filter(
                    (_, i) => i % Math.max(1, Math.floor(months / 12)) === 0,
                  )}
                >
                  <defs>
                    <linearGradient id="balance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#c9a96e" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#c9a96e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(v) => `${Math.round(v / 1e6)}M`} />
                  <Tooltip formatter={(v: number) => lkr(v)} />
                  <Area
                    type="monotone"
                    dataKey="balance"
                    stroke="#c9a96e"
                    fill="url(#balance)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <button className="btn" onClick={exportCsv}>
              <Download />
              Download amortisation CSV
            </button>
          </section>
        ) : (
          <div className="form-error">
            Please enter valid finance values. Down payment cannot exceed the
            vehicle price.
          </div>
        )}
      </div>
      {result && (
        <section className="schedule">
          <h2>Amortisation schedule</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Payment</th>
                  <th>Principal</th>
                  <th>Interest</th>
                  <th>Balance</th>
                </tr>
              </thead>
              <tbody>
                {result.schedule.map((r) => (
                  <tr key={r.month}>
                    <td>{r.month}</td>
                    <td>{lkr(r.payment)}</td>
                    <td>{lkr(r.principal)}</td>
                    <td>{lkr(r.interest)}</td>
                    <td>{lkr(r.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

export function OwnershipPage() {
  const [dep, setDep] = useState(3500000),
    [ins, setIns] = useState(900000),
    [maint, setMaint] = useState(600000),
    [energy, setEnergy] = useState(1200000),
    [reg, setReg] = useState(150000);
  const total = ownershipAnnual(dep, ins, maint, energy, reg);
  return (
    <div className="page">
      <PageHero
        eyebrow="TRUE COST"
        title="Plan beyond the purchase."
        copy="Build an illustrative annual view of depreciation and running costs."
      />
      <section className="ownership-layout">
        <div className="finance-form">
          {[
            ["Depreciation", dep, setDep],
            ["Insurance", ins, setIns],
            ["Maintenance", maint, setMaint],
            ["Fuel / energy", energy, setEnergy],
            ["Registration & taxes", reg, setReg],
          ].map(([label, value, setter]) => (
            <label key={label as string}>
              {label as string} (LKR)
              <input
                type="number"
                value={value as number}
                onChange={(e) =>
                  (setter as (n: number) => void)(+e.target.value)
                }
              />
            </label>
          ))}
        </div>
        <div className="ownership-result">
          <span>Estimated annual ownership</span>
          <b>{lkr(total)}</b>
          <p>
            {lkr(total / 12)} per month · {lkr(total / 15000)} per km at 15,000
            km/year
          </p>
          <div className="cost-bars">
            {[
              ["Depreciation", dep],
              ["Insurance", ins],
              ["Maintenance", maint],
              ["Energy", energy],
              ["Other", reg],
            ].map(([label, value]) => (
              <div key={label as string}>
                <span>{label as string}</span>
                <i style={{ width: `${(Number(value) / total) * 100}%` }} />
                <b>{Math.round((Number(value) / total) * 100)}%</b>
              </div>
            ))}
          </div>
          <button
            className="btn"
            onClick={() =>
              downloadText(
                "ownership-cost.txt",
                `AutoLux illustrative ownership report\nAnnual total: ${lkr(total)}\nMonthly: ${lkr(total / 12)}\n\nNot financial advice.`,
              )
            }
          >
            <Download />
            Download report
          </button>
        </div>
      </section>
    </div>
  );
}

export function FavouritesPage() {
  const ids = useAppStore((s) => s.favourites);
  const list = vehicles.filter((v) => ids.includes(v.id));
  return (
    <div className="page">
      <PageHero
        eyebrow="YOUR GARAGE"
        title="Saved vehicles."
        copy="Your shortlist is stored only in this browser."
      />
      {list.length ? (
        <div className="vehicle-grid">
          {list.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      ) : (
        <Empty
          title="Your garage is empty"
          copy="Save vehicles you would like to revisit."
          link="/vehicles"
        />
      )}
    </div>
  );
}
export function SavedConfigurationsPage() {
  const { configurations, deleteConfiguration } = useAppStore();
  return (
    <div className="page">
      <PageHero
        eyebrow="YOUR STUDIO"
        title="Saved configurations."
        copy="Configurations are private to this browser and can be exported as JSON."
      />
      {configurations.length ? (
        <div className="saved-grid">
          {configurations.map((c) => {
            const v = vehicles.find((x) => x.id === c.vehicleId);
            if (!v) return null;
            return (
              <article key={c.id}>
                <VehiclePhoto vehicle={v} />
                <div>
                  <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                  <h3>
                    {v.brand} {v.model}
                  </h3>
                  <p>
                    {c.color} · {c.wheel}
                    <br />
                    {c.interior} · {c.package}
                  </p>
                  <b>{lkr(c.total)}</b>
                  <div>
                    <Link
                      className="btn btn--small"
                      to={`/configure/${v.slug}`}
                    >
                      Open studio
                    </Link>
                    <button
                      className="icon-btn"
                      onClick={() => deleteConfiguration(c.id)}
                    >
                      <Trash2 />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <Empty
          title="No saved configurations"
          copy="Visit the 3D studio, personalise a supported vehicle, and save it here."
          link="/configure/bmw-m4-competition"
        />
      )}
    </div>
  );
}

export function TestDrivePage() {
  const [params] = useSearchParams();
  const [done, setDone] = useState(false);
  const [vehicleId, setVehicleId] = useState(
    params.get("vehicle") || vehicles[0].id,
  );
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const text = `AUTOLUX TEST-DRIVE REQUEST DRAFT\nVehicle: ${vehicles.find((v) => v.id === vehicleId)?.brand} ${vehicles.find((v) => v.id === vehicleId)?.model}\nName: ${fd.get("name")}\nEmail: ${fd.get("email")}\nPhone: ${fd.get("phone")}\nPreferred date: ${fd.get("date")}\n\nThis is a locally generated request summary, not a confirmed booking.`;
    downloadText("test-drive-request.txt", text);
    setDone(true);
  };
  return (
    <FormPage
      eyebrow="REQUEST PREPARATION"
      title="Your drive starts here."
      copy="Prepare and download a request summary. Nothing is transmitted and no booking is confirmed."
    >
      <form className="contact-form" onSubmit={submit}>
        <label>
          Vehicle
          <select
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}
          >
            {vehicles.map((v) => (
              <option value={v.id} key={v.id}>
                {v.brand} {v.model}
              </option>
            ))}
          </select>
        </label>
        <label>
          Full name
          <input name="name" minLength={2} required />
        </label>
        <label>
          Email address
          <input name="email" type="email" required />
        </label>
        <label>
          Phone number
          <input name="phone" pattern="[+0-9 ()-]{7,}" required />
        </label>
        <label>
          Preferred date
          <input
            name="date"
            type="date"
            min={new Date().toISOString().slice(0, 10)}
            required
          />
        </label>
        <label>
          Notes
          <textarea name="notes" rows={4} />
        </label>
        <label className="consent">
          <input type="checkbox" required />I understand this generates a local
          draft only.
        </label>
        <button className="btn" type="submit">
          <Download />
          Generate request summary
        </button>
        {done && (
          <p className="success">
            <Check />
            Draft downloaded. No booking has been made.
          </p>
        )}
      </form>
    </FormPage>
  );
}
export function ContactPage() {
  const [done, setDone] = useState(false);
  return (
    <FormPage
      eyebrow="CONTACT"
      title="Start a conversation."
      copy="Prepare an enquiry draft for your preferred email application. AutoLux does not transmit or store your details."
    >
      <form
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
      >
        <label>
          Full name
          <input required minLength={2} />
        </label>
        <label>
          Email address
          <input type="email" required />
        </label>
        <label>
          Subject
          <select>
            <option>Vehicle enquiry</option>
            <option>Finance question</option>
            <option>Portfolio feedback</option>
          </select>
        </label>
        <label>
          Message
          <textarea required minLength={10} rows={6} />
        </label>
        <button className="btn" type="submit">
          Prepare enquiry
        </button>
        {done && (
          <p className="success">
            <Check />
            Enquiry draft prepared locally. It has not been sent.
          </p>
        )}
      </form>
    </FormPage>
  );
}
function FormPage({
  eyebrow,
  title,
  copy,
  children,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  children: React.ReactNode;
}) {
  return (
    <div className="form-page">
      <div className="form-intro">
        <div className="eyebrow gold">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{copy}</p>
        <div className="trust-note">
          <ShieldCheck />
          <span>
            Your information stays on your device unless you choose to use the
            downloaded summary.
          </span>
        </div>
      </div>
      {children}
    </div>
  );
}

const faqs = [
  [
    "Are AutoLux prices current market prices?",
    "No. All prices are illustrative demonstration values in LKR and must not be used as quotations.",
  ],
  [
    "Is AutoLux an authorised dealership?",
    "No. AutoLux is an independent portfolio project and is not affiliated with any manufacturer.",
  ],
  [
    "Are the 3D vehicles exact manufacturer models?",
    "No. The interactive studio uses original procedural representative geometry to demonstrate real-time 3D configuration.",
  ],
  [
    "Does the finance calculator provide an offer?",
    "No. It uses a standard reducing-balance formula for educational planning only.",
  ],
  [
    "Where is my data stored?",
    "Favourites, comparison choices, and configurations remain in browser local storage on this device.",
  ],
];
export function InfoPage({ type }: { type: "about" | "faq" | "privacy" }) {
  if (type === "faq")
    return (
      <div className="page">
        <PageHero
          eyebrow="HELP CENTRE"
          title="Frequently asked questions."
          copy="Straight answers about this demonstration experience."
        />
        <div className="faq-list">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span>+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    );
  if (type === "privacy")
    return (
      <div className="page prose">
        <PageHero
          eyebrow="YOUR PRIVACY"
          title="Simple by design."
          copy="Effective 30 November 2026"
        />
        <h2>What this application stores</h2>
        <p>
          AutoLux stores theme preference, favourites, comparison selections,
          recently viewed vehicles, and saved configurations in your browser's
          local storage. This data does not leave your device through the
          application.
        </p>
        <h2>Forms</h2>
        <p>
          Test-drive and contact forms create local drafts. AutoLux does not
          transmit, confirm, or retain submissions on a server.
        </p>
        <h2>Analytics and tracking</h2>
        <p>
          No advertising pixels, behavioural analytics, or third-party trackers
          are included.
        </p>
        <h2>Clear your data</h2>
        <p>
          You can remove saved items in the interface or clear this site's
          storage through your browser settings.
        </p>
      </div>
    );
  return (
    <div className="page about-page">
      <PageHero
        eyebrow="ABOUT AUTOLUX"
        title="Crafted for the joy of discovery."
        copy="A production-minded frontend portfolio project exploring the intersection of automotive design, 3D graphics, and transparent planning tools."
      />
      <div className="about-grid">
        <div>
          <h2>Our vision</h2>
          <p>
            AutoLux turns vehicle research into an immersive, useful experience.
            It brings structured vehicle data, browser-based personalisation,
            comparison, and robust financial calculations together without
            registration or a backend.
          </p>
        </div>
        <div>
          <h2>Independent by intent</h2>
          <p>
            The catalogue is a clearly labelled demonstration. Manufacturer
            names identify example vehicles only. Specifications and prices are
            illustrative. Catalogue photographs may show a different model year,
            trim, or market specification.
          </p>
        </div>
        <div>
          <h2>Built for the open web</h2>
          <p>
            React, TypeScript, Three.js, accessible semantics, local
            persistence, and static hosting combine into a fast experience that
            is easy to inspect and deploy.
          </p>
        </div>
      </div>
      <section className="photo-credits">
        <h2>Photo credits</h2>
        <p>
          Images are resized for the web. Each photograph retains its source
          license.
        </p>
        <ul>
          {vehicles.flatMap((vehicle) =>
            photosFor(vehicle).map((photo) => (
              <li key={photo.file}>
                <a href={photo.source}>{photo.title}</a> by {photo.artist} ·{" "}
                <a href={photo.licenseUrl}>{photo.license}</a>
              </li>
            )),
          )}
        </ul>
      </section>
    </div>
  );
}
export function NotFoundPage() {
  return (
    <div className="not-found">
      <span>404</span>
      <h1>Road not found.</h1>
      <p>
        The destination may have moved, but the collection is right this way.
      </p>
      <Link className="btn" to="/">
        Return home
      </Link>
    </div>
  );
}
function PageHero({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <header className="page-hero">
      <div className="eyebrow gold">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{copy}</p>
    </header>
  );
}
function Empty({
  title,
  copy,
  action,
  link,
}: {
  title: string;
  copy: string;
  action?: () => void;
  link?: string;
}) {
  return (
    <div className="empty">
      <div>
        <Sparkles />
      </div>
      <h2>{title}</h2>
      <p>{copy}</p>
      {action && (
        <button className="btn" onClick={action}>
          Clear filters
        </button>
      )}
      {link && (
        <Link className="btn" to={link}>
          Explore vehicles
        </Link>
      )}
    </div>
  );
}
