import { PUBLIC_API_URL } from "$env/static/public";

/** @type {import('./$types').PageServerLoad} */
export async function load({ params }) {
  const id = params.id;

  // Traemos el Pokémon completo desde el backend
  const res = await fetch(`${PUBLIC_API_URL}/pokemon/${id}`);
  if (!res.ok) throw new Error("Error fetching Pokémon");

  const pokemon = await res.json();

  // Inicializar arrays vacíos si vienen undefined
  pokemon.evoluciones = pokemon.evoluciones ?? [];
  pokemon.movimientos = pokemon.movimientos ?? [];

  return { pokemon };
}
