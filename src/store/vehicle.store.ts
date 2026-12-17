import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Vehicle {
  year: string;
  make: string;
  model: string;
  engine: string;
}

interface VehicleState {
  currentVehicle: Vehicle | null;
  savedVehicles: Vehicle[];
  setVehicle: (vehicle: Vehicle) => void;
  clearVehicle: () => void;
  saveVehicle: (vehicle: Vehicle) => void;
  isVehicleSelected: () => boolean;
  getFormattedVehicle: () => string;
}

export const useVehicleStore = create<VehicleState>()(
  persist(
    (set, get) => ({
      currentVehicle: {
        year: '2022',
        make: 'Porsche',
        model: '911 (992)',
        engine: 'GT3',
      },
      savedVehicles: [
        {
          year: '2022',
          make: 'Porsche',
          model: '911 (992)',
          engine: 'GT3',
        },
      ],

      setVehicle: (vehicle) => set({ currentVehicle: vehicle }),

      clearVehicle: () => set({ currentVehicle: null }),

      saveVehicle: (vehicle) => {
        const saved = get().savedVehicles;
        const exists = saved.some(
          (v) =>
            v.year === vehicle.year &&
            v.make === vehicle.make &&
            v.model === vehicle.model &&
            v.engine === vehicle.engine
        );
        if (!exists) {
          set({ savedVehicles: [...saved, vehicle], currentVehicle: vehicle });
        } else {
          set({ currentVehicle: vehicle });
        }
      },

      isVehicleSelected: () => !!get().currentVehicle,

      getFormattedVehicle: () => {
        const v = get().currentVehicle;
        if (!v) return 'No vehicle selected';
        return `${v.year} ${v.make} ${v.model} ${v.engine}`.trim();
      },
    }),
    {
      name: 'old-spare-parts-vehicle',
      skipHydration: true,
    }
  )
);
