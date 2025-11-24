<script>
  import { PUBLIC_API_URL } from "$env/static/public";
  import { goto } from "$app/navigation";
  import { page } from "$app/stores";
  import Typeahead from "./Typeahead.svelte";

  export let query = "";
  export let placeholder = "Buscar...";
  export let searchProperty = "nombre";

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
  <input
    type="text"
    bind:value={query}
    {placeholder}
    autocomplete="off"
    on:keydown={handleKeydown}
  />
  <Typeahead 
  endpoint="pokemon/"
  {placeholder}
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
  input {
    flex: 1;
    max-width: 200px;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 16px;
  }
  button {
    background-color: rgba(51, 51, 51, 0.05);
    border: 1px solid #ccc;
    border-radius: 8px;
    color: #ffffff;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    padding: 10px 12px;
    transition: background 0.2s;
  }
  button:hover {
    background-color: #f5f5f5;
    color: #1a1a1a;
  }
</style>
