import { PUBLIC_API_URL } from "$env/static/public";
import { error } from '@sveltejs/kit';

export async function load({ params }) {
    let url = new URL(`${PUBLIC_API_URL}/movimientos/${params.id}`)
    const response = await fetch(url);
    if (!response.ok) {
        error(response.status)
    }

    let movimiento = await response.json();

    return {
        movimiento
    };
}
