<script lang="ts">
	import "./layout.css";
	import favicon from "#lib/assets/favicon.svg";
	import { ModeWatcher, toggleMode } from "mode-watcher";
	import { Toaster } from "svelte-sonner";
	import { PressedKeys, activeElement } from "runed";
	import { prefersReducedMotion } from "svelte/motion";
	import { fade, scale, slide } from "svelte/transition";
	import { AppSidebar } from "#lib/components/docs/layout/all-sidebar/index.ts";
	import * as Sidebar from "#lib/components/ui/sidebar/index.js";
	let { children } = $props();
	let sidebarOpen = $state(true);

	let keys = new PressedKeys();
	keys.onKeys(["d"], () => {
		if (
			activeElement.current?.localName === "textarea" ||
			activeElement.current?.localName === "input"
		)
			return;
		toggleMode();
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher defaultMode="dark" />
<Toaster richColors position="bottom-center" />

<Sidebar.Provider bind:open={sidebarOpen}>
	<AppSidebar />
	<Sidebar.Inset class="border">
		{#if !sidebarOpen}
			<div
				in:slide|global={{
					duration: prefersReducedMotion.current ? 0 : 200,
					axis: "x",
					delay: prefersReducedMotion.current ? 0 : 100,
				}}
				out:fade|global={{
					duration: prefersReducedMotion.current ? 0 : 200,
				}}
				class="absolute top-1 left-1.5 z-50 hidden md:block"
			>
				<Sidebar.Trigger
					variant="secondary"
					class="text-muted-foreground rounded-lg"
					aria-label="Open sidebar"
				/>
			</div>
		{/if}

		<!-- <div data-sidebar-toolbar class="flex items-center px-2 md:hidden">
			<Sidebar.Trigger class="text-muted-foreground" />
		</div> -->

		{@render children?.()}
	</Sidebar.Inset>
</Sidebar.Provider>
