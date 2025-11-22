<script>
    import ClickableCard from "$lib/components/ClickableCard.svelte";
    import "./app.css"
</script>

<h1>¡Bienvenido/a a GogoatDex!</h1>
<p>Explora el mundo de pokemon, consulta estadisticas detalladas, crea equipos personalizados y más.</p>

<div class="cards">
    <ClickableCard
        title = "Explorar Pokemon 🔍"
        description = "Descubre todos los Pokemones con nuestra búsqueda avanzada."
        href="/pokemons"
    ></ClickableCard>

    <ClickableCard
        title = "Gestionar el Dashboard de equipos 🚀"
        description = "Gestiona tus equipos, sus integrantes y sus movimentos."
        href="/equipos"
    ></ClickableCard>

    <ClickableCard
        title = "Descubrir movimientos ⚡"
        description = "Obtiene informacion actualizada de todos los movimientos."
        href="/movimientos"
    ></ClickableCard>
</div>
