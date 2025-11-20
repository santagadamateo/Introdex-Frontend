<script>
  export let data;
  const pokemon = data.pokemon;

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
</script>

<h1>{pokemon.nombre} (# {pokemon.id})</h1>

<div class="detalle-container">
  <div class="col-left">
    <img src={pokemon.imagen || pokemon.sprite} alt={pokemon.nombre} class="pokemon-img" />

    <div class="tipos">
      {#each pokemon.tipos ?? [] as t}
        <span class="tipo" style="background-color:{tipoColores[t.nombre] || '#777'}">{t.nombre}</span>
      {/each}
    </div>

    <h3>Estadísticas Base</h3>
    <div class="stats">
      <div>HP: {pokemon.estadisticas?.puntos_de_golpe ?? '-'}</div>
      <div>ATQ: {pokemon.estadisticas?.ataque ?? '-'}</div>
      <div>DEF: {pokemon.estadisticas?.defensa ?? '-'}</div>
      <div>VEL: {pokemon.estadisticas?.velocidad ?? '-'}</div>
    </div>
  </div>

  <div class="col-right">
    <h3>Cadena Evolutiva</h3>
    <div class="evoluciones">
      {#each pokemon.evoluciones ?? [] as evo}
        <img src={evo.imagen || evo.sprite} alt={evo.nombre} class="evo-img" />
      {/each}
    </div>

    <h3>Movimientos</h3>
    <div class="movimientos">
      {#each pokemon.movimientos ?? [] as m}
        <div class="movimiento-card">
          <div class="mov-nombre">{m.nombre}</div>
          <span class="mov-tipo" style="background-color:{tipoColores[m.tipo] || '#777'}">{m.tipo}</span>
          <div class="mov-stats">
            Poder: {m.power ?? "-"} | Precisión: {m.accuracy ?? "-"}
          </div>
        </div>
      {/each}
      {#if !pokemon.movimientos?.length}
        <div>No hay movimientos registrados</div>
      {/if}
    </div>
  </div>
</div>

<style>
  .detalle-container {
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
  }

  .col-left,
  .col-right {
    flex: 1 1 300px;
  }

  .pokemon-img {
    width: 100%;
    max-width: 250px;
  }

  .tipos {
    display: flex;
    gap: 0.5rem;
    margin: 0.5rem 0;
  }

  .tipo {
    padding: 0.2rem 0.5rem;
    border-radius: 8px;
    color: white;
    font-weight: bold;
    font-size: 0.8rem;
  }

  .stats {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    margin-top: 0.5rem;
  }

  .evoluciones {
    display: flex;
    gap: 0.25rem;
    flex-wrap: wrap;
    margin-bottom: 1rem;
  }
  .evo-img {
    width: 50px;
    height: 50px;
    object-fit: contain;
  }

  .movimientos {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  .movimiento-card {
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 8px;
    background: #f9f9f9;
  }
  .mov-nombre {
    font-weight: bold;
  }
  .mov-tipo {
    padding: 0.2rem 0.4rem;
    border-radius: 6px;
    color: white;
    font-size: 0.75rem;
    margin-left: 0.5rem;
  }
  .mov-stats {
    font-size: 0.75rem;
    margin-top: 0.25rem;
    color: #555;
  }
</style>
