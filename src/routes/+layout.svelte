<script lang="ts">
	import "./layout.css";
	import favicon from "#lib/assets/favicon.svg";
	import { ModeWatcher, toggleMode } from "mode-watcher";
	import { Toaster } from "svelte-sonner";
	import { PressedKeys, activeElement } from "runed";
	import { AppSidebar } from "#lib/components/docs/layout/all-sidebar/index.ts";
	import * as Sidebar from "#lib/components/ui/sidebar/index.js";
	let { children } = $props();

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

<Sidebar.Provider>
	<AppSidebar />
	<Sidebar.Inset class="border">
		<div data-sidebar-toolbar class="flex items-center px-2 md:hidden">
			<Sidebar.Trigger class="text-muted-foreground" />
		</div>

		{@render children?.()}
	</Sidebar.Inset>
</Sidebar.Provider>
