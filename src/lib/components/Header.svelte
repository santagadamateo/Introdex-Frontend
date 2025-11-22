<header>
    <nav style="display: flex; justify-content: space-around; align-items: center;">
        <a class="nav-button" href="/">Inicio</a>
        <a class="nav-button" href="/pokemons">Pokemon</a>
        <a class="nav-button" href="/equipos">Equipos</a>
        <a class="nav-button" href="/movimientos">Movimientos</a>
    </nav>
</header>

<style>
	nav {
		display: flex;
        justify-content: space-between;
        align-items: center;
        height: 80px;
        background: linear-gradient(135deg, #1a1a1a 0%, #222222 100%);
        border-bottom: 1px solid #4a5568;
        padding: 0 10%;
    }

    .nav-button {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 150px;
        height: 50px;
        background-color: rgb(65, 62, 62);
        color: white;
        font-size: 18px;
        text-decoration: none;
        border-radius: 12px;
        border: 1px solid black;
    }
    .nav-button:hover {
        background: #5a5c5e;
        border-radius: 15px;
        transform: scale(1.05);
        transition: transform 0.1s ease;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }
</style>
