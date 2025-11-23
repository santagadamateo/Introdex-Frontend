<script>
    import { enhance } from "$app/forms";
    import "../../../equipos.css";
    import CardIntegranteFull from "$lib/components/CardIntegranteFull.svelte";
    import Typeahead from "$lib/components/Typeahead.svelte";

    let { data } = $props();

    let editar = $state(false);

    // Estado para editar
    let integrante = $state({
        apodo: "",
        movimientos: [],
    });

    function agregarMovimiento() {
        integrante.movimientos.push(null);
    }

    function quitarMovimiento(i) {
        integrante.movimientos.splice(i, 1);
    }

    // Estado para agregar movimiento nuevo
    let movimientoSeleccionado = $state(null);
</script>


<div class="layout">
    <div class="left">
        <CardIntegranteFull integrante={data.integrante} />
    </div>
    
    <div class="right">
        <h2>Agregar Movimiento</h2>
        
        <form action="?/agregarMovimiento" method="POST" class="add-move-form">
            <label class="label-block">
                Buscar movimiento:
                <Typeahead
                endpoint="http://localhost:8000/api/movimientos"
                searchProperty="nombre_parcial"
                placeholder="Ej: 'Lanza llamas'"
                handleSelect={(m) => (movimientoSeleccionado = m)}
                />
            </label>
            
            {#if movimientoSeleccionado}
            <div class="preview">
                <strong>Movimiento seleccionado:</strong>
                <div class="preview-name">
                        {movimientoSeleccionado.nombre}
                    </div>
                </div>
            {/if}
            
            <input
            type="hidden"
            name="movimiento_id"
            value={movimientoSeleccionado ? movimientoSeleccionado.id : ""}
            />
                
            <button
            type="submit"
            class="editar-btn"
            disabled={!movimientoSeleccionado}
            >
            Agregar
        </button>
    </form>
</div>
</div>

<button class="editar-btn" onclick={(editar = !editar)}> ✏️</button>
{#if editar}
<form action="?/create" method="POST" class="form-crear">
    <label>
        Nuevo apodo: <input name="nuevo_apodo" autocomplete="off" />
    </label>
    <input
    type="hidden"
    name="movimientos"
            value={JSON.stringify(integrante.movimientos)}
        />
        <div>
            <h3>Movimientos:</h3>
            {#each integrante.movimientos as movimiento, index}
                <fieldset>
                    <legend>Monimiento {index + 1}</legend>
                    <Typeahead
                        endpoint="http://localhost:8000/api/movimientos/"
                        searchProperty="nombre_parcial"
                        placeholder="Elegir movimiento..."
                        handleSelect={(result) => {
                            integrante.movimientos[index] = result.id;
                        }}
                    />
                    <button
                        type="remove-btn"
                        onclick={() => quitarMovimiento(index)}
                    >
                        Quitar Movimiento
                    </button> <label for="Movimiento-id-{index}">Id:</label>
                    <input
                        id="Movimeinto-id-{index}"
                        type="number"
                        bind:value={integrante.movimientos[index]}
                        required
                        readonly
                    />
                </fieldset>
            {/each}
        </div>
        <button type="button" onclick={agregarMovimiento}>
            Agregar Movimiento
        </button> <button class="form-crear">Actualizar</button>
    </form>
{/if}
<style>
</style>
