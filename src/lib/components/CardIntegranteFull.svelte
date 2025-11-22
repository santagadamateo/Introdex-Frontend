<script>
  export let integrante;

  import "./card1.css";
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
    Hada: "#D685AD",
  };
</script>

<div class="integrante-card">

  <!-- Sección Pokémon -->
  <div class="pokemon-section">
    <img
      src={integrante.pokemon?.imagen}
      alt="Imagen Pokémon"
      class="imagen"
    />

    <div class="poke-data">
      <h2>{integrante.pokemon?.nombre}</h2>
      <p class="poke-id"># {integrante.pokemon?.id}</p>

      <div class="tipos">
        {#each integrante.pokemon?.tipos ?? [] as t}
          <span
            class="tipo"
            style="background-color:{tipoColores[t?.nombre] || '#777'}"
          >
            {t?.nombre}
          </span>
        {/each}
      </div>
    </div>
  </div>

  <!-- Sección Apodo -->
  <div class="section">
    <h3>Apodo</h3>
    <p>{integrante.apodo}</p>
  </div>

  <!-- Sección Movimientos -->
  <div class="section">
    <h3>Movimientos</h3>

    {#if integrante.movimientos.length === 0}
      <p class="no-movs">Sin movimientos</p>
    {:else}
      <div class="movimientos-grid">
        {#each integrante.movimientos as m}
          <div class="movimiento-card">
            <h3>{m.nombre}</h3>

            <div class="mov-prop"><strong>Tipo:</strong> {m.tipo?.nombre}</div>
            <div class="mov-prop"><strong>Categoría:</strong> {m.categoria}</div>
            <div class="mov-prop"><strong>Potencia:</strong> {m.potencia ?? "-"}</div>
            <div class="mov-prop"><strong>Precisión:</strong> {m.precision ?? "-"}</div>
            <div class="mov-prop"><strong>Usos:</strong> {m.usos ?? "-"}</div>

            <p class="mov-efecto">{m.efecto}</p>
          </div>
        {/each}
      </div>
    {/if}
  </div>

</div>

<style>
  .integrante-card {
    width: 100%;
    max-width: 650px;
    margin: auto;
    padding: 1.5rem;
    border-radius: 16px;
    background-color: #1a1a1a;
    box-shadow: 0 4px 16px rgba(0,0,0,0.15);
  }

  /* Sección Pokémon */
  .pokemon-section {
    display: flex;
    gap: 1.2rem;
    align-items: center;
    margin-bottom: 1rem;
  }

  .imagen {
    width: 160px;
    height: 160px;
    object-fit: contain;
  }

  .poke-data h2 {
    margin: 0;
  }

  .poke-id {
    color: #666;
    font-size: 0.9rem;
  }

  .tipos {
    display: flex;
    gap: 0.5rem;
    margin-top: 0.4rem;
  }

  .tipo {
    padding: 0.3rem 0.6rem;
    border-radius: 8px;
    color: white;
    font-weight: bold;
    font-size: 0.85rem;
  }

  /* Secciones */
  .section {
    margin-top: 1.2rem;
  }

  .section h3 {
    margin-bottom: 0.4rem;
  }

  /* Movimientos */
  .no-movs {
    color: #555;
  }

  .movimientos-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 1rem;
  }

  .movimiento-card {
    padding: 0.8rem;
    border-radius: 10px;
    background-color: #1a1a1a;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  }

  .movimiento-card h4 {
    margin: 0;
    margin-bottom: 0.5rem;
  }

  .mov-prop {
    font-size: 0.9rem;
    margin-bottom: 0.2rem;
  }

  .mov-efecto {
    margin-top: 0.4rem;
    font-size: 0.85rem;
  }
</style>
