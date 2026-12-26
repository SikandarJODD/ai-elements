<script lang="ts">
	import { cn } from "#lib/utils.ts";
	import type { Snippet } from "svelte";

	let {
		class: className,
		children,
	}: {
		class?: string;
		children?: Snippet;
	} = $props();
</script>

<div class={cn("border-border relative mb-12 ml-4 border-l [counter-reset:step]", className)}>
	{@render children?.()}
</div>
