import React, { createContext, useContext, useState, useCallback } from 'react';
import { INITIAL_PLANTS, type Plant } from '@/lib/plants-data';

type PlantsContextType = {
  plants: Plant[];
  addPlant: (plant: Omit<Plant, 'id'>) => void;
  getPlantById: (id: string) => Plant | undefined;
};

const PlantsContext = createContext<PlantsContextType | null>(null);

export function PlantsProvider({ children }: { children: React.ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>(INITIAL_PLANTS);

  const addPlant = useCallback((plant: Omit<Plant, 'id'>) => {
    const id = String(Date.now());
    setPlants((prev) => [...prev, { ...plant, id }]);
  }, []);

  const getPlantById = useCallback(
    (id: string) => plants.find((p) => p.id === id),
    [plants]
  );

  return (
    <PlantsContext.Provider value={{ plants, addPlant, getPlantById }}>
      {children}
    </PlantsContext.Provider>
  );
}

export function usePlants() {
  const ctx = useContext(PlantsContext);
  if (!ctx) throw new Error('usePlants must be used within PlantsProvider');
  return ctx;
}
