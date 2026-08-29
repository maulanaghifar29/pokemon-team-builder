import {
  Pokemon,
  PokemonListResponse,
  PokeApiDetailResponse,
} from "@/types/pokemon";

const BASE_URL = "https://pokeapi.co/api/v2";

export const fetchPokemonList = async (
  offset: number = 0,
  limit: number = 20,
): Promise<Pokemon[]> => {
  const response = await fetch(
    `${BASE_URL}/pokemon?offset=${offset}&limit=${limit}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon list");
  }

  const data: PokemonListResponse = await response.json();

  const detailedPokemons = await Promise.all(
    data.results.map(async (pokemon) => {
      const detailResponse = await fetch(pokemon.url);
      if (!detailResponse.ok) {
        throw new Error(`Failed to fetch detail of ${pokemon.name}`);
      }
      return detailResponse.json() as Promise<PokeApiDetailResponse>;
    }),
  );

  return detailedPokemons.map((p) => ({
    id: p.id,
    name: p.name,
    sprites: {
      front_default: p.sprites.front_default,
      official_artwork:
        p.sprites.other?.["official-artwork"]?.front_default ||
        p.sprites.front_default,
      animated: p.sprites.other?.showdown?.front_default,
    },
    types: p.types,
    base_experience: p.base_experience || 0,
    height: p.height,
    weight: p.weight,
    stats: p.stats || [],
    cries: p.cries,
  }));
};
