"use client";

import { useTeamStore } from "@/store/useTeamStore";
import { TrashBin, Shield } from "@gravity-ui/icons";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button, Drawer } from "@heroui/react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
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

export default function TeamModal({ isOpen, onClose }: Props) {
  const { team, removePokemon, totalBaseXp, clearTeam } = useTeamStore();
  const slots = Array.from({ length: 6 });

  return (
    <>
      <Drawer.Backdrop isOpen={isOpen} onOpenChange={onClose}>
        <Drawer.Content placement="bottom">
          <Drawer.Dialog className="fixed bottom-0 right-0 left-0 max-w-md mx-auto bg-white/85 border-2 border-glass-border">
            <Drawer.CloseTrigger className="bg-white/90 border-2 border-glass-border" />
            <Drawer.Handle />
            <Drawer.Header className="-space-y-3">
              <h2 className="font-luckiest text-lg font-black text-poke-blue drop-shadow-[1px_1px_0_#FFCB05] tracking-tight">
                Your Team Roster
              </h2>
              <p className="font-patrick text-xs text-slate-600 font-medium">
                {team.length} of 6 slots filled
              </p>
            </Drawer.Header>
            <Drawer.Body className="space-y-2.5">
              {slots.map((_, index) => {
                const member = team[index];

                if (!member) {
                  return (
                    <div
                      onClick={onClose}
                      key={`empty-slot-${index}`}
                      className="border-2 border-dashed border-slate-200 rounded-2xl p-4 flex items-center justify-center text-slate-400 bg-slate-50/50 h-18 transition-all hover:bg-slate-50 cursor-pointer"
                    >
                      <span className="font-patrick text-xs font-semibold tracking-wide flex items-center gap-1.5 text-slate-400">
                        <Shield /> Empty Slot {index + 1}
                      </span>
                    </div>
                  );
                }

                const imageSrc =
                  member.sprites.official_artwork ||
                  member.sprites.front_default;

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={member.id}
                    className="border-2 border-glass-border rounded-2xl p-2.5 flex items-center bg-glass drop-shadow-xs gap-3"
                  >
                    <div className="relative w-14 h-14 bg-poke-yellow/40 border-2 border-glass-border drop-shadow-lg rounded-xl flex items-center justify-center p-1 shrink-0">
                      <Image
                        src={imageSrc}
                        alt={member.name}
                        width={52}
                        height={52}
                        className="object-contain drop-shadow-sm"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-luckiest text-sm text-poke-blue capitalize truncate drop-shadow-[0.5px_0.5px_0_#FFCB05]">
                          {member.name}
                        </p>
                        <span className="block text-xs font-patrick text-slate-600 leading-tight">
                          ID {String(member.id).padStart(3, "0")}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="flex gap-1 my-2 flex-wrap justify-center items-center min-h-[22px]">
                          {member.types.map((t) => {
                            const typeName = t.type.name.toLowerCase();
                            const colorClass =
                              typeColorMap[typeName] ||
                              "bg-slate-200/80 border border-glass-border drop-shadow-sm text-slate-700";

                            return (
                              <span
                                key={t.type.name}
                                className={`font-patrick text-[9px] uppercase font-semibold px-2 py-0.5 rounded-full tracking-wider shadow-xs ${colorClass}`}
                              >
                                {t.type.name}
                              </span>
                            );
                          })}
                        </div>
                        <span className="font-luckiest text-slate-600 bg-white/85 border border-glass-border py-1 px-2 rounded-xl text-[12px] font-semibold">
                          {member.base_experience} XP
                        </span>
                      </div>
                    </div>

                    <Button
                      isIconOnly
                      size="sm"
                      onClick={() => removePokemon(member.id)}
                      className="drop-shadow-2xl focus-within:ring-0 bg-poke-red/80 border-2 border-glass-border"
                    >
                      <TrashBin></TrashBin>
                    </Button>
                  </motion.div>
                );
              })}

              <Button
                onClick={clearTeam}
                isDisabled={team.length < 1}
                className="w-full font-patrick text-xs font-bold text-poke-red hover:bg-red-50 rounded-xl px-2.5 h-8 border-2 bg-white/85 border-dashed border-slate-200"
              >
                <TrashBin></TrashBin>
                Clear All
              </Button>

              <div className="bg-white/85 border-2 border-glass-border rounded-2xl p-3 flex justify-between items-center shadow-xs">
                <div>
                  <p className="font-patrick text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Combined Experience
                  </p>
                  <motion.p
                    key={team.length}
                    initial={{ scale: 1 }}
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 0.2,
                      ease: "backOut",
                    }}
                    className="font-luckiest text-xl font-black text-poke-blue drop-shadow-[1px_1px_0_#FFCB05]"
                  >
                    {totalBaseXp.toLocaleString()}{" "}
                    <span className="text-xs font-bold text-slate-500">XP</span>
                  </motion.p>
                </div>
                <div className="text-right">
                  <span className="font-patrick text-xs font-bold px-2.5 py-1 rounded-full bg-poke-yellow/40 border border-poke-blue text-poke-blue">
                    {team.length} / 6 Active
                  </span>
                </div>
              </div>
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </>
  );
}
