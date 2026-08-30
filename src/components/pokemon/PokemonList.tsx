"use client";

import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import PokemonCard from "@/components/pokemon/PokemonCard";
import { usePokemonInfinite } from "@/hooks/usePokeInfinite";
import { useTeamStore } from "@/store/useTeamStore";
import { useState } from "react";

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

  const [activeAnimatedId, setActiveAnimatedId] = useState<number | null>(null);
  const { team, addPokemon, removePokemon } = useTeamStore();
  const isTeamFull = team.length >= 6;

  const { ref, inView } = useInView({
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleToggleAnimation = (id: number) => {
    setActiveAnimatedId((prevId) => (prevId === id ? null : id));
  };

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
      <div className="mx-4 mt-2 mb-1 px-4 py-1 bg-white/85 border-2 border-glass-border rounded-xl flex items-center justify-between text-xs text-poke-blue">
        <div className="flex items-center gap-1.5 font-patrick">
          <span>
            <b>Tips:</b> Tap any Pokemon image to hear their cry & animate!
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-5 p-3 w-full min-w-0">
        {pokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            onAdd={addPokemon}
            onDelete={removePokemon}
            isAdded={team.some((p) => p.id === pokemon.id)}
            isTeamFull={isTeamFull}
            isAnimated={activeAnimatedId === pokemon.id}
            onToggleAnimation={() => handleToggleAnimation(pokemon.id)}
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
