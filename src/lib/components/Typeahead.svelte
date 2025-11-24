<script>
  import { PUBLIC_API_URL } from "$env/static/public";
  import { onDestroy } from "svelte";

  export let endpoint = "";
  export let searchProperty = "nombre_parcial";
  export let placeholder = "Buscar...";
  export let row = (item) => item.nombre;
  export let minQueryLength = 2;
  export let debounceTime = 300;
  export let query = "";
  export let handleSelect = (item) => {};

  let results = [];
  let showDropdown = false;
  let timeout;

  function onInput() {
    clearTimeout(timeout);
    if (query.length < minQueryLength) {
      results = [];
      showDropdown = false;
      return;
    }
    timeout = setTimeout(fetchResults, debounceTime);
  }

  async function fetchResults() {
    if (!endpoint) return;

    const url = new URL(`${PUBLIC_API_URL}/${endpoint}`);
    url.searchParams.set(searchProperty, query);

    const response = await fetch(url.toString(), {
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      console.error("Error fetching typeahead:", response.status);
      return;
    }

    results = await response.json();
    showDropdown = results.length > 0;
  }

  function selectResult(result) {
    query = result.nombre;
    showDropdown = false;
    handleSelect(result);
  }

  function handleBlur() {
    setTimeout(() => (showDropdown = false), 150);
  }

  onDestroy(() => clearTimeout(timeout));
</script>

<div class="typeahead-container">
  <input
    class="typeahead-input"
    type="text"
    bind:value={query}
    on:input={onInput}
    on:blur={handleBlur}
    {placeholder}
    autocomplete="off"
  />

  {#if showDropdown}
    <div class="dropdown">
      {#each results as result}
        <div
          class="dropdown-item"
          role="button"
          tabindex="0"
          on:mousedown|preventDefault={() => selectResult(result)}
        >
          {@html row(result)}
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  input {
    flex: 1;
    max-width: 250px;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 16px;
  }

  .typeahead-container {
    position: relative;
    width: 300px;
  }

  .typeahead-input {
    width: 100%;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 16px;
  }

  .dropdown {
    position: absolute;
    width: 100%;
    max-height: 200px;
    overflow-y: auto;
    border: 1px solid #ccc;
    border-top: none;
    border-radius: 0 0 4px 4px;
    background: #1a1a1a;
    z-index: 1000;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  }

  .dropdown-item {
    padding: 8px;
    cursor: pointer;
  }

  .dropdown-item:hover {
    background: #f5f5f5;
    color: #1a1a1a;
  }
</style>
