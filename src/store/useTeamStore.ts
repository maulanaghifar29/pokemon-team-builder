import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Pokemon } from "@/types/pokemon";

interface TeamState {
  team: Pokemon[];
  addPokemon: (pokemon: Pokemon) => void;
  removePokemon: (id: number) => void;
  totalBaseXp: number;
  clearTeam: () => void;
}

const calculateTotalXp = (team: Pokemon[]) => {
  return team.reduce((total, p) => total + (p.base_experience || 0), 0);
};

export const useTeamStore = create<TeamState>()(
  persist(
    (set, get) => ({
      team: [],
      addPokemon: (pokemon) => {
        const currentTeam = get().team;
        const isNotFull = currentTeam.length < 6;
        const isNotDuplicate = !currentTeam.some((p) => p.id === pokemon.id);

        if (isNotFull && isNotDuplicate) {
          const newTeam = [...currentTeam, pokemon];
          console.log(calculateTotalXp(newTeam));
          set({
            team: newTeam,
            totalBaseXp: calculateTotalXp(newTeam),
          });
        }
      },
      removePokemon: (id) => {
        const newTeam = get().team.filter((p) => p.id !== id);
        set({
          team: newTeam,
          totalBaseXp: calculateTotalXp(newTeam),
        });
      },
      totalBaseXp: 0,
      clearTeam: () => {
        set({
          team: [],
          totalBaseXp: 0,
        });
      },
    }),
    {
      name: "pokemon-team-storage",
    },
  ),
);
