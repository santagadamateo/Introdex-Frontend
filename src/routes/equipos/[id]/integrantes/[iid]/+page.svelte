<script>
    import { enhance } from "$app/forms";
    import "../../../equipos.css";
    import CardIntegranteFull from "$lib/components/CardIntegranteFull.svelte";
    import Typeahead from "$lib/components/Typeahead.svelte";
    let { data } = $props();
    let editar = $state(false);

    let movimientoSeleccionado = $state(null);
    let integrante = $state({
        apodo: "",
        movimientos: [],
    });
    function agregarMovimiento() {
        integrante.movimientos.push(null);
    }
    function quitarMovimiento(index) {
        integrante.movimientos.splice(index, 1);
    }
</script>

<button class="editar-btn" onclick={(editar = !editar)}> ✏️</button>

{#if editar}
    <form action="?/create" method="POST" class="form-crear">
        <label>
            Nuevo apodo:
            <input name="nuevo_apodo" autocomplete="off" />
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
                    </button>
                    <label for="Movimiento-id-{index}">Id:</label>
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
        </button>
        <button class="form-crear">Actualizar</button>
    </form>
{/if}

<div class="layout">
    <!-- Izquierda: tarjeta -->
    <div class="left">
        <CardIntegranteFull integrante={data.integrante} />
    </div>

    <!-- Derecha: formulario de agregar movimiento -->
    <div class="right">
        <h2>Agregar Movimiento</h2>

        <form action="?/agregarMovimiento" method="POST">
            <label>
                Buscar movimiento:
                <Typeahead 
                    endpoint="http://localhost:8000/api/movimientos"
                    searchProperty="nombre_parcial"
                    placeholder="Ej: 'Lanza llamas'"
                    handleSelect={(m) => movimientoSeleccionado = m.id}
                />
            </label>

            <!-- Campo oculto con el id final -->
            <input type="hidden" name="movimiento_id" value={movimientoSeleccionado} />

            <button type="submit" class="editar-btn" disabled={!movimientoSeleccionado}>
                Agregar
            </button>
        </form>
    </div>
</div>

<style>


</style>

