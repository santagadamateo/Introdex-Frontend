<script>
    import { enhance } from "$app/forms";
    import CardIntegrante from "$lib/components/CardIntegrante.svelte";
    import "../equipos.css";
    import Typeahead from "../../../lib/components/Typeahead.svelte";
    import CardEquipo from "$lib/components/CardEquipo.svelte";
    let { data } = $props();
    let editar = $state(false);

    let exito = $state(false);
    function mostrarBannerIntegranteCreado() {
        exito = true;
        setTimeout(() => {
            exito = false;
        }, 3000);
    }

    let pokemon_id = $state(0);
    let pokemon_seleccionado = $state(null);

    function seleccionarPokemon(p) {
        pokemon_id = p.id;
        pokemon_seleccionado = p;
    }
</script>

{#if exito}
    <div class="banner-exito">✅ Integrante creado con éxito</div>
{/if}
<button class="editar-btn" onclick={(editar = !editar)}> ✏️</button>

<h1>{data.equipo.nombre}</h1>

<div class="grid">
    {#each data.equipo.integrantes as i}
        <div class="card-wrapper">
            <a href="/equipos/{data.equipo.id}/integrantes/{i.id}">
                <CardIntegrante integrante={i} />
            </a>
            <form method="POST" action="?/eliminar" class="remove-form">
                <input type="hidden" name="id_integrante" value={i.id} />
                <input type="hidden" name="id_equipo" value={data.equipo.id} />
                <button class="remove-btn">X</button>
            </form>
        </div>
    {/each}
</div>
<div class="grid">
    <form
        method="POST"
        action="?/create"
        use:enhance={() => {
            mostrarBannerIntegranteCreado();
        }}
        class="form-crear"
    >
        <label>
            Apodo:
            <input name="apodo" autocomplete="off" />
        </label>

        <input type="hidden" name="pokemon_id" bind:value={pokemon_id} />

        <input type="hidden" name="id_equipo" value={data.equipo.id} />
        <button class="form-crear">Crear Integrante</button>
    </form>
    {#if editar}
        <form action="?/editar" method="POST" class="form-crear">
            <label>
                Nuevo Nombre:
                <input name="nuevo_nombre" autocomplete="off" />
            </label>
            <button class="form-crear">Actualizar</button>
        </form>
    {/if}
</div>
{#if pokemon_seleccionado}
    <div class="preview-pokemon">
        Pokemon Seleccionado: <strong>{pokemon_seleccionado.nombre}</strong>
        (#{pokemon_seleccionado.id})
    </div>
{/if}

<Typeahead
    endpoint="http://localhost:8000/api/pokemon/"
    searchProperty="nombre_parcial"
    placeholder="Buscar Pokémon..."
    row={(p) => `(${p.id}) ${p.nombre}`}
    handleSelect={seleccionarPokemon}
/>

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
</style>
