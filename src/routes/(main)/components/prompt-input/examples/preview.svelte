<script lang="ts">
	import * as PromptInput from "#lib/components/ai-elements/prompt-input/index.ts";
	import type { Message } from "#lib/components/ai-elements/prompt-input/index.ts";

	function handleSubmit(message: Message) {
		console.log("Submitted message:", message.text);
		console.log("Files", message.files);
	}
</script>

<PromptInput.Root class="w-xl" onSubmit={handleSubmit}>
	<PromptInput.Body>
		<PromptInput.Textarea />
	</PromptInput.Body>
	<PromptInput.Toolbar class="justify-end">
		<PromptInput.Submit />
	</PromptInput.Toolbar>
</PromptInput.Root>
