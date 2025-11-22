<script>
    let { data } = $props();
    import { enhance } from "$app/forms";
    import "./equipos.css";

    import CardEquipo from "$lib/components/CardEquipo.svelte";

    let exito = $state(false);
    function mostrarBannerEquipoCreado() {
        exito = true;
        setTimeout(() => {
            exito = false;
        }, 3000);
    }
</script>

{#if exito}
    <div class="banner-exito">✅ Equipo creado con éxito</div>
{/if}

<h1>Equipos</h1>

<div class="grid">
    {#each data.equipos as equipo}
        <div class="card-wrapper">
            <CardEquipo {equipo} />
            <form method="POST" action="?/eliminar" class="remove-form">
                <input type="hidden" name="id" value={equipo.id} />
                <button class="remove-btn">X</button>
            </form>
        </div>
    {/each}
</div>

<form
    method="POST"
    action="?/create"
    use:enhance={() => {
        mostrarBannerEquipoCreado();
    }}
    class="form-crear"
>
    <label>
        Nombre:
        <input name="nombre" autocomplete="off" />
    </label>
    <button>Crear Equipo</button>
</form>

<style>


</style>
