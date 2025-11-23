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

  const getOfficialArtwork = (id) =>
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  // Tomamos solo los 3 primeros movimientos (nivel o máquina)
  const topMovimientos = [
    ...(pokemon.movimientos_nivel || []),
    ...(pokemon.movimientos_maquina || [])
  ].slice(0, 3);
</script>

<div class="card-detalle">
  {#if pokemon?.id}
    <img src={getOfficialArtwork(pokemon.id)} alt={pokemon.nombre} class="imagen" />
  {/if}

  <h2>{pokemon?.nombre ?? "Nombre Desconocido"} (# {pokemon?.id ?? "-"})</h2>

  <div class="tipos">
    {#each pokemon?.tipos ?? [] as t}
      <span class="tipo" style="background-color:{tipoColores[t?.nombre] || '#777'}">
        {t?.nombre ?? 'Desconocido'}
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

  <h3>Movimientos principales</h3>
  {#if topMovimientos.length > 0}
    <ul>
      {#each topMovimientos as m}
        <li>
          <strong>{m.nombre}</strong> ({m.tipo?.nombre ?? '-'}) - {m.categoria} - Pot: {m.potencia} - Prec: {m.precision}%
        </li>
      {/each}
    </ul>
  {:else}
    <p>No hay movimientos registrados</p>
  {/if}
</div>

<style>
.card-detalle {
  background: white;
  color: rgb(100, 97, 97);
  border-radius: 12px;
  padding: 1.5rem;
  max-width: 400px;
  margin: 0 auto;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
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
  padding: 0.3rem 0.6rem;
  border-radius: 8px;
  color: white;
  font-weight: bold;
  font-size: 0.85rem;
}

.stats {
  display: flex;
  justify-content: space-around;
  margin-bottom: 1rem;
  font-weight: 500;
}

h3 {
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  text-align: left;
  margin-bottom: 0.3rem;
}
</style>
