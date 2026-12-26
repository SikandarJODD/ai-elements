<script lang="ts">
	import * as DropdownMenu from "#lib/components/ui/dropdown-menu/index.ts";

	interface Props {
		class?: string;
	}

	let { ...restProps }: Props = $props();
</script>

<DropdownMenu.Separator {...restProps} />
