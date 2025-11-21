<script>
    import "./card_style.css";
    import "./tipo_style.css";

    export let nombre;
    export let tipo;
    export let tipo_id;
    export let id;
    export let poder;
    export let precision;
    export let description;

    let tipoclase = `tipo-${tipo_id}`
</script>

<button
  onclick={goto(id)}
  class="card"
>
    <div class="detalle_main">
        <div class="nombre">{nombre}</div>
        <div class={tipoclase}>{tipo}</div>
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
        margin: 25px;
        border-radius: 8px;
        width: 100%;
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
