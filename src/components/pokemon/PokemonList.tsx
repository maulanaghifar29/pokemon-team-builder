"use client";

import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import PokemonCard from "@/components/pokemon/PokemonCard";
import { usePokemonInfinite } from "@/hooks/usePokeInfinite";
import { useTeamStore } from "@/store/useTeamStore";

export default function PokemonList() {
  const {
    pokemons,
    isLoading,
    isError,
    error,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = usePokemonInfinite();

  const { team, addPokemon } = useTeamStore();
  const isTeamFull = team.length >= 6;

  const { ref, inView } = useInView({
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isError) {
    return (
      <div className="p-4 m-4 bg-red-50 border border-red-200 rounded-2xl text-center">
        <p className="text-xs text-red-600 font-semibold">
          {error?.message || "Failed to load"}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 p-3.5">
        {pokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            onAdd={addPokemon}
            isAdded={team.some((p) => p.id === pokemon.id)}
            isTeamFull={isTeamFull}
          />
        ))}
      </div>

      <div
        ref={ref}
        className="h-16 w-full flex justify-center items-center py-6"
      >
        {(isLoading || isFetchingNextPage) && (
          <div className="flex items-center gap-2 text-slate-400 font-semibold text-xs animate-pulse">
            Loading more
          </div>
        )}
        {!hasNextPage && pokemons.length > 0 && (
          <p className="text-xs text-slate-400 font-medium">
            All Pokemon loaded!
          </p>
        )}
      </div>
    </>
  );
}
