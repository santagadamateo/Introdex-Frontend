<script>
	import Header from "$lib/components/Header.svelte";

	let { children } = $props();
</script>

<svelte:head>
</svelte:head>

<div class="app">
	<Header />
	<main>
		{@render children()}
	</main>
</div>
