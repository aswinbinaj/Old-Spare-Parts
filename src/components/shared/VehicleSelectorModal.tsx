'use client';

import { useState } from 'react';
import { X, Car, Check } from 'lucide-react';
import { useUIStore } from '@/store/ui.store';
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
  'M3 (G80)': ['3.0L S58 Twin-Turbo I6 (Competition)', '3.0L S58 Twin-Turbo I6 (Base)'],
  'RS6 Avant': ['4.0L Twin-Turbo V8 Mild Hybrid'],
  'GR Supra': ['3.0L Turbo Inline-6 (B58)', '2.0L Turbo Inline-4'],
  'Civic Type R (FL5)': ['2.0L VTEC Turbo K20C1'],
};

export function VehicleSelectorModal() {
  const { isVehicleModalOpen, closeVehicleModal } = useUIStore();
  const { currentVehicle, saveVehicle } = useVehicleStore();

  const [year, setYear] = useState(currentVehicle?.year || '2022');
  const [make, setMake] = useState(currentVehicle?.make || 'Porsche');
  const [model, setModel] = useState(currentVehicle?.model || '911 (992)');
  const [engine, setEngine] = useState(currentVehicle?.engine || 'GT3');

  if (!isVehicleModalOpen) return null;

  const availableModels = MODELS[make] || ['Base Model', 'Sport'];
  const availableEngines = ENGINES[model] || ['Standard OEM Engine', 'High Output Engine'];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newVehicle: Vehicle = { year, make, model, engine };
    saveVehicle(newVehicle);
    closeVehicleModal();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          onClick={closeVehicleModal}
        />

        {/* Modal Window */}
        <div className="relative w-full max-w-lg transform overflow-hidden rounded-2xl bg-white p-6 sm:p-7 text-left shadow-2xl transition-all">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Select Your Vehicle
                </h3>
                <p className="text-sm text-slate-500 font-medium">
                  Ensure 100% guaranteed fitment for all replacement components.
                </p>
              </div>
            </div>
            <button
              onClick={closeVehicleModal}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                Year
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 shadow-2xs focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                Make
              </label>
              <select
                value={make}
                onChange={(e) => {
                  setMake(e.target.value);
                  const firstModel = MODELS[e.target.value]?.[0] || 'Standard';
                  setModel(firstModel);
                  setEngine(ENGINES[firstModel]?.[0] || 'Base Engine');
                }}
                className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 shadow-2xs focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
              >
                {MAKES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                Model
              </label>
              <select
                value={model}
                onChange={(e) => {
                  setModel(e.target.value);
                  setEngine(ENGINES[e.target.value]?.[0] || 'Base Engine');
                }}
                className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 shadow-2xs focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
              >
                {availableModels.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                Engine / Submodel
              </label>
              <select
                value={engine}
                onChange={(e) => setEngine(e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 shadow-2xs focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
              >
                {availableEngines.map((eng) => (
                  <option key={eng} value={eng}>
                    {eng}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-5 flex items-center justify-end gap-3 border-t border-slate-200">
              <button
                type="button"
                onClick={closeVehicleModal}
                className="h-11 px-5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-11 inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 text-sm font-bold text-white shadow-sm hover:bg-red-700 transition-colors"
              >
                <Check className="w-4 h-4" />
                <span>Confirm Vehicle</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
