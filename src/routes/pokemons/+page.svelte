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
  $: selectedTipo = data.tipo || "";

  $: filteredPokemons = pokemons.filter(p => {
    if (!selectedTipo) return true;
    return p.tipos?.some(t => t.id == selectedTipo);
  });
</script>

<h1>Listado de Pokemons</h1>

<div class="filtros">
  <Search bind:query={searchQuery} placeholder="Buscar por nombre" />
  <DropdownFilter
    opciones={data.tipos ?? []}
    defaultText="Todos los tipos"
    targetParam="tipo"
  />
</div>

<Grid items={filteredPokemons} columns={4} let:item>
  <CardPokemon pokemon={item} />
</Grid>

<Pagination {currentPage} {lastPage} />


<style>
  .filtros {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    gap: 1rem;
  }
</style>