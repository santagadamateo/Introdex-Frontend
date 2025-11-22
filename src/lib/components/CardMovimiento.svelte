<script>
    import { goto } from "$app/navigation";
    import "./card_style.css";
    import "./tipo_style.css";

    export let nombre;
    export let tipo;
    export let id;
    export let poder;
    export let precision;
    export let description;

    function normalizar(str) {
        return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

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
        width: 31%;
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

    .tipo {
        font-size: 14px;
        text-shadow: 0px 2px 7px rgba(0, 0, 0, 0.6);

        padding: 10px;
        border-radius: 10px;
        width: 75px;
        box-shadow: 0px 2px 7px rgba(0, 0, 0, 0.6);
    }
</style>
