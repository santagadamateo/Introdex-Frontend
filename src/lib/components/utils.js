export function normalizar(str) {
    return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function mayusPrimera(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
}
