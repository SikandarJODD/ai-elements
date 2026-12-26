<script lang="ts">
	import { page } from "$app/state";
	import * as Sidebar from "#lib/components/ui/sidebar/index.js";
	import Badge from "#lib/components/ui/spell/badge/badge.svelte";
	import { recipes } from "#lib/config/cookbook.ts";
	import { components, type BadgeType } from "#lib/registry/components.ts";
	import { watch } from "runed";

	type NavItem = { name: string; href: string; badge?: BadgeType };

	const cookbookItems: NavItem[] = [
		...recipes.map(({ name, slug }) => ({ name, href: `/cookbook/${slug}` })),
		{ name: "llms.txt", href: "/cookbook/llms.txt" },
	];

	const sidebar = Sidebar.useSidebar();
	let pathname = $derived(page.url.pathname.replace(/\/$/, ""));
	let isCookbook = $derived(pathname === "/cookbook" || pathname.startsWith("/cookbook/"));
	let isComponents = $derived(pathname.startsWith("/components/"));
	let sectionRef = $state<HTMLDivElement | null>(null);

	watch(
		() => [pathname, sectionRef] as const,
		([, section]) => {
			section?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest" });
		}
	);

	function closeMobileSidebar(event: MouseEvent) {
		if (
			sidebar.isMobile &&
			!event.metaKey &&
			!event.ctrlKey &&
			!event.shiftKey &&
			!event.altKey
		) {
			sidebar.setOpenMobile(false);
		}
	}
</script>

{#snippet navLink(item: NavItem, active = pathname === item.href, current = pathname === item.href)}
	<Sidebar.MenuItem>
		<Sidebar.MenuButton
			isActive={active}
			class="text-muted-foreground hover:text-foreground h-auto min-h-8 px-2 py-1.5 data-active:font-normal max-md:min-h-10"
		>
			{#snippet child({ props })}
				<a
					{...props}
					href={item.href}
					aria-current={current ? "page" : undefined}
					onclick={closeMobileSidebar}
				>
					<span class="min-w-0 flex-1 wrap-break-word whitespace-normal!">
						{item.name}
					</span>
					{#if item.badge}
						<Badge
							variant={item.badge === "New"
								? "emerald"
								: item.badge === "Updated"
									? "cyan"
									: "yellow"}
							size="sm"
						>
							{item.badge}
						</Badge>
					{/if}
				</a>
			{/snippet}
		</Sidebar.MenuButton>
	</Sidebar.MenuItem>
{/snippet}

<Sidebar.Root variant="inset" class="data-[mobile=true]:p-2">
	<Sidebar.Header class="flex-row items-center justify-between gap-1 px-2 pt-0 pb-2">
		<a href="/" class="text-sm" onclick={closeMobileSidebar}> Svelte AI Elements </a>
		<Sidebar.Trigger class="text-muted-foreground" />
	</Sidebar.Header>

	<Sidebar.Content class="overflow-hidden">
		<nav aria-label="Documentation" class="flex min-h-0 flex-1 flex-col gap-4">
			<Sidebar.Menu class="gap-0.5 px-1">
				{@render navLink({ name: "Introduction", href: "/docs" })}
				{@render navLink({ name: "Installation", href: "/docs/installation" })}
				{@render navLink({ name: "Cookbook", href: "/cookbook" }, isCookbook)}
				{@render navLink(
					{ name: "Components", href: components[0].href },
					isComponents,
					false
				)}
			</Sidebar.Menu>

			<Sidebar.Group class="min-h-0 flex-1 p-0">
				<Sidebar.GroupLabel class="h-6 px-3">
					{isCookbook ? "Cookbook" : "Components"}
				</Sidebar.GroupLabel>
				<div
					bind:this={sectionRef}
					class="min-h-0 overflow-y-auto overscroll-contain px-1 pb-3"
				>
					<Sidebar.Menu class="gap-0.5">
						{#each isCookbook ? cookbookItems : components as item (item.href)}
							{@render navLink(item)}
						{/each}
					</Sidebar.Menu>
				</div>
			</Sidebar.Group>
		</nav>
	</Sidebar.Content>
</Sidebar.Root>
