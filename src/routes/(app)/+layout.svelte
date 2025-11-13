<!-- <script lang="ts">
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children?.()} -->
<script>
	import Title from "$lib/title.svelte";
	import '../../style/global.css'
</script>

<header>
	<Title title="Jeff Gaming Guides" />
</header>
<main>
	<!-- page content -->
	<slot />
</main>
<footer>
	<p>Copyright 2025 Jeff Gaming Guides</p>
</footer>

<style>
	header{
		display: flex;
		justify-content: center;
	}
	main{
		max-width: 960px;
		margin: 20px auto;
	}
	footer{
		text-align: center;
	}
</style>
