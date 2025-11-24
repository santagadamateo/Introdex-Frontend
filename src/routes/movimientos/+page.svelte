<script>
    import CardMovimiento from '$lib/components/CardMovimiento.svelte';
    import Pagination from '$lib/components/Pagination.svelte';
    import DropdownFilter from '$lib/components/DropdownFilter.svelte';
    import Search from '$lib/components/Search.svelte';
    import { page } from '$app/stores';
    import { enhance } from '$app/forms';
    import "../app.css"

    let { data } = $props();
    let tipoSeleccionado = $state(null);
    let searchTerm = $state('');
    $effect(() => {
        tipoSeleccionado = $page.url.searchParams.get('tipo');
        searchTerm = $page.url.searchParams.get('search') || '';
    })
</script>

<h1>Base de Movimientos</h1>

<div class="distribucion panel">
    <div>
        <div class="panelNombre">Buscar por nombre</div>
        <Search 
        placeholder="Buscar Movimiento por nombre" 
        endpoint="movimientos/"/>
    </div>

    <div>
        <div class="panelNombre">Filtrar por tipo</div>
        <DropdownFilter
            defaultText="Todos los tipos"
            opciones={data.tipos}
            targetParam="tipo"
        />
    </div>
</div>

<div class="distribucion lista">
    {#each data.movimientos as movimiento}
        <CardMovimiento
        nombre={movimiento.nombre}
        description={movimiento.efecto}
        poder={movimiento.potencia}
        precision={movimiento.precision}
        tipo={movimiento.tipo}
        id={movimiento.id}
        />
    {/each}
</div>

<Pagination
    currentPage={data.page}
    pageSize={data.pageSize}
    lastPage={data.lastPage}
/>
