<script>
    export let equipo;
    const maxIntegrantes = 6;
    import "./card1.css"
</script>

<a href={`/equipos/${equipo.id}`} class="card_equipo">
    <h2>{equipo.nombre}</h2>

    <span class="count">
        Integrantes: {equipo.cant_integrantes}/{maxIntegrantes}
    </span>
</a>

<style>


    .count {
        font-weight: bold;
    }
</style>
