<script>
  import { onMount } from "svelte";
  import CardPokemonDetalle from "$lib/components/CardPokemonDetalle.svelte";
  import { page } from "$app/stores";

  export let data;

  let pokemon = data.pokemon;
</script>

<!-- Botón Volver -->
<div class="volver-container">
  <button class="btn-volver" on:click={() => history.back()}>
    ← Volver
  </button>
</div>

<h1>Detalle de {pokemon?.nombre ?? 'Pokemon'}</h1>

{#if pokemon}
  <CardPokemonDetalle {pokemon} />
{:else}
  <p>Cargando información del Pokémon...</p>
{/if}

<style>
h1 {
  text-align: center;
  margin-bottom: 1rem;
}

.volver-container {
  display: flex;
  justify-content: start;
  margin-bottom: 1rem;
  padding-left: 1rem;
}

.btn-volver {
  padding: 0.5rem 1rem;
  border: 1px solid #ccc;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.2s ease;
}

.btn-volver:hover {
  background-color: #f5f5f5;
}
</style>
