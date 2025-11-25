import { error, fail } from '@sveltejs/kit';
import { PUBLIC_API_URL } from '$env/static/public';

export async function load({ params }) {
    const response = await fetch(`${PUBLIC_API_URL}/equipo/${params.id}`);
    if (!response.ok) {
        error(response.status);
    }

    let equipo = await response.json();
    return { equipo };
}

export const actions = {
    create: async ({ request }) => {
        const data = await request.formData();

        const response = await fetch(`${PUBLIC_API_URL}/equipo/${data.get('id_equipo')}/integrantes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                pokemon_id: data.get("pokemon_id"), 
                apodo: data.get("apodo") 
            })
        });

        if (!response.ok) {
            error(`Response status: ${response.status}`);
        }

        return { success: true };
    },
    
    eliminar: async ({ request }) => {
        const data = await request.formData();

        const response = await fetch(`${PUBLIC_API_URL}/equipo/${data.get('id_equipo')}/integrantes/${data.get('id_integrante')}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        });
        
        if (!response.ok) {
            error(response.status, 'Algo falló');
        }

        return { success: true };
    },
    
    editar: async ({ request, params }) => {
        const data = await request.formData();
        const nuevoNombre = data.get("nuevo_nombre")?.trim();

        if (!nuevoNombre) {
            return fail(400, { 
                error: 'El nombre del equipo es requerido' 
            });
        }

        const equiposResponse = await fetch(`${PUBLIC_API_URL}/equipo/`);
        if (!equiposResponse.ok) {
            return fail(500, { 
                error: 'Error al verificar equipos existentes' 
            });
        }

        const todosLosEquipos = await equiposResponse.json();
        const nombreExiste = todosLosEquipos.some(equipo => 
            equipo.id !== parseInt(params.id) && 
            equipo.nombre.toLowerCase() === nuevoNombre.toLowerCase()
        );

        if (nombreExiste) {
            return fail(400, { 
                error: `Ya existe un equipo con el nombre "${nuevoNombre}"` 
            });
        }

        const response = await fetch(`${PUBLIC_API_URL}/equipo/${params.id}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ nombre: nuevoNombre })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            return fail(response.status, { 
                error: errorData?.detail || 'Error al actualizar el equipo' 
            });
        }

        return { success: true };
    }
};
