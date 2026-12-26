<script lang="ts">
	import { cn } from "#lib/utils.ts";
	import { CollapsibleContent } from "#lib/components/ui/collapsible/index.js";
	import Response from "#lib/components/ai-elements/response/response.svelte";

	interface Props {
		class?: string;
		content: string;
	}

	let { class: className = "", content, ...props }: Props = $props();
</script>

<CollapsibleContent
	class={cn(
		"mt-4 text-sm",
		"data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 text-muted-foreground data-[state=closed]:animate-out data-[state=open]:animate-in outline-none",
		className
	)}
	{...props}
>
	<Response class="grid gap-2" {content} />
</CollapsibleContent>
