<script lang="ts">
	import { Button } from "#lib/components/ui/button/index.ts";
	import { FaviconLink } from "#lib/components/ui/favicon-link/index.ts";
</script>

<div
	class="bg-secondary/30 z-50 flex h-14 items-center justify-center gap-1 rounded-lg border px-4 text-left md:h-12 md:text-center"
>
	<p class="text-sm font-normal">Explore the Official Shadcn-Svelte AI Elements.</p>
	<FaviconLink
		href="https://www.shadcn-svelte.com/docs/ai-elements"
		target="_blank"
		rel="noreferrer"
		class="dark:bg-secondary dark:text-primary shrink-0 cursor-pointer! rounded-sm bg-amber-700/10 py-0.5 pr-2 pl-1.5 text-sm! text-[#FF3E00]/90 hover:text-[#FF3E00]/80"
		data-s-event="shadcn-svelte-ai-elements-banner-click"
		imageClass="rounded-xs"
	>
		AI Elements
	</FaviconLink>
</div>
