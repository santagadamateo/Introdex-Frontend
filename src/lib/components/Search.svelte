<script>
  import { goto } from "$app/navigation";
  import { page } from "$app/stores";

  export let query = "";
  export let placeholder = "Buscar...";

  function buscar() {
    const url = new URL($page.url);
    url.searchParams.set("nombre", query);
    url.searchParams.set("page", 0);
    goto(url.toString());
  }

  function limpiar() {
    const url = new URL($page.url);
    url.searchParams.delete("nombre");
    url.searchParams.set("page", 0);
    goto(url.toString());
    query = "";
  }

  function handleKeydown(event) {
    if (event.key === "Escape") limpiar();
    if (event.key === "Enter") buscar();
  }
</script>

<div class="search-container">
  <Typeahead
    {endpoint}
    {placeholder}
    bind:query
    {searchProperty}
    handleSelect={(item) => (query = item.nombre)}
  />
  <button type="button" on:click={buscar}>Buscar</button>
  <button type="button" on:click={limpiar}>Limpiar</button>
</div>

<style>
  .search-container {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }
</style>
