<script>
  import { page } from "$app/stores";
  import { goto } from "$app/navigation";

  export let currentPage = 0;
  export let lastPage = false;

  function goToPage(newPage) {
    // Clonamos los parámetros actuales
    const params = new URLSearchParams($page.url.searchParams);
    params.set("page", newPage);

    // Navegamos a la nueva URL y forzamos recarga de load
    goto(`?${params.toString()}`, { invalidateAll: true });
  }

  function nextPage() {
    goToPage(currentPage + 1);
  }

  function prevPage() {
    if (currentPage > 0) goToPage(currentPage - 1);
  }
</script>

<div class="pagination">
  {#if currentPage > 0}
    <button on:click={prevPage}>← Anterior</button>
  {/if}

  <span>Página {currentPage + 1}</span>

  {#if !lastPage}
    <button on:click={nextPage}>Siguiente →</button>
  {/if}
</div>

<style>
  .pagination {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 1rem 0;
    justify-content: center;
  }
  button {
    padding: 0.5rem 1rem;
    border: 1px solid #ccc;
    background: white;
    cursor: pointer;
    border-radius: 4px;
  }
  button:hover {
    background-color: #f5f5f5;
  }
  span {
    font-weight: 500;
  }
</style>
