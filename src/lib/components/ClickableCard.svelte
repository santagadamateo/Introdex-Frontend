<script>
  import { goto } from '$app/navigation';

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
  @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap');
  
  .card {
    font-family: "Roboto";
    padding: 32px;
    border-radius: 5px;
    background: #1f1f1f;
    color: white;
    text-align: center;
    border: 1px solid #333;
    cursor: pointer;
  }

  .card:hover {
    background: #292929;
    transform: translateY(-2px);
  }

  .title {
    font-size: 20px;
    padding-bottom: 5%;
  }

  .description {
    font-size: 16px;
    color: gray;
  }
</style>
