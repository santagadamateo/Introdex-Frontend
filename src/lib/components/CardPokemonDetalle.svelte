<script>
  export let pokemon;

  const tipoColores = {
    Normal: "#A8A77A",
    Fuego: "#EE8130",
    Agua: "#6390F0",
    Planta: "#7AC74C",
    Eléctrico: "#F7D02C",
    Hielo: "#96D9D6",
    Lucha: "#C22E28",
    Veneno: "#A33EA1",
    Tierra: "#E2BF65",
    Volador: "#A98FF3",
    Psíquico: "#F95587",
    Bicho: "#A6B91A",
    Roca: "#B6A136",
    Fantasma: "#735797",
    Dragón: "#6F35FC",
    Siniestro: "#705746",
    Acero: "#B7B7CE",
    Hada: "#D685AD"
  };

  // Tomamos solo los 3 primeros movimientos de nivel
  $: movimientosPrincipales = pokemon?.movimientos_nivel?.slice(0, 3) || [];
</script>

<div class="card-detalle">
  {#if pokemon?.imagen}
    <img src={pokemon.imagen} alt={pokemon?.nombre} class="imagen" />
  {/if}

  <h2>{pokemon?.nombre ?? 'Desconocido'} (# {pokemon?.id ?? '-'})</h2>

  <div class="tipos">
    {#each pokemon?.tipos ?? [] as t}
      <span class="tipo" style="background-color:{tipoColores[t?.nombre] || '#777'}">
        {t?.nombre}
      </span>
    {/each}
  </div>

  {#if pokemon?.estadisticas}
    <div class="stats">
      <div>HP: {pokemon.estadisticas.puntos_de_golpe}</div>
      <div>ATQ: {pokemon.estadisticas.ataque}</div>
      <div>DEF: {pokemon.estadisticas.defensa}</div>
      <div>VEL: {pokemon.estadisticas.velocidad}</div>
    </div>
  {/if}

  <h3>Movimientos Principales</h3>
  {#if movimientosPrincipales.length > 0}
    <ul>
      {#each movimientosPrincipales as m}
        <li>
          <strong>{m.nombre}</strong> ({m.tipo.nombre}) - {m.categoria}, Pot: {m.potencia}, Prec: {m.precision}%
        </li>
      {/each}
    </ul>
  {:else}
    <p>No hay movimientos registrados</p>
  {/if}
</div>

<style>
.card-detalle {
  max-width: 500px;
  margin: 0 auto;
  padding: 1rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.15);
  text-align: center;
}
.imagen {
  width: 200px;
  height: 200px;
  object-fit: contain;
  margin-bottom: 1rem;
}
.tipos {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.tipo {
  padding: 0.2rem 0.5rem;
  border-radius: 8px;
  color: white;
  font-weight: bold;
}
.stats {
  display: flex;
  justify-content: space-around;
  margin-bottom: 1rem;
}
ul {
  list-style: none;
  padding: 0;
}
li {
  margin-bottom: 0.5rem;
}
</style>
