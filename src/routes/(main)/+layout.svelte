<script lang="ts">
	import { page } from "$app/state";
	import Toc from "#lib/components/docs/base/toc/toc.svelte";
	import DocsNavigation from "#lib/components/docs/layout/navigation/docs-navigation.svelte";
	import { UseToc } from "#lib/hooks/use-toc.svelte.ts";
	import { getPrevNext } from "#lib/registry/components.ts";
	import ContributeCard from "#lib/components/docs/base/main/contribute-card.svelte";
	import SupportWork from "#lib/components/docs/base/main/support-work.svelte";

	let { children } = $props();

	let toc = new UseToc();

	let pageId = $derived.by(() => {
		const path = page.url.pathname;
		const parts = path.split("/");
		return parts[parts.length - 1] || "";
	});

	let navigation = $derived.by(() => {
		let id = pageId || "docs";
		let { prev, next } = getPrevNext(id);
		return {
			previous: prev ? { title: prev.name, href: prev.href, desc: prev.desc } : null,
			next: next ? { title: next.name, href: next.href, desc: next.desc } : null,
		};
	});
</script>

<div class="@container w-full px-4 py-6 sm:px-6">
	<div
		class="mx-auto grid w-full max-w-7xl grid-cols-1 gap-x-8 @min-[44rem]:grid-cols-[minmax(0,1fr)_clamp(12rem,26%,18rem)] @min-[60rem]:gap-x-10 @min-[70rem]:gap-x-20"
	>
		<div class="mx-auto w-full max-w-4xl min-w-0 pt-3" bind:this={toc.ref}>
			<!-- Main area -->
			{@render children()}

			<!-- Prev/Next Navigation -->
			<DocsNavigation previous={navigation.previous} next={navigation.next} />
		</div>

		<aside class="hidden min-w-0 @min-[44rem]:block">
			<div class="sticky top-12">
				<div class="flex h-[calc(100dvh-6rem)] min-h-0 flex-col">
					<div>
						<h2 class="mb-2 text-sm font-medium">On this page</h2>
					</div>
					<div class="min-h-0 flex-1 overflow-y-auto pr-2">
						<Toc toc={toc.current}></Toc>
						<ContributeCard class="mt-auto" />
					</div>
					<div>
						<SupportWork />
					</div>
				</div>
			</div>
		</aside>
	</div>
</div>
