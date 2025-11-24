<script>
    import CardMovimiento from "./CardMovimiento.svelte";
    export let lista;
    export let titulo;
</script>


<h2>{ titulo }</h2>
{#if lista.length != 0}
    {#each lista as movimiento}
        <CardMovimiento
        nombre={movimiento.nombre}
        description={movimiento.efecto}
        poder={movimiento.potencia}
        precision={movimiento.precision}
        tipo={movimiento.tipo}
        id={movimiento.id}
        />
    {/each}
{:else}
<p>No hay movimientos</p>
{/if}

