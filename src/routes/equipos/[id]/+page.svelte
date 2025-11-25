<script>
    import { enhance } from "$app/forms";
    import CardIntegrante from "$lib/components/CardIntegrante.svelte";
    import "../equipos.css";
    import Typeahead from "../../../lib/components/Typeahead.svelte";

    let { data, form } = $props();
    let editar = $state(false);
    let mensajeExito = $state("");
    let mensajeError = $state("");

    $effect(() => {
        if (form) {
            if (form.success) {
                if (form.action === 'editar') {
                    mensajeExito = '✅ Nombre del equipo actualizado con éxito';
                    editar = false;
                } else if (form.action === 'create') {
                    mensajeExito = '✅ Integrante agregado con éxito';
                } else if (form.action === 'eliminar') {
                    mensajeExito = '✅ Integrante eliminado con éxito';
                }
                
                mensajeError = "";
                setTimeout(() => mensajeExito = "", 3000);
            } else if (form.error) {
                mensajeError = form.error;
                mensajeExito = "";
                setTimeout(() => mensajeError = "", 5000);
            }
        }
    });

    let pokemon_id = $state(0);
    let pokemon_seleccionado = $state(null);

    function seleccionarPokemon(p) {
        pokemon_id = p.id;
        pokemon_seleccionado = p;
    }

    let equipoCompleto = $derived(data.equipo.integrantes?.length >= 6);
</script>

{#if mensajeExito}
    <div class="banner-exito">{mensajeExito}</div>
{/if}

{#if mensajeError}
    <div class="banner-error">❌ {mensajeError}</div>
{/if}

<button class="editar-btn" onclick={() => editar = !editar}> ✏️</button>

<h1>{data.equipo.nombre}</h1>

{#if equipoCompleto}
    <div class="limite-alerta">
        ⚠️ Este equipo ya tiene 6 integrantes (límite máximo)
    </div>
{/if}

<div class="grid">
    {#each data.equipo.integrantes as i}
        <div class="card-wrapper">
            <a href="/equipos/{data.equipo.id}/integrantes/{i.id}">
                <CardIntegrante integrante={i} />
            </a>
            <form method="POST" action="?/eliminar" use:enhance class="remove-form">
                <input type="hidden" name="id_integrante" value={i.id} />
                <input type="hidden" name="id_equipo" value={data.equipo.id} />
                <button class="remove-btn">X</button>
            </form>
        </div>
    {/each}
</div>

<div class="seccion-agregar">
    {#if equipoCompleto}
        <div class="form-deshabilitado">
            <p class="max-integrantes-msg">No se pueden agregar más integrantes - Equipo completo</p>
            {#if pokemon_seleccionado}
                <div class="preview-pokemon">
                    Pokémon en selección: <strong>{pokemon_seleccionado.nombre}</strong>
                    (#{pokemon_seleccionado.id})
                    <br>
                    <small>Elimina un integrante para poder agregar este Pokémon</small>
                </div>
            {/if}
        </div>
    {:else}
        {#if pokemon_seleccionado}
            <div class="preview-pokemon activo">
                ✅ Pokémon seleccionado: <strong>{pokemon_seleccionado.nombre}</strong>
                (#{pokemon_seleccionado.id})
            </div>
        {/if}

        <form
            method="POST"
            action="?/create"
            use:enhance={() => {
                mostrarBannerIntegranteCreado();
            }}
            class="form-crear"
        >
            <label>
                Apodo (opcional):
                <input name="apodo" autocomplete="off" placeholder="Dejar vacío para usar nombre original" />
            </label>

            <input type="hidden" name="pokemon_id" bind:value={pokemon_id} />
            <input type="hidden" name="id_equipo" value={data.equipo.id} />
            
            <button class="form-crear" disabled={!pokemon_seleccionado}>
                {pokemon_seleccionado ? 
                    `Agregar ${pokemon_seleccionado.nombre} al equipo` : 
                    'Selecciona un Pokémon primero'}
            </button>
        </form>

        <Typeahead
            endpoint="pokemon/"
            searchProperty="nombre_parcial"
            placeholder="Buscar Pokémon para agregar..."
            row={(p) => `(${p.id}) ${p.nombre}`}
            handleSelect={seleccionarPokemon}
        />
    {/if}
</div>

{#if editar}
<div class="seccion-editar">
    <form action="?/editar" method="POST" use:enhance class="form-crear">
        <label>
            Nuevo nombre del equipo:
            <input name="nuevo_nombre" autocomplete="off" value={data.equipo.nombre} required />
        </label>
        <button class="form-crear">Actualizar nombre</button>
    </form>
</div>
{/if}

<style>
    .preview-pokemon {
        background: #222;
        border-left: 4px solid #4caf50;
        padding: 10px;
        margin-bottom: 10px;
        color: #ddd;
        border-radius: 4px;
        font-size: 0.9rem;
    }

    .preview-pokemon.activo {
        background: #1a331a;
        border-left-color: #81c784;
    }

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
        background: #4e4d4d;
        padding: 15px;
        border-radius: 4px;
        text-align: center;
        color: #666;
        border: 1px solid #ddd;
    }

    .max-integrantes-msg {
        color: white;
    }

    .form-deshabilitado .preview-pokemon {
        background: #333;
        border-left-color: #ff9800;
        margin-top: 10px;
    }

    button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }

    .banner-exito {
        background: #4caf50;
        color: white;
        padding: 10px;
        border-radius: 4px;
        margin-bottom: 15px;
        text-align: center;
    }

    .seccion-agregar {
        margin: 20px 0;
        padding: 20px;
        background: rgb(44, 43, 43);
        border-radius: 8px;
    }

    .seccion-editar {
        margin: 20px 0;
        padding: 20px;
        background: rgb(44, 43, 43);
        border-radius: 8px;
    }
</style>
