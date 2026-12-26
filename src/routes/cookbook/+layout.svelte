<script lang="ts">
	import { page } from "$app/state";
	import ContributeCard from "#lib/components/docs/base/main/contribute-card.svelte";
	import SupportWork from "#lib/components/docs/base/main/support-work.svelte";
	import Toc from "#lib/components/docs/base/toc/toc.svelte";
	import { UseToc } from "#lib/hooks/use-toc.svelte.ts";

	let { children } = $props();
	let toc = new UseToc();

	let isRecipePage = $derived(page.url.pathname.replace(/\/$/, "") !== "/cookbook");
</script>

{#if isRecipePage}
	<div class="@container w-full px-1 sm:px-4">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 gap-x-8 @min-[44rem]:grid-cols-[minmax(0,1fr)_clamp(12rem,20%,14rem)] @min-[60rem]:gap-x-12"
		>
			<div class="mx-auto w-full max-w-4xl min-w-0" bind:this={toc.ref}>
				{@render children?.()}
			</div>

			<aside class="hidden min-w-0 @min-[44rem]:block">
				<div class="sticky top-0">
					<div class="flex h-[calc(100dvh-3rem)] min-h-0 flex-col pt-4">
						<div>
							<h2 class="mb-2 text-sm font-medium">On this page</h2>
						</div>
						<div class="min-h-0 flex-1 overflow-y-auto pr-2">
							<Toc toc={toc.current} />
							<ContributeCard class="mt-6" />
						</div>
						<div>
							<SupportWork />
						</div>
					</div>
				</div>
			</aside>
		</div>
	</div>
{:else}
	{@render children?.()}
{/if}
