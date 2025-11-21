<script>
    import CardIntegrante from "$lib/components/CardIntegrante.svelte";
    let { data } = $props();
    import "../equipos.css";
    let exito = $state(false);
    function mostrarBannerIntegranteCreado() {
        exito = true;
        setTimeout(() => {
            exito = false;
        }, 3000);
    }
</script>

{#if exito}
    <div class="banner-exito">✅ Integrante creado con éxito</div>
{/if}

<h1>{data.equipo.nombre}</h1>

<div class="grid">
    {#each data.equipo.integrantes as i}
        <div class="card-wrapper">
            <CardIntegrante integrante={i} />
            <form method="POST" action="?/eliminar" class="remove-form">
                <input type="hidden" name="id_integrante" value={i.id} />
                <input type="hidden" name="id_equipo" value={data.equipo.id} />
                <button class="remove-btn">X</button>
            </form>
        </div>
    {/each}
</div>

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
    <label>
        Pokemon_id:
        <input name="pokemon_id" autocomplete="off" min="1" required/>
    </label>
    <input type="hidden" name="id_equipo" value={data.equipo.id} />
    <button>Crear Integrante</button>
</form>
