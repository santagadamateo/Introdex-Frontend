import { PUBLIC_API_URL } from "$env/static/public";
import { error } from "@sveltejs/kit";

export async function load( { url } ) {
    const page = parseInt(url.searchParams.get('page') || '0');
    const tipo = parseInt(url.searchParams.get('tipo'));
    const nombre = url.searchParams.get('nombre');


    const pageSize = 20;
    const offset = page * pageSize;

    let urlAPI = new URL(`${PUBLIC_API_URL}/movimientos/`);
    urlAPI.searchParams.set('limit', pageSize.toString() );
    urlAPI.searchParams.set('offset', offset.toString() );
    if (tipo) urlAPI.searchParams.set('tipo', tipo.toString() );
    if (nombre) urlAPI.searchParams.set('nombre_parcial', nombre.toString() );

    const response = await fetch(urlAPI)
    if (!response.ok) {
        error(`Response status: ${response.status}`);
    }
    const movimientos = await response.json();
    const lastPage = movimientos.length != pageSize;


    urlAPI = new URL(`${PUBLIC_API_URL}/tipo/`);
    const tiposResponse = await fetch(urlAPI)
    if (!tiposResponse.ok) {
        error(`Response status: ${tiposResponse.status}`);
    }
    const tipos = await tiposResponse.json();

    return {
        movimientos,
        page,
        pageSize,
        lastPage,
        tipos,
    };
}
