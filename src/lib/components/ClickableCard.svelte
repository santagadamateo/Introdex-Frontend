<script>
    import { goto } from "$app/navigation";
    import "./card1.css";
    export let title = "Titulo";
    export let description = "Lorem ipsum tralalero tralala";
    export let href = "/";
</script>

<button onclick={goto(href)} class="card_pokemon">
    <div class="title">{title}</div>
    <div class="description">{description}</div>
</button>

<style>
    @import url("https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap");

    .title {
        font-size: 20px;
        padding-bottom: 5%;
    }

    .description {
        font-size: 16px;
        color: gray;
    }
</style>
