<script lang="ts">
	import { cn } from "#lib/utils.ts";
	import type { HTMLAttributes } from "svelte/elements";
	import type { LinkItemType } from "./types";

	type Props = LinkItemType & HTMLAttributes<HTMLAnchorElement>;
	let {
		name,
		description,
		icon: IconComponent,
		href,
		class: className,
		...props
	}: Props = $props();
</script>

<a class={cn("flex items-center gap-x-2", className)} {href} {...props}>
	{#if IconComponent}
		<div
			class={cn(
				"bg-card outline-border/60 [&_svg]:text-foreground flex aspect-square size-9 items-center justify-center rounded-lg border shadow-xs outline outline-offset-2 [&_svg]:size-4"
			)}
		>
			<IconComponent />
		</div>
	{/if}
	<div class="flex flex-col items-start justify-center">
		<span class="font-medium">{name}</span>
		<span class="text-muted-foreground line-clamp-2 text-xs">
			{description}
		</span>
	</div>
</a>
