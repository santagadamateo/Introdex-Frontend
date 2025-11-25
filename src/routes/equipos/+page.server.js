import { error, fail } from '@sveltejs/kit';
import { PUBLIC_API_URL } from '$env/static/public';

export async function load() {
    const response = await fetch(`${PUBLIC_API_URL}/equipo/`);
    if (!response.ok) {
        error(response.status, 'Error al cargar equipos');
    }

    let equipos = await response.json();
    return { equipos };
}

export const actions = {
    create: async ({ request }) => {
        const formData = await request.formData();
        const nombre = formData.get('nombre')?.trim();

        if (!nombre) {
            return fail(400, { 
                error: 'El nombre del equipo es requerido' 
            });
        }

        const response = await fetch(`${PUBLIC_API_URL}/equipo/`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ nombre })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            
            if (response.status === 400) {
                return fail(400, { 
                    error: errorData?.detail || 'El equipo ya existe' 
                });
            }
            
            return fail(response.status, { 
                error: errorData?.detail || 'Error al crear el equipo' 
            });
        }
        return { success: true };
    },
    
    eliminar: async ({ request }) => {
        const formData = await request.formData();
        const id = formData.get('id');

        const response = await fetch(`${PUBLIC_API_URL}/equipo/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            return fail(response.status, {
                error: 'Error al eliminar el equipo'
            });
        }
    }
};
