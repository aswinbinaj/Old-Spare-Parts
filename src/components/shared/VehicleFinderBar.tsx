'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Car, Search } from 'lucide-react';
import { useVehicleStore, Vehicle } from '@/store/vehicle.store';

const YEARS = ['2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2015', '2010', '2005', '1998'];
const MAKES = ['Porsche', 'BMW', 'Audi', 'Mercedes-Benz', 'Toyota', 'Honda', 'Ford', 'Volkswagen'];
const MODELS: Record<string, string[]> = {
  Porsche: ['911 (992)', '718 Cayman', 'Taycan', 'Macan', 'Panamera', '911 (997) Classic'],
  BMW: ['M3 (G80)', 'M4 (G82)', 'M5 (F90)', 'M240i', '330i', 'E46 M3'],
  Audi: ['RS6 Avant', 'RS3', 'R8 V10', 'S4', 'A4'],
  'Mercedes-Benz': ['AMG GT', 'C63 AMG', 'E63 AMG', 'A45 AMG', '190E Evolution'],
  Toyota: ['GR Supra', 'GR86', 'GR Yaris', 'Corolla GR', 'Supra MK4'],
  Honda: ['Civic Type R (FL5)', 'S2000', 'NSX', 'Integra Type R'],
  Ford: ['Mustang GT', 'Mustang Mach 1', 'Focus RS', 'Sierra Cosworth'],
  Volkswagen: ['Golf R', 'Golf GTI', 'Corrado VR6'],
};
const ENGINES: Record<string, string[]> = {
  '911 (992)': ['GT3 4.0L Flat-6', 'Turbo S 3.8L Twin-Turbo', 'Carrera S 3.0L Turbo'],
  'M3 (G80)': ['3.0L S58 Twin-Turbo I6', 'Competition 503 HP'],
  'RS6 Avant': ['4.0L Twin-Turbo V8 Mild Hybrid'],
  'GR Supra': ['3.0L Turbo Inline-6 (B58)', '2.0L Turbo Inline-4'],
  'Civic Type R (FL5)': ['2.0L VTEC Turbo K20C1'],
  'S2000': ['F20C 2.0L VTEC', 'F22C1 2.2L VTEC'],
  'E46 M3': ['3.2L S54 Inline-6 333 HP'],
};

export function VehicleFinderBar() {
  const router = useRouter();
  const { currentVehicle, saveVehicle } = useVehicleStore();

  const [year, setYear] = useState(currentVehicle?.year || '2022');
  const [make, setMake] = useState(currentVehicle?.make || 'Porsche');
  const [model, setModel] = useState(currentVehicle?.model || '911 (992)');
  const [engine, setEngine] = useState(currentVehicle?.engine || 'GT3 4.0L Flat-6');

  const modelsList = MODELS[make] || ['All Models'];
  const enginesList = ENGINES[model] || ['All Engines / Trims'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const vehicle: Vehicle = { year, make, model, engine };
    saveVehicle(vehicle);
    router.push(`/products?vehicle=${encodeURIComponent(`${year}_${make}_${model}`)}`);
  };

  return (
    <div className="w-full max-w-5xl rounded-2xl bg-slate-950/95 p-5 sm:p-7 shadow-2xl backdrop-blur-md border border-slate-800 text-white">
      {/* Top Banner Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600/20 text-red-500">
            <Car className="w-4 h-4" />
          </div>
          <span className="text-sm font-bold tracking-wide uppercase text-white">
            Vehicle Compatibility Finder
          </span>
        </div>
        <span className="text-xs font-medium text-slate-300">
          Select your vehicle to filter 100% guaranteed fitting parts
        </span>
      </div>

      {/* Inputs Form with large readable selects */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Year
          </label>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-full h-12 rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-sm font-medium text-white focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
          >
            <option value="">Select Year</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Make
          </label>
          <select
            value={make}
            onChange={(e) => {
              setMake(e.target.value);
              const firstM = MODELS[e.target.value]?.[0] || '';
              setModel(firstM);
              setEngine(ENGINES[firstM]?.[0] || '');
            }}
            className="w-full h-12 rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-sm font-medium text-white focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
          >
            <option value="">Select Make</option>
            {MAKES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Model
          </label>
          <select
            value={model}
            onChange={(e) => {
              setModel(e.target.value);
              setEngine(ENGINES[e.target.value]?.[0] || '');
            }}
            className="w-full h-12 rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-sm font-medium text-white focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
          >
            <option value="">Select Model</option>
            {modelsList.map((mod) => (
              <option key={mod} value={mod}>
                {mod}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Engine / Trim
          </label>
          <select
            value={engine}
            onChange={(e) => setEngine(e.target.value)}
            className="w-full h-12 rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-sm font-medium text-white focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
          >
            <option value="">Select Engine</option>
            {enginesList.map((eng) => (
              <option key={eng} value={eng}>
                {eng}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col justify-end">
          <button
            type="submit"
            className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 text-sm font-bold text-white shadow-lg hover:bg-red-700 active:scale-98 transition-all uppercase tracking-wider"
          >
            <Search className="w-4 h-4" />
            <span>Find Parts</span>
          </button>
        </div>
      </form>
    </div>
  );
}
