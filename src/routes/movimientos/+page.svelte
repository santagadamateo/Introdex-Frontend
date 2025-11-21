<script>
  import CardMovimiento from '$lib/components/CardMovimiento.svelte';

    let { data } = $props();
</script>

<h1>Base de Movimientos</h1>

<div class="center_panel">
    <div class="lista">
        {#each data.movimientos as movimiento}
            <CardMovimiento
            nombre={movimiento.nombre}
            description={movimiento.efecto}
            poder={movimiento.potencia}
            precision={movimiento.precision}
            tipo={movimiento.tipo.nombre.toUpperCase()}
            >
            </CardMovimiento>
        {/each}
    </div>
</div>

<style>
    .lista {
        width: 50%;
        margin: 0 auto;
        display: grid;
        grid-template-columns: repeat(3, 33%);
        gap: 25px;   
    }

    .center_panel {
        display: flex;
    }
</style>
