import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPokemonList } from "@/services/pokeApi";
import { Pokemon } from "@/types/pokemon";

export function usePokemonInfinite() {
  const query = useInfiniteQuery<Pokemon[], Error>({
    queryKey: ["pokemons"],
    queryFn: ({ pageParam }) => fetchPokemonList(Number(pageParam), 20),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < 20) {
        return undefined;
      }
      return allPages.length * 20;
    },
  });

  const pokemons: Pokemon[] = query.data
    ? query.data.pages.flatMap((page) => page)
    : [];

  return {
    ...query,
    pokemons,
  };
}
