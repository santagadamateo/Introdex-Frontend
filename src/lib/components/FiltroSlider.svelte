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
<button class="search_button" onclick={filtarBst}>Filtrar</button>

<style>
    input {
    -webkit-appearance: none;
    width: 300px;
    height: 8px;
    background: #333;
    border-radius: 4px;
    outline: none;
    margin: 1rem 0;
    cursor: pointer;
    }

    input::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 20px;
    height: 20px;
    background: #00e676;
    border-radius: 50%;
    border: 2px solid #fff;
    transition: background 0.3s, transform 0.2s;
    }

    input::-webkit-slider-thumb:hover {
    background: #1aff88;
    transform: scale(1.2);
    }

    input:hover {
    background: #444;
    }
</style>
