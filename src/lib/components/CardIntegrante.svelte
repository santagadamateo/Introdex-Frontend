<script>
  export let integrante;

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

  const getArtwork = (url) => url ?? "";
</script>

<div class="card">
  <img src={getArtwork(integrante.pokemon?.imagen)} class="imagen" alt="Imagen de pokemon"/>

  <h3>{integrante.pokemon?.nombre ?? "Pokémon"}</h3>
  <small># {integrante.pokemon?.id}</small>

  <p><strong>Apodo:</strong> {integrante.apodo}</p>

  <div class="tipos">
    {#each integrante.pokemon?.tipos ?? [] as t}
      <span class="tipo" style="background-color:{tipoColores[t?.nombre] || '#777'}">
        {t?.nombre}
      </span>
    {/each}
  </div>

  <div class="movs">
    <strong>Movimientos:</strong>
    {#if integrante.movimientos.length === 0}
      <div>Sin movimientos</div>
    {:else}
      <ul>
        {#each integrante.movimientos as m}
          <li>{m.nombre}</li>
        {/each}
      </ul>
    {/if}
  </div>
</div>

<style>
.card {
  display: block;
  text-decoration: none;
  color: inherit;
  background: white;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  transition: transform 0.2s ease;
  text-align: center;
}
.imagen {
  width: 150px;
  height: 150px;
  object-fit: contain;
}
.tipos {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin: 0.5rem 0;
}
.tipo {
  padding: 0.2rem 0.5rem;
  border-radius: 8px;
  color: white;
  font-weight: bold;
}
.movs {
  margin-top: 0.5rem;
  font-size: 0.9rem;
}
ul {
  list-style: none;
  padding: 0;
  margin: 0.3rem 0;
}
</style>
