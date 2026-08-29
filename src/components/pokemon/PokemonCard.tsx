"use client";

import Image from "next/image";
import { Pokemon } from "@/types/pokemon";
import { Volume2 } from "lucide-react";

interface Props {
  pokemon: Pokemon;
  onAdd: (pokemon: Pokemon) => void;
  isAdded: boolean;
  isTeamFull: boolean;
}

const typeColorMap: Record<string, string> = {
  grass: "bg-emerald-500 text-white",
  poison: "bg-purple-500 text-white",
  fire: "bg-orange-500 text-white",
  water: "bg-blue-500 text-white",
  bug: "bg-lime-600 text-white",
  normal: "bg-stone-400 text-white",
  electric: "bg-amber-400 text-stone-900",
  ground: "bg-amber-700 text-white",
  fairy: "bg-pink-400 text-white",
  fighting: "bg-red-700 text-white",
  psychic: "bg-rose-500 text-white",
  rock: "bg-yellow-800 text-white",
  ghost: "bg-indigo-700 text-white",
  ice: "bg-cyan-400 text-stone-900",
  dragon: "bg-violet-700 text-white",
  dark: "bg-stone-800 text-white",
  steel: "bg-slate-400 text-white",
  flying: "bg-sky-400 text-white",
};

export default function PokemonCard({
  pokemon,
  onAdd,
  isAdded,
  isTeamFull,
}: Props) {
  const playCry = () => {
    if (pokemon.cries?.latest) {
      const audio = new Audio(pokemon.cries.latest);
      audio.volume = 0.4;
      audio.play().catch(() => {});
    }
  };

  const imageSrc =
    pokemon.sprites.official_artwork || pokemon.sprites.front_default;

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 flex flex-col items-center shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
      <div className="w-full flex justify-between items-center text-[11px] font-bold text-slate-400 mb-1">
        <span>#{String(pokemon.id).padStart(3, "0")}</span>
        <div className="flex items-center gap-1">
          {pokemon.cries?.latest && (
            <button
              onClick={playCry}
              className="p-1 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
              title="Play sound"
              type="button"
            >
              <Volume2 size={13} />
            </button>
          )}
          <span className="bg-slate-100 px-1.5 py-0.5 rounded text-[10px] text-slate-600 font-semibold">
            {pokemon.base_experience} XP
          </span>
        </div>
      </div>

      <div className="relative w-24 h-24 my-2 flex items-center justify-center">
        <Image
          src={imageSrc}
          alt={pokemon.name}
          width={96}
          height={96}
          className="object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      <h3 className="capitalize font-bold text-sm text-slate-800 tracking-tight text-center truncate w-full">
        {pokemon.name}
      </h3>

      <div className="flex gap-1 my-2 flex-wrap justify-center items-center min-h-[22px]">
        {pokemon.types.map((t) => {
          const typeName = t.type.name.toLowerCase();
          const colorClass =
            typeColorMap[typeName] || "bg-slate-200 text-slate-700";

          return (
            <span
              key={t.type.name}
              className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wider shadow-xs ${colorClass}`}
            >
              {t.type.name}
            </span>
          );
        })}
      </div>

      <button
        onClick={() => onAdd(pokemon)}
        disabled={isAdded || (!isAdded && isTeamFull)}
        className={`mt-auto w-full py-2 px-3 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 ${
          isAdded
            ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
            : !isAdded && isTeamFull
              ? "bg-slate-100 text-slate-300 cursor-not-allowed"
              : "bg-red-600 text-white hover:bg-red-700 active:scale-98 shadow-sm shadow-red-500/20"
        }`}
      >
        {isAdded ? "In Team" : isTeamFull ? "Team Full" : "Add to Team"}
      </button>
    </div>
  );
}
