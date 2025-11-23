<script>
  import { onMount } from "svelte";
  import CardPokemonDetalle from "$lib/components/CardPokemonDetalle.svelte";
  import { page } from "$app/stores";
  import { mayusPrimera, normalizar } from "$lib/components/utils.js";
  import "../../tipo_style.css"
  import MovimientosMetodo from "$lib/components/MovimientosMetodo.svelte";
  import CardPokemon from "$lib/components/CardPokemon.svelte";
  export let data;

  /* Hay un problema con la recursion y es que el PokemonBasicPublic del
  endpoint no tiene las preevoluciones ni evoluciones cargadas
  
  Por ahora queda sin implementar

  function getRoot(pokemon) {
    if (!pokemon.preevolucion) {
      return pokemon
    }

    return getRoot(pokemon.preevolucion)
  }

  function buildEvolutionLine(pokemon) {
    let root = getRoot(pokemon)

    let linea = []
    _buildEvolutionLine(root, 0, linea)
    return linea
  }

  function _buildEvolutionLine(actual, i, linea) {
    linea[i] = linea[i] || []
    linea[i].push(actual)

    console.log(actual)
    for (let evolucion of actual.evoluciones) {
      _buildEvolutionLine(evolucion, i + 1, linea)
    }
  }*/

  const getOfficialArtwork = (id) =>
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  
  let pokemon = data.pokemon;
  console.log(pokemon.evoluciones)
  
  const labels = {
    ataque: "Ataque",
    defensa: "Defensa",
    puntos_de_golpe: "PS",
    ataque_especial: "Atq. Esp.",
    defensa_especial: "Def. Esp.",
    velocidad: "Velocidad",
  }

  const estadisticas = Object.entries(pokemon.estadisticas).map( ([key, value]) => (
    {
      nombre: labels[key],
      valor: value
    }
  ));

  console.log(Object.keys(pokemon))
</script>

<!-- Botón Volver -->
<div class="volver-container">
  <button class="btn-volver" on:click={() => history.back()}>
    ← Volver
  </button>
</div>

{#if pokemon}
<div class="distribucion panel">
  <div class="columna">
    <h1>{mayusPrimera(pokemon?.nombre ?? 'Pokemon')}</h1>
    <div>
      <img src={getOfficialArtwork(pokemon.id)} alt={pokemon.nombre} class="imagen" />
    </div>

    <table class="tableVertical">
        <tbody>
          <tr>
            <td class="tableTitle">Pokedex</td>
            <td>#{ pokemon.id }</td>
          </tr>
          <tr>
            <td class="tableTitle">Tipos</td>
            <td class="tipos">
              {#each pokemon?.tipos ?? [] as tipo}
                <span class="tipo tipo-{normalizar(tipo.nombre)}">{tipo.nombre}</span>
              {/each}
            </td>
          </tr>
          <tr>
            <td class="tableTitle">Peso</td>
            <td>{ pokemon.peso / 10 }kg</td>
          </tr>
          <tr>
            <td class="tableTitle">Altura</td>
            <td>{ pokemon.altura / 10 }m</td>
          </tr>
      </tbody>
      </table>
  </div>

  <div class="columna">
    <h2>Linea evolutiva</h2>
    {#if pokemon.evoluciones.length === 0}
    <p>{mayusPrimera(pokemon.nombre)} no tiene evoluciones.</p>
    {:else}
    {#each pokemon.evoluciones as evolucion}
    <CardPokemon pokemon={evolucion}/>
    {/each}
    {/if}
  </div>
</div>

<div class="columna">
  <h2>Stats base</h2>
  <div class="baseStats">
    <div>
      {#each estadisticas as estadistica}
        <div class="label stat">{estadistica.nombre}</div>
      {/each}
    </div>

    <div>
      {#each estadisticas as estadistica}
      <div class="baseStats">
          
        <div class="bar stat">
          <div class="relleno" style="width: {estadistica.valor * 100 / 255}%;"></div>
        </div>
        <div class="valor stat">{estadistica.valor}</div>
      </div>
      {/each}
    </div>
  </div>
</div>

<div class="distribucion panel">
  <MovimientosMetodo
  titulo="Movimientos por nivel"
  lista={pokemon.movimientos_nivel}
  />

  <MovimientosMetodo
  titulo="Movimientos máquina"
  lista={pokemon.movimientos_maquina}
  />

  <MovimientosMetodo
  titulo="Movimientos huevo"
  lista={pokemon.movimientos_huevo}
  />
</div>
{:else}
  <p>Cargando información del Pokémon...</p>
{/if}

<style>
.baseStats {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0px 10px;
}

.label {
  display: flex;
  justify-content: flex-end;
  padding: 2.5px 0px;
}

.valor {
  padding: 0px 10px;
}

.stat {
  margin: 5px 0px;
}

.columna {
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: center;
  justify-self: center;
}

.evoluciones {
  display: flex;
  justify-self: right;
}

.bar {
  width: 300px;
  height: 10px;
  background-color: gray;
  border-radius: 5px;
}

.relleno {
  background-color: white;
  height: 100%;
  border-radius: 5px;
}

.tipo {
  padding: 3px 15px;
  width: 100%;
}

.tipos {
  display: flex;
  justify-content: space-between;
}

h1 {
  text-align: center;
  margin-bottom: 1rem;
}

.volver-container {
  display: flex;
  justify-content: start;
  margin-bottom: 1rem;
  padding-left: 1rem;
}

.btn-volver {
  padding: 0.5rem 1rem;
  border: 1px solid #ccc;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.2s ease;
}

.btn-volver:hover {
  background-color: #f5f5f5;
}
</style>
