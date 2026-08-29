import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Pokemon } from "@/types/pokemon";

interface TeamState {
  team: Pokemon[];
  addPokemon: (pokemon: Pokemon) => void;
  removePokemon: (id: number) => void;
  totalBaseXp: () => number;
}

export const useTeamStore = create<TeamState>()(
  persist(
    (set, get) => ({
      team: [],
      addPokemon: (pokemon) => {
        const currentTeam = get().team;
        const isNotFull = currentTeam.length < 6;
        const isNotDuplicate = !currentTeam.some((p) => p.id === pokemon.id);

        if (isNotFull && isNotDuplicate) {
          set({ team: [...currentTeam, pokemon] });
        }
      },
      removePokemon: (id) => {
        set((state) => ({
          team: state.team.filter((p) => p.id !== id),
        }));
      },
      totalBaseXp: () => {
        return get().team.reduce(
          (total, pokemon) => total + (pokemon.base_experience || 0),
          0,
        );
      },
    }),
    {
      name: "pokemon-team-storage",
    },
  ),
);
