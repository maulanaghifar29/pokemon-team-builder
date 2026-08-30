"use client";

import Image from "next/image";
import { Pokemon } from "@/types/pokemon";
import { Button } from "@heroui/react";
import { Plus, LockFill, TrashBin } from "@gravity-ui/icons";

interface Props {
  pokemon: Pokemon;
  onAdd: (pokemon: Pokemon) => void;
  onDelete: (id: number) => void;
  isAdded: boolean;
  isTeamFull: boolean;
  isAnimated: boolean;
  onToggleAnimation: () => void;
}

const typeColorMap: Record<string, string> = {
  grass:
    "bg-emerald-500/80 border border-glass-border drop-shadow-sm text-white",
  poison:
    "bg-purple-500/80 border border-glass-border drop-shadow-sm text-white",
  fire: "bg-orange-500/80 border border-glass-border drop-shadow-sm text-white",
  water: "bg-blue-500/80 border border-glass-border drop-shadow-sm text-white",
  bug: "bg-lime-600/80 border border-glass-border drop-shadow-sm text-white",
  normal:
    "bg-stone-400/80 border border-glass-border drop-shadow-sm text-white",
  electric:
    "bg-amber-400/80 border border-glass-border drop-shadow-sm text-stone-900",
  ground:
    "bg-amber-700/80 border border-glass-border drop-shadow-sm text-white",
  fairy: "bg-pink-400/80 border border-glass-border drop-shadow-sm text-white",
  fighting:
    "bg-red-700/80 border border-glass-border drop-shadow-sm text-white",
  psychic:
    "bg-rose-500/80 border border-glass-border drop-shadow-sm text-white",
  rock: "bg-yellow-800/80 border border-glass-border drop-shadow-sm text-white",
  ghost:
    "bg-indigo-700/80 border border-glass-border drop-shadow-sm text-white",
  ice: "bg-cyan-400/80 border border-glass-border drop-shadow-sm text-stone-900",
  dragon:
    "bg-violet-700/80 border border-glass-border drop-shadow-sm text-white",
  dark: "bg-stone-800/80 border border-glass-border drop-shadow-sm text-white",
  steel: "bg-slate-400/80 border border-glass-border drop-shadow-sm text-white",
  flying: "bg-sky-400/80 border border-glass-border drop-shadow-sm text-white",
};

export default function PokemonCard({
  pokemon,
  onAdd,
  onDelete,
  isAdded,
  isTeamFull,
  isAnimated,
  onToggleAnimation,
}: Props) {
  const playCry = () => {
    if (pokemon.cries?.latest) {
      const audio = new Audio(pokemon.cries.latest);
      audio.volume = 0.4;
      audio.play().catch(() => {});
    }
  };

  const handleImageClick = () => {
    if (!isAnimated) {
      playCry();
    }
    onToggleAnimation();
  };

  const defaultImage =
    pokemon.sprites.official_artwork || pokemon.sprites.front_default;
  const animatedImage = pokemon.sprites.animated || defaultImage;
  const currentImage = isAnimated ? animatedImage : defaultImage;

  const hp = pokemon.stats.find((s) => s.stat.name === "hp")?.base_stat || 0;
  const attack =
    pokemon.stats.find((s) => s.stat.name === "attack")?.base_stat || 0;
  const defense =
    pokemon.stats.find((s) => s.stat.name === "defense")?.base_stat || 0;
  const speed =
    pokemon.stats.find((s) => s.stat.name === "speed")?.base_stat || 0;

  const handleClick = () => {
    switch (true) {
      case isAdded:
        onDelete(pokemon.id);
        if (isAnimated) onToggleAnimation();
        break;

      case !isTeamFull:
        onAdd(pokemon);
        if (!isAnimated) handleImageClick();
        break;
    }
  };

  return (
    <div className="relative rounded-2xl border-2 border-glass-border bg-glass p-3 drop-shadow-md">
      <div
        onClick={handleImageClick}
        className="relative h-28 -mt-2 -mb-2 flex items-center justify-center cursor-pointer select-none"
      >
        <div className="absolute inset-0 flex items-center justify-center translate-x-10 -translate-y-4">
          <Image
            src={currentImage}
            alt={pokemon.name}
            width={140}
            height={140}
            unoptimized={isAnimated}
            className={`object-contain drop-shadow-md transition-all duration-300 ${
              isAnimated
                ? "w-36 h-36 scale-110 [image-rendering:pixelated]"
                : "w-32 h-32 group-hover:scale-105"
            }`}
            loading="lazy"
          />
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="space-y-0">
          <span className="block text-xs font-patrick text-slate-600 leading-tight">
            ID {String(pokemon.id).padStart(3, "0")}
          </span>
          <h3 className="font-luckiest text-poke-blue drop-shadow-[1px_1px_0_#FFCB05] tracking-tight truncate w-full">
            {pokemon.name}
          </h3>
        </div>
        <span className="font-luckiest text-slate-600 bg-white/40 border border-glass-border py-1 px-2 rounded-xl text-[12px] font-semibold">
          {pokemon.base_experience} XP
        </span>
      </div>

      <div className="font-patrick grid grid-cols-2 gap-1.5 bg-white/40 border border-glass-border rounded-xl p-2 mb-2 text-[10px]">
        <div className="flex justify-between items-center">
          <span className="font-bold text-slate-400">HP</span>
          <span className="font-bold text-slate-700">{hp}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-bold text-slate-400">ATK</span>
          <span className="font-bold text-slate-700">{attack}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-bold text-slate-400">DEF</span>
          <span className="font-bold text-slate-700">{defense}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-bold text-slate-400">SPD</span>
          <span className="font-bold text-slate-700">{speed}</span>
        </div>
      </div>

      <div className="font-patrick flex justify-between items-center">
        <div className="flex gap-1 my-2 flex-wrap justify-center items-center min-h-[22px]">
          {pokemon.types.map((t) => {
            const typeName = t.type.name.toLowerCase();
            const colorClass =
              typeColorMap[typeName] ||
              "bg-slate-200/80 border border-glass-border drop-shadow-sm text-slate-700";

            return (
              <span
                key={t.type.name}
                className={`text-[9px] uppercase font-semibold px-2 py-0.5 rounded-full tracking-wider shadow-xs ${colorClass}`}
              >
                {t.type.name}
              </span>
            );
          })}
        </div>

        <div>
          <Button
            onClick={() => handleClick()}
            isDisabled={isTeamFull && !isAdded}
            isIconOnly
            className={` drop-shadow-2xl focus-within:ring-0 ${
              isAdded
                ? "bg-poke-red/80 border-2 border-glass-border"
                : "bg-white/40 border-2 border-glass-border"
            }`}
          >
            {isAdded ? (
              <TrashBin className=" font-bold"></TrashBin>
            ) : isTeamFull ? (
              <LockFill className="text-slate-500 font-bold"></LockFill>
            ) : (
              <Plus className="text-poke-blue font-bold"></Plus>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
