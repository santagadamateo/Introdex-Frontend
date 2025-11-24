import { error } from '@sveltejs/kit';
export async function load({ params }) {
    let url = new URL(`http://localhost:8000/api/equipo/${params.id}`)
    const response = await fetch(url);
    if (!response.ok) {
        error(response.status)
    }

    let equipo = await response.json();

    let integrante = equipo.integrantes.find(
        (element) => element.id == params.iid
    );

    return { integrante };
}

export const actions = {
    update: async ({ request, params }) => {
        const data = await request.formData();


        const movimientos = JSON.parse(data.get('movimientos') || '[]');
        const apodo = data.get("apodo") || "";
        const payload = { apodo, movimientos };
        let url = new URL(`http://localhost:8000/api/equipo/${params.id}/integrantes/${params.iid}`)
        const response = await fetch(url, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!response.ok) {
            error(`Response status: ${response.status}`);
        }
        return { success: true };
    },
    agregarMovimiento: async ({ request,params }) => {
        const data = await request.formData();

        let url = new URL(`http://localhost:8000/api/equipo/${params.id}/integrantes/${params.iid}/movimientos`)

        const response = await fetch(url, {
            method :'POST',
            headers: { 'Content-Type': 'application/json' },
            body : JSON.stringify({id: parseInt(data.get("movimiento_id"))})
        });
        if (!response.ok) {
            error(`Response status: ${response.status}`);
        }
        return { success: true };
    }
}

