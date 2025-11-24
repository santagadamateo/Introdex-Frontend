<script>
  import { goto, invalidateAll } from "$app/navigation";
  import { mayusPrimera, normalizar } from "$lib/components/utils.js";
  import "../../routes/tipo_style.css"
  export let pokemon;

  const getOfficialArtwork = (id) =>
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  
  function goToPage(){
    goto(`/pokemons/${pokemon?.id}`, { invalidateAll: true });
  }
</script>

<button onclick={goToPage} class="card">
  {#if pokemon?.id}
    <img
      src={getOfficialArtwork(pokemon.id)}
      alt={pokemon?.nombre ?? "Pokemon"}
      class="imagen"
    />
  {/if}

  <h3>{mayusPrimera(pokemon?.nombre ?? 'Nombre Desconocido')}</h3>
  <small># {pokemon?.id ?? '-'}</small>

  <div class="tipos">
    {#each pokemon?.tipos ?? [] as t}
      <span
        class="tipo tipo-{normalizar(t.nombre)}">
        {t?.nombre ?? "Desconocido"}
      </span>
    {/each}
  </div>
</button>

<style>
  .card {
    display: block;
    text-decoration: none;
    color: white;
    background-color: #1a1a1a;
    border-radius: 12px;
    padding: 1rem;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    cursor: pointer;
    transition: transform 0.2s ease;
    text-align: center;
    width: 200px;
  }
  .card:hover {
    transform: translateY(-4px);
  }
  .imagen {
    width: 150px;
    height: 150px;
    object-fit: contain;
    margin-bottom: 0.5rem;
  }

  .tipos {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    margin: 0.5rem 0;
  }

  .tipo {
    padding: 0.2rem 0.5rem;
    border-radius: 8px;
    color: white;
    font-size: 0.8rem;
    font-weight: bold;
  }
</style>
