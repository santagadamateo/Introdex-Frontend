<script>
    import { goto } from "$app/navigation";
    import { mayusPrimera } from "./utils";
    import "../../routes/app.css"
    
    export let pokemon;
</script>

<button onclick={goto(`/pokemons/${pokemon.id}`)} class="row card">
    <div>{mayusPrimera(pokemon.nombre)}</div>
    <img src={ pokemon.imagen } alt="Imagen de { pokemon.nombre }" width="50">
</button>

<style>
    .row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        padding: 1rem;
    }

    img {
    image-rendering: pixelated;
}

</style>
