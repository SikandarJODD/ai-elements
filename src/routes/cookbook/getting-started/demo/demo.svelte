<script lang="ts">
	import { Chat } from "@ai-sdk/svelte";

	let chat = new Chat({});
	let input = $state("");

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (!input.trim()) return;
		chat.sendMessage({ text: input });
		input = "";
	}
</script>

<div class="space-y-4 p-4">
	<form onsubmit={handleSubmit} class="flex max-w-md gap-2">
		<input
			bind:value={input}
			class="flex-1 rounded-full border px-4 py-2"
			placeholder="Ask anything..."
		/>
		<button type="submit" class="rounded-full bg-blue-500 px-4 text-white"> Send </button>
	</form>

	{#each chat.messages as message}
		<div class="mb-2">
			<strong>{message.role === "user" ? "You" : "AI"}:</strong>
			{#each message.parts as part}
				{#if part.type === "text"}
					<span>{part.text}</span>
				{/if}
			{/each}
		</div>
	{/each}
</div>
