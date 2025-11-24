<script>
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
</script>

<h1>Listado Pokemon</h1>

<div class="distribucion panel">
  <Search bind:query={searchQuery} placeholder="Buscar por nombre" />
  <DropdownFilter
    opciones={data.tipos ?? []}
    defaultText="Todos los tipos"
    targetParam="tipo"
  />
</div>

<div class="columna">
  <div class="distribucion lista">
    {#each pokemons as pokemon}
    <CardPokemon pokemon={pokemon} />
    {/each}
  </div>
</div>
<Pagination {currentPage} {lastPage} />
