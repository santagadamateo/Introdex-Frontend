<script>
  export let items = [];
  export let columns = 4;
</script>

<div class="grid" style="grid-template-columns: repeat({columns}, 1fr); gap: 1rem;">
  {#each items as item (item.id)}
    <slot {item}></slot>
  {/each}
</div>

<style>
  .grid {
    display: grid;
  }
</style>
