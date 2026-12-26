<script lang="ts">
	import { Panel as PanelPrimitive, type PanelProps } from "@xyflow/svelte";
	import { cn } from "#lib/utils.ts";

	type PanelComponentProps = PanelProps & {
		class?: string;
	};
	// indexing
	let { class: className, ...restProps }: PanelComponentProps = $props();
</script>

<PanelPrimitive
	class={cn("bg-card m-4 overflow-hidden rounded-md border p-1", className)}
	{...restProps}
/>
