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
</script>

<a href={`/pokemons/${pokemon?.id}`} sveltekit:prefetch class="card">
  {#if pokemon?.imagen}
    <img src={pokemon.imagen} alt={pokemon?.nombre ?? 'Pokemon'} class="imagen" />
  {/if}

  <h3>{pokemon?.nombre ?? 'Nombre Desconocido'}</h3>
  <small># {pokemon?.id ?? '-'}</small>

  <div class="tipos">
    {#each pokemon?.tipos ?? [] as t}
      <span class="tipo" style="background-color:{tipoColores[t?.nombre] || '#777'}">
        {t?.nombre ?? 'Desconocido'}
      </span>
    {/each}
  </div>

  {#if pokemon?.estadisticas}
  <div class="stats">
    <div>HP: {pokemon.estadisticas.puntos_de_golpe ?? '-'}</div>
    <div>ATQ: {pokemon.estadisticas.ataque ?? '-'}</div>
    <div>DEF: {pokemon.estadisticas.defensa ?? '-'}</div>
    <div>VEL: {pokemon.estadisticas.velocidad ?? '-'}</div>
  </div>
  {/if}
</a>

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
}
.card:hover {
  transform: translateY(-4px);
}
.imagen {
  width: 100%;
  object-fit: contain;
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
  font-size: 0.8rem;
  font-weight: bold;
}
.stats {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
}
</style>
