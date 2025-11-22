<script>
    import "../../app.css"
    import "../../tipo_style.css"
    import { normalizar } from "../../../lib/components/utils.js"
    import ListedPokemon from "$lib/components/ListedPokemon.svelte";
    
    let { data } = $props();

    let tipoclase = `tipo-${normalizar(data.movimiento.tipo.nombre)}`
    
</script>

<h1>{ data.movimiento.nombre }</h1>

<div class="distribucion panel">
    <div>
        <h2>Informacion</h2>
        <table class="tableVertical">
                <tbody>
                <tr>
                    <td class="tableTitle">Tipo</td>
                    <td class="tipo {tipoclase}">{ data.movimiento.tipo.nombre }</td>
                </tr>
                <tr>
                    <td class="tableTitle">Categoria</td>
                    <td>{ data.movimiento.categoria }</td>
                </tr>
                <tr>
                    <td class="tableTitle">Potencia</td>
                    <td>{ data.movimiento.potencia ? data.movimiento.potencia : "-" }</td>
                </tr>
                <tr>
                    <td class="tableTitle">Precision</td>
                    <td>{ data.movimiento.precision ? data.movimiento.precision : "-"}</td>
                </tr>
                <tr>
                    <td class="tableTitle">PP</td>
                    <td>{ data.movimiento.usos }</td>
                </tr>
                </tbody>
            </table>
    </div>

    <div class="columna">
        <h2>Efecto</h2>
        <p>{ data.movimiento.efecto }</p>
    </div>

</div>
    
<div class="distribucion panel">
    <div>
        <h2>Aprendido por nivel</h2>
        {#each data.movimiento.pokemon_por_nivel as pokemon}
            <ListedPokemon
            pokemon={ pokemon }
            />
        {/each}
    </div>
    <div>
        <h2>Aprendido por máquina</h2>
        {#each data.movimiento.pokemon_por_maquina as pokemon}
            <ListedPokemon
            pokemon={ pokemon }
            />
        {/each}
    </div>
    <div>
        <h2>Aprendido por huevo</h2>
        {#each data.movimiento.pokemon_por_huevo as pokemon}
            <ListedPokemon
            pokemon={ pokemon }
            />
        {/each}
    </div>
</div>

<style>
    
</style>
