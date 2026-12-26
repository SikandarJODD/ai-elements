<script lang="ts">
	import { Button } from "#lib/components/ui/button/index.ts";
	import * as Card from "#lib/components/ui/card/index.js";
	import { github_repo } from "#lib/config/repo.ts";
	import { mode } from "mode-watcher";
	import { fly } from "svelte/transition";

	let isHovered = $state(false);
</script>

{#if isHovered}
	<div in:fly={{ y: 20, duration: 280 }} out:fly={{ duration: 200, y: 20 }} class="left-0 w-full">
		<div
			class="mx-auto flex h-7 w-[80%] items-center gap-1.5 rounded-t-md border-x border-t border-orange-600/80 bg-orange-50 px-4 text-xs font-medium text-white dark:bg-orange-800/20"
		>
			<span>
				<img
					src="https://github.com/SikandarJODD.png"
					class="size-4 rounded-full"
					alt="Bhide Svelte"
				/>
			</span>
			<span class="text-orange-600 dark:text-white">Thankyouuuu soo much 😍</span>
		</div>
	</div>
{/if}

<Card.Root
	onmouseenter={() => (isHovered = true)}
	onmouseleave={() => (isHovered = false)}
	class="dark:bg-card relative z-50 gap-2 border py-4 ring-0 "
>
	<Card.Header class="z-50 px-4">
		<Card.Title class="text-sm">
			<span>Sponsor My Work</span>
		</Card.Title>
		<Card.Description class="text-xs">
			It would help me build and maintain open-source projects for the community.
		</Card.Description>
	</Card.Header>
	<Card.Content class="mt-2 border-none px-4!">
		<Button
			variant="secondary"
			class="w-full"
			target="_blank"
			data-s-event="sponsor_click"
			href="https://github.com/sponsors/{github_repo.owner}"
		>
			Sponsor Bhide Svelte
		</Button>
	</Card.Content>
</Card.Root>
