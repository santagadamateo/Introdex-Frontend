<script>
    import "../../app.css"
    let { data } = $props();
</script>

<h1>{ data.movimiento.nombre }</h1>

<div class="distribucion panel">
    <div class="columna">
        <h2>Informacion</h2>
        <table class="tableElement">
                <tbody>
                <tr>
                    <td class="title">Tipo</td>
                    <td>{ data.movimiento.tipo }</td>
                </tr>
                <tr>
                    <td class="title">Categoria</td>
                    <td>{ data.movimiento.categoria }</td>
                </tr>
                <tr>
                    <td class="title">Potencia</td>
                    <td>{ data.movimiento.potencia }</td>
                </tr>
                <tr>
                    <td class="title">Precision</td>
                    <td>{ data.movimiento.precision }</td>
                </tr>
                <tr>
                    <td class="title">PP</td>
                    <td>{ data.movimiento.usos }</td>
                </tr>
                </tbody>
            </table>
    </div>

    <div class="columna">
        <div class="panelNombre">Filtrar por tipo</div>
        <DropdownFilter
            defaultText="Todos los tipos"
            opciones={data.tipos}
            targetParam="tipo"
        />
    </div>
</div>

<div class="distribucion">
    <div class="panel">
        <div class="columna">
            
            
        </div>
        
        <div class="columna">
            <h2>Efecto</h2>
            <p>{ data.movimiento.efecto }</p>
        </div>
    </div>

    <h2>Aprendido por nivel</h2>
    <h2>Aprendido por máquina</h2>
    <h2>Aprendido por huevo</h2>
</div>

<style>
    .tableElement {
        font-size: 18px;
        width: 30%;
    }

    .tableElement td{
        padding: 0px 9px;
    }

    .title {
        text-align: right;
        color: gray;
        font-size: 17px;
    }

    h2 {
        width: 50%;
    }

    p {
        width: 30%;
    }
    
</style>
