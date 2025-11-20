<script>
  import Grid from "$lib/components/Grid.svelte";
  import CardPokemon from "$lib/components/CardPokemon.svelte";
  import Search from "$lib/components/Search.svelte";
  import Pagination from "$lib/components/Pagination.svelte";

  export let data;

  // Variables reactivas: se actualizan cuando cambia data
  $: pokemons = data.pokemons ?? [];
  $: currentPage = data.page ?? 0;
  $: lastPage = data.lastPage ?? true;
  $: searchQuery = data.search || "";
  $: selectedTipo = data.tipo || "";

  // Filtrado local opcional por tipo
  $: filteredPokemons = pokemons.filter(p => {
    if (!selectedTipo) return true;
    return p.tipos?.some(t => t.id == selectedTipo);
  });
</script>

<h1>Listado de Pokemons</h1>

<div class="filtros">
  <Search bind:query={searchQuery} placeholder="Buscar por nombre" />
  <select bind:value={selectedTipo}>
    <option value="">Todos los tipos</option>
    {#each data.tipos ?? [] as t}
      <option value={t.id}>{t.nombre}</option>
    {/each}
  </select>
</div>

<Grid items={filteredPokemons} columns={4} let:item>
  <CardPokemon pokemon={item} />
</Grid>

<Pagination {currentPage} {lastPage} />
