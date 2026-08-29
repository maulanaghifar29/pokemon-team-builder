"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence } from "framer-motion";
import SplashScreen from "@/components/shared/SplashScreen";
import Header from "@/components/shared/Header";
import PokemonList from "@/components/pokemon/PokemonList";
// import StickyFooter from "@/components/shared/StickyFooter";
// import TeamModal from "@/components/shared/TeamModal";
import { useTeamStore } from "@/store/useTeamStore";

const emptySubscribe = () => () => {};

export default function Home() {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const [showSplash, setShowSplash] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { team } = useTeamStore();

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isModalOpen]);

  if (!isMounted) {
    return (
      <main className="min-h-screen bg-slate-950 flex items-center justify-center">
        <SplashScreen onFinish={() => setShowSplash(false)} />
      </main>
    );
  }

  return (
    <main className="pt-16 relative min-h-screen max-w-md mx-auto overflow-x-hidden bg- bg-poke-yellow/15">
      <AnimatePresence>
        {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      </AnimatePresence>

      <Header />
      <PokemonList />
      {/* <StickyFooter
        teamCount={team.length}
        onOpenModal={() => setIsModalOpen(true)}
      />
      <TeamModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} /> */}
    </main>
  );
}
