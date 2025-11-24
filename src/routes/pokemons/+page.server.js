import { PUBLIC_API_URL } from "$env/static/public";

/** @type {import('./$types').PageServerLoad} */
export async function load({ url, fetch }) {
  const search = url.searchParams.get("nombre") || "";
  const tipoStr = url.searchParams.get("tipo") || "";
  const page = parseInt(url.searchParams.get("page") || "0", 10);
  const pageSize = 12;
  const offset = page * pageSize;
  const tipo = tipoStr ? Number(tipoStr) : undefined;

  let apiUrl = `${PUBLIC_API_URL}/pokemon?limit=${pageSize}&offset=${offset}`;
  if (search) apiUrl += `&nombre_parcial=${encodeURIComponent(search)}`;
  if (tipo) apiUrl += `&tipo=${tipo}`;

  const res = await fetch(apiUrl);
  if (!res.ok) throw new Error("Error fetching pokemons");
  const pokemons = await res.json();

  const tiposRes = await fetch(`${PUBLIC_API_URL}/tipo`);
  const tipos = tiposRes.ok ? await tiposRes.json() : [];

  return {
    pokemons,
    tipos,
    search,
    tipo: tipoStr,
    page,
    lastPage: pokemons.length < pageSize
  };
}
