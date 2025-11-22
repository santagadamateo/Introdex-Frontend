<script>
    import CardMovimiento from '$lib/components/CardMovimiento.svelte';
    import Pagination from '$lib/components/Pagination.svelte';
    import DropdownFilter from '$lib/components/DropdownFilter.svelte';
    let { data } = $props();
</script>

<h1>Base de Movimientos</h1>

<DropdownFilter
    defaultText="Todos los tipos"
    opciones={data.tipos}
    targetParam="tipo"
/>

<div class="lista">
    {#each data.movimientos as movimiento}
        <CardMovimiento
        nombre={movimiento.nombre}
        description={movimiento.efecto}
        poder={movimiento.potencia}
        precision={movimiento.precision}
        tipo={movimiento.tipo.nombre.toUpperCase()}
        />
    {/each}
</div>

<Pagination
    currentPage={data.page}
    pageSize={data.pageSize}
    lastPage={data.lastPage}
/>

<style>
    .lista {
        width: 65%;
        margin: 0 auto;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 2.25rem;   
    }
</style>
