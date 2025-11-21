<script>
    export let equipo;
    // Por si en el futuro querés agregar colores o estilos según cantidad de integrantes.
    const maxIntegrantes = 6;
</script>

<a href={`/equipos/${equipo.id}`} class="card">
    <h2>{equipo.nombre}</h2>

    <span class="count">
        Integrantes: {equipo.cant_integrantes}/{maxIntegrantes}
    </span>
</a>

<style>
    .card {
        display: block;
        text-decoration: none;
        color: inherit;
        background: rgb(255, 255, 255);
        border-radius: 12px;
        padding: 1rem;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
        cursor: pointer;
        transition: transform 0.2s ease;
        text-align: center;
    }
    .card:hover {
        transform: translateY(-4px);
    }

    .count {
        font-weight: bold;
    }
</style>
