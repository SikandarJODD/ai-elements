<script lang="ts">
	import { cn } from "#lib/utils.ts";
	import type { Snippet } from "svelte";

	let {
		class: className,
		children,
		title,
		titleBaseClass,
	}: {
		class?: string;
		children?: Snippet;
		title?: string;
		titleBaseClass?: string;
	} = $props();
</script>

<div class={cn("relative pb-10 pl-8", className)}>
	{#if title}
		<div class={cn("mb-0 flex h-8 items-center", titleBaseClass)}>
			<div
				class="dark:border-background absolute -left-3.5 rounded-full border-y-4 border-white"
			>
				<span
					class="bg-muted text-foreground dark:bg-card flex size-7 items-center justify-center rounded-full font-mono text-xs font-medium [counter-increment:step] before:content-[counter(step)]"
				></span>
			</div>
			<h3 class="text-base leading-none font-medium">
				{title}
			</h3>
		</div>
	{:else}
		<div class="dark:border-background absolute -left-4.5 rounded-full border-2 border-white">
			<span
				class="bg-muted text-foreground dark:bg-card flex size-7 items-center justify-center rounded-full font-mono text-xs font-medium [counter-increment:step] before:content-[counter(step)]"
			></span>
		</div>
	{/if}
	<div class="text-foreground/70 text-base leading-relaxed">
		{@render children?.()}
	</div>
</div>
