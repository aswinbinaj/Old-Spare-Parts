import { create } from 'zustand';

interface UIState {
  isVehicleModalOpen: boolean;
  openVehicleModal: () => void;
  closeVehicleModal: () => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isVehicleModalOpen: false,
  openVehicleModal: () => set({ isVehicleModalOpen: true }),
  closeVehicleModal: () => set({ isVehicleModalOpen: false }),
  isMobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
}));
