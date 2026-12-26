<script lang="ts">
	import emblaCarouselSvelte from "embla-carousel-svelte";
	import { fromAction } from "svelte/attachments";
	import type { HTMLAttributes } from "svelte/elements";
	import { on } from "svelte/events";
	import { getEmblaContext, type CarouselAPI } from "./context.js";
	import { cn, type WithElementRef } from "#lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();

	const emblaCtx = getEmblaContext("<Carousel.Content/>");

	const attachEmbla = fromAction(
		emblaCarouselSvelte,
		(): NonNullable<Parameters<typeof emblaCarouselSvelte>[1]> => ({
			options: {
				container: "[data-embla-container]",
				slides: "[data-embla-slide]",
				...emblaCtx.options,
				axis: emblaCtx.orientation === "horizontal" ? "x" : "y",
			},
			plugins: emblaCtx.plugins,
		})
	);

	function attachInitListener(node: HTMLDivElement) {
		return on(node, "emblaInit", (event) => emblaCtx.onInit(event as CustomEvent<CarouselAPI>));
	}
</script>

<div
	data-slot="carousel-content"
	class="overflow-hidden"
	{@attach attachInitListener}
	{@attach attachEmbla}
>
	<div
		bind:this={ref}
		class={cn(
			"flex",
			emblaCtx.orientation === "horizontal" ? "-ms-4" : "-mt-4 flex-col",
			className
		)}
		data-embla-container=""
		{...restProps}
	>
		{@render children?.()}
	</div>
</div>
