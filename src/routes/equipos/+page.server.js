import { error } from '@sveltejs/kit';

export async function load() {
    let url = new URL('http://localhost:8000/api/equipo/')
    const response = await fetch(url);
    if (!response.ok) {
        error(`Response status: ${response.status}`);
    }

    let equipos = await response.json();

    return {
        equipos: equipos
    };
}

export const actions = {
    create: async ({ cookies, request }) => {
        const data = await request.formData();

        let url = new URL('http://localhost:8000/api/equipo/')
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre: data.get("nombre") })
        });

        if (!response.ok) {
            error(`Response status: ${response.status}`);
        }
    },
    eliminar: async ({ request }) => {
        const data = await request.formData();

        let url = new URL(`http://localhost:8000/api/equipo/${data.get('id')}`)

        const response = await fetch(url, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        });
        if (!response.ok) {
            error(response.status, 'Algo falló');
        }
    },

}
