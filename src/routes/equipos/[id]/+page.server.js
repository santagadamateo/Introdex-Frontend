import { error } from '@sveltejs/kit';

export async function load({ params }) {
    let url = new URL(`http://localhost:8000/api/equipo/${params.id}`)
    const response = await fetch(url);
    if (!response.ok) {
        error(response.status)
    }

    let equipo = await response.json();

    return {
        equipo
    };
}

export const actions = {
    create: async ({ cookies, request }) => {
        const data = await request.formData();

        let url = new URL(`http://localhost:8000/api/equipo/${data.get('id_equipo')}/integrantes`)
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pokemon_id: data.get("pokemon_id"), apodo: data.get("apodo") })
        });

        if (!response.ok) {
            error(`Response status: ${response.status}`);
        }
    },
    eliminar: async ({ request }) => {
        const data = await request.formData();

        let url = new URL(`http://localhost:8000/api/equipo/${data.get('id_equipo')}/integrantes/${data.get('id_integrante')}`)

        const response = await fetch(url, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        });
        if (!response.ok) {
            error(response.status, 'Algo falló');
        }
    },
    editar: async ({ request, params}) => {
        const data = await request.formData();

        let url = new URL(`http://localhost:8000/api/equipo/${params.id}`)

        const response = await fetch(url, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({nombre:data.get("nuevo_nombre")})
        });
        if (!response.ok) {
            error(response.status, 'Algo falló');
        }
    },
    

}
