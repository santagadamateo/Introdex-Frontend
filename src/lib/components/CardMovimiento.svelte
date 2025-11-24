<script>
    import { goto } from "$app/navigation";
    import "./card_style.css";
    import "../../routes/tipo_style.css";
    import { normalizar } from "./utils.js"
    
    export let nombre;
    export let tipo;
    export let id;
    export let poder;
    export let precision;
    export let description;

    poder = poder ? poder : "-";
    precision = precision ? precision : "-"

    $: tipoclase = `tipo-${normalizar(tipo.nombre)}`
</script>

<button
  onclick={goto(`/movimientos/${id}`)}
  class="card"
>
    <div class="detalle_main">
        <div class="nombre">{nombre}</div>
        <div class="tipo {tipoclase}">{tipo.nombre.toUpperCase()}</div>
    </div>
    <div class="detalle_grupo">
        <div class="detalle"> 
            <div class="detalle_title">Potencia:</div>
            <div class="detalle_number">{poder}</div>
        </div>
        <div class="detalle">
            <div class="detalle_title">Presicion:</div>
            <div class="detalle_number">{precision}</div>
        </div>
    </div>
    <div class="description">{description}</div>
</button>

<style>
    .card {
        width: 370px;
    }

    .nombre {
        font-size: 18px;
        display: flex;
        justify-content: left;
    }

    .detalle_main {
        display: flex;
        justify-content: space-between;
    }

    .detalle_grupo {
        display: flex;
        justify-content: space-around;
    }

    .detalle {
        border: 1px solid #333;
        padding: 15px;
        border-radius: 8px;
        width: 50%;
        margin-top: 10px;
        margin-bottom: 10px;
    }

    .detalle_title {
        font-size: 15px;
        color: gray;
        display: flex;
        justify-content: center;
    }

    .detalle_number {
        font-size: 18px;
        display: flex;
        justify-content: center;
    }
</style>
