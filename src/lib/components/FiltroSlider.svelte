<script>
    import { goto } from "$app/navigation";
    import { page } from "$app/stores";
    export let targetParam;

    export let min_stat_base = 0;
    function filtarBst() {
        const url = new URL($page.url);
        url.searchParams.set(targetParam, min_stat_base);
        url.searchParams.set("page", 0);
        goto(url.toString());
    }
</script>

<input type="range" min="0" max="700" bind:value={min_stat_base}/> 
<button onclick={filtarBst}>Filtrar</button>
