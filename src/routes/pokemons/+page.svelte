<script>
  import FiltroSlider from "$lib/components/FiltroSlider.svelte";
  import Grid from "$lib/components/Grid.svelte";
  import CardPokemon from "$lib/components/CardPokemon.svelte";
  import Search from "$lib/components/Search.svelte";
  import Pagination from "$lib/components/Pagination.svelte";
  import DropdownFilter from "$lib/components/DropdownFilter.svelte";

  export let data;

  $: pokemons = data.pokemons ?? [];
  $: currentPage = data.page ?? 0;
  $: lastPage = data.lastPage ?? true;
  $: searchQuery = data.search || "";

  let min_stat_base = 0;
</script>

<h1>Listado Pokemon</h1>

<div class="distribucion panel">
  <div class="panelNombre">
    <div class="panelNombre">Stats base mínimo: {min_stat_base}</div>
    <FiltroSlider
    targetParam="base_stat"
    bind:min_stat_base
    />
  </div>

  <div class="panelNombre">
    <div class="panelNombre">Buscar por Nombre</div>
    <Search bind:query={searchQuery} 
    placeholder="Buscar Pokemon por nombre" 
    endpoint="pokemon/"/>
  </div>

  <div class="panelNombre">
    <div class="panelNombre">Filtrar por tipo</div>
    <DropdownFilter
      opciones={data.tipos ?? []}
      defaultText="Todos los tipos"
      targetParam="tipo"
    />
  </div>
</div>

<div class="columna">
  <div class="distribucion lista">
    {#each pokemons as pokemon}
    <CardPokemon pokemon={pokemon} />
    {/each}
  </div>
</div>
<Pagination {currentPage} {lastPage} />
