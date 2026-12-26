<script lang="ts">
	import { cn } from "#lib/utils.ts";
	import type { HTMLAttributes } from "svelte/elements";
	import type { LinkItemType } from "./types";

	type Props = LinkItemType & HTMLAttributes<HTMLAnchorElement>;
	let { name, description, icon: IconComponent, href, class: className, ...props }: Props = $props();
</script>

<a class={cn("flex items-center gap-x-2", className)} {href} {...props}>
	{#if IconComponent}
		<div
			class={cn(
				"flex aspect-square size-9 items-center justify-center rounded-lg border bg-card shadow-xs outline outline-offset-2 outline-border/60 [&_svg]:size-4 [&_svg]:text-foreground"
			)}
		>
			<IconComponent />
		</div>
	{/if}
	<div class="flex flex-col items-start justify-center">
		<span class="font-medium">{name}</span>
		<span class="line-clamp-2 text-xs text-muted-foreground">
			{description}
		</span>
	</div>
</a>
