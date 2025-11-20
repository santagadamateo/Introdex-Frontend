import { PUBLIC_API_URL } from "$env/static/public";

export async function load({ params, fetch }) {
  const id = params.id;

  const res = await fetch(`${PUBLIC_API_URL}/pokemon/${id}`);
  if (!res.ok) throw new Error("Error fetching pokemon");

  const pokemon = await res.json();

  return {
    pokemon
  };
}
