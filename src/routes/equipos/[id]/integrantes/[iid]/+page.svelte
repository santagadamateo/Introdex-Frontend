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

    // Verificar limites
    let movimientosCompletos = $derived(data.integrante.movimientos?.length >= 4);
    let movimientosEditCompletos = $derived(integrante.movimientos.length >= 4);
    </script>


<div class="layout">
    <div class="left">
        <CardIntegranteFull integrante={data.integrante} />
    </div>
    
    <div class="right">
        <h2>Agregar Movimiento</h2>
        {#if movimientosCompletos}
            <div class="limite-alerta">⚠ Este Pokémon ya tiene 4 movimientos (límite máximo)</div>
        {:else}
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
        {/if}
    </div>
</div>

<button class="editar-btn" onclick={(editar = !editar)}> ✏</button>
{#if editar}
<form action="?/update" method="POST" class="form-crear">
    <label>
        Nuevo apodo: <input name="apodo" autocomplete="off" />
    </label>
    <input
    type="hidden"
    name="movimientos"
            value={JSON.stringify(integrante.movimientos)}
        />
        <div>
            <h3>Movimientos:</h3>
            {#if movimientosEditCompletos}
                <div class="limite-alerta">⚠ Límite de 4 movimientos alcanzado</div>
            {/if}
            {#each integrante.movimientos as movimiento, index}
                <fieldset>
                    <legend>Movimiento {index + 1}</legend>
                    <Typeahead
                        endpoint="http://localhost:8000/api/movimientos/"
                        searchProperty="nombre_parcial"
                        placeholder="Elegir movimiento..."
                        handleSelect={(result) => {
                            integrante.movimientos[index] = result.id;
                        }}
                        required
                    />
                    <button type="button" onclick={() => quitarMovimiento(index)} class="remove-btn">❌</button>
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
            {#if !movimientosEditCompletos}
                <button type="button" onclick={agregarMovimiento} class="add-btn">Agregar Movimiento</button>
            {:else}
                <div class="form-deshabilitado">No se pueden agregar más movimientos</div>
            {/if}
        </div>
        <button class="form-crear" disabled={integrante.movimientos.some(m => !m)}>Actualizar</button>
    </form>
{/if}

<style>
    .limite-alerta {
        background: #ff9800;
        color: white;
        padding: 10px;
        border-radius: 4px;
        margin-bottom: 15px;
        text-align: center;
        font-weight: bold;
    }

    .form-deshabilitado {
        background: #f5f5f5;
        padding: 10px;
        border-radius: 4px;
        text-align: center;
        color: #666;
        border: 1px solid #ddd;
        margin: 10px 0;
    }

    .add-btn {
        background: #4caf50;
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 4px;
        cursor: pointer;
        margin: 10px 0;
    }

    .add-btn:hover {
        background: #45a049;
    }

    .remove-btn {
        background: #f44336;
        color: white;
        border: none;
        padding: 8px 12px;
        border-radius: 4px;
        cursor: pointer;
        margin: 5px;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
    }

    .remove-btn:hover {
        background: #da190b;
    }

    button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }

    .preview {
        background: #e8f5e8;
        padding: 10px;
        border-radius: 4px;
        margin: 10px 0;
        border-left: 4px solid #4caf50;
    }

    .preview-name {
        font-weight: bold;
        color: #2e7d32;
    }
</style>
