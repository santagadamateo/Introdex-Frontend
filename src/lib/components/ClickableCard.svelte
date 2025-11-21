<script>
  import { goto } from '$app/navigation';
  import "./card_style.css";

  export let title = "Titulo";
  export let description = "Lorem ipsum tralalero tralala";
  export let href = "/";
</script>

<button
  onclick={goto(href)}
  class="card"
>
  <div class="title">{title}</div>
  <div class="description">{description}</div>
</button>

<style>
  .title {
    font-size: 20px;
    padding-bottom: 5%;
  }

  .description {
    font-size: 16px;
    color: gray;
  }
</style>
