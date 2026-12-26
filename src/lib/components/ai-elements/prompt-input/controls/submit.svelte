<script lang="ts">
	import { cn } from "#lib/utils.ts";
	import { getPromptInputCanSubmit } from "../context/text-registration.svelte.js";
	import type { ChatStatus } from "../context/types.js";
	import LoaderIcon from "@lucide/svelte/icons/loader";
	import SquareIcon from "@lucide/svelte/icons/square";
	import XIcon from "@lucide/svelte/icons/x";
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";

	import {
		buttonVariants,
		type ButtonSize,
		type ButtonVariant,
	} from "#lib/components/ui/button/index.js";

	import type { HTMLButtonAttributes } from "svelte/elements";

	type SubmitClickEvent = MouseEvent & {
		currentTarget: EventTarget & HTMLButtonElement;
	};
	// indexing

	interface Props extends Omit<HTMLButtonAttributes, "type" | "onclick" | "aria-label"> {
		class?: string;
		variant?: ButtonVariant;
		size?: ButtonSize;
		status?: ChatStatus;
		onStop?: () => void;
		ref?: HTMLButtonElement | null;
		onclick?: (event: SubmitClickEvent) => void;
		children?: import("svelte").Snippet;
	}

	let {
		class: className,
		ref = $bindable(null),
		variant = "default",
		size = "icon",
		status = "ready",
		disabled,
		onStop,
		onclick,
		children,
		...props
	}: Props = $props();

	let canSubmit = getPromptInputCanSubmit();
	let isGenerating = $derived(status === "submitted" || status === "streaming");
	let isDisabled = $derived(disabled || (!isGenerating && canSubmit?.() === false));

	let Icon = $derived.by(() => {
		if (status === "submitted") {
			return LoaderIcon;
		} else if (status === "streaming") {
			return SquareIcon;
		} else if (status === "error") {
			return XIcon;
		}
		// for ready status, show send icon
		return ArrowUpIcon;
	});

	let buttonType = $derived.by((): "button" | "submit" => {
		return isGenerating ? "button" : "submit";
	});

	let ariaLabel = $derived.by(() => {
		return isGenerating ? "Stop" : "Submit";
	});

	let iconClass = $derived.by(() => {
		if (status === "submitted") {
			return "size-4 animate-spin";
		}
		return "size-4";
	});

	let handleClick = (event: SubmitClickEvent) => {
		if (isGenerating) {
			event.preventDefault();
			onStop?.();
			return;
		}

		onclick?.(event);
	};
</script>

<button
	bind:this={ref}
	aria-label={ariaLabel}
	class={cn(buttonVariants({ variant, size }), "gap-1.5 rounded-lg", className)}
	data-prompt-input-submit
	data-slot="button"
	disabled={isDisabled}
	type={buttonType}
	onclick={handleClick}
	{...props}
>
	{#if children}
		{@render children()}
	{:else}
		<Icon class={iconClass} />
	{/if}
</button>
