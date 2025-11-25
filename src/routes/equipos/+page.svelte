<script>
    let { data, form } = $props();
    import { enhance } from "$app/forms";
    import "./equipos.css";

    import CardEquipo from "$lib/components/CardEquipo.svelte";

    let exito = $state(false);
    let mensajeError = $state("");
    
    $effect(() => {
        if (form) {
            if (form.success) {
                exito = true;
                mensajeError = "";
                setTimeout(() => exito = false, 3000);
            } else if (form.error) {
                mensajeError = form.error;
                exito = false;
                setTimeout(() => mensajeError = "", 5000);
            }
        }
    });
</script>

{#if exito}
    <div class="banner-exito">✅ Equipo creado con éxito</div>
{/if}

{#if mensajeError}
    <div class="banner-error">❌ {mensajeError}</div>
{/if}

<h1>Equipos</h1>

<div class="grid">
    {#each data.equipos as equipo}
        <div class="card-wrapper">
            <CardEquipo {equipo} />
            <form method="POST" action="?/eliminar" use:enhance class="remove-form">
                <input type="hidden" name="id" value={equipo.id} />
                <button class="remove-btn">X</button>
            </form>
        </div>
    {/each}
</div>

<form method="POST" action="?/create" use:enhance class="form-crear">
    <label>
        Nombre:
        <input name="nombre" autocomplete="off" required />
    </label>
    <button>Crear Equipo</button>
</form>