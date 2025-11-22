<script>
    import { goto } from "$app/navigation";
    import { page } from "$app/stores";

    import "./card_style.css"
    export let opciones;
    export let defaultText;
    export let targetParam;
    let seleccion = defaultText;
    let abierto = false;

    function goToPage(opcion) {
        seleccion = opcion.nombre
        abierto = false;

        const url = new URL($page.url)
        url.searchParams.set(targetParam, opcion.id)
        url.searchParams.set('page', 0)
        goto(url.toString());
    }
    
    function resetFiltro(){
        seleccion = defaultText
        abierto = false;

        const url = new URL($page.url)
        url.searchParams.delete(targetParam)
        url.searchParams.set('page', 0)
        goto(url.toString());
    }
</script>

<div class="dropdown">
    <button class="card" onclick={() => abierto = !abierto}>
        {seleccion}
    </button>

    {#if abierto}
        <button class="card" onclick={resetFiltro}>
            {defaultText}
        </button>

        <div class="dropdown">
            {#each opciones as item}
                <button class="card" onclick={() => goToPage(item)}>
                    {item.nombre}
                </button>
            {/each}
            </div>
    {/if}
</div>
