<script lang="ts">
	import * as DropdownMenu from "#lib/components/ui/dropdown-menu/index.ts";
	import { cn } from "#lib/utils.ts";

	interface Props {
		class?: string;
		children?: import("svelte").Snippet;
		align?: "start" | "center" | "end";
		preventScroll?: boolean;
	}

	let {
		class: className = "",
		align = "start",
		preventScroll = true,
		children,
		...restProps
	}: Props = $props();
</script>

<DropdownMenu.Content
	{align}
	{preventScroll}
	class={cn("w-[210px] shadow-none", className)}
	{...restProps}
>
	{@render children?.()}
</DropdownMenu.Content>
