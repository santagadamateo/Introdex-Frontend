import { error } from "@sveltejs/kit";

export async function load() {
    let url = new URL("http://127.0.0.1:8000/api/movimientos/");
    const response = await fetch(url)

    if (!response.ok) {
        error(`Response status: ${response.status}`);
    }

    let movimientos = await response.json();

    return {
        movimientos: movimientos
    };
}
