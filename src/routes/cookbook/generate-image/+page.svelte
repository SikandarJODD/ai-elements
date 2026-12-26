<script lang="ts">
	import { PUBLIC_WEBSITE_URL } from "$app/env/public";
	import { MetaTags } from "svelte-meta-tags";
	import { Button } from "#lib/components/ui/button/index.ts";
	import { Badge } from "#lib/components/ui/badge/index.ts";
	import Demo from "./demo/demo.svelte";
	import CookbookPrevNext from "#lib/components/cookbook/cookbook-prev-next.svelte";
	import { CopyPageDropdown } from "#lib/components/docs/base/main/index.ts";
	import { SingleFile } from "#lib/components/ui/code/index.ts";

	let llmsTxtUrl = `${PUBLIC_WEBSITE_URL}/cookbook/generate-image/llms.txt`;

	let toolCode = `import { experimental_generateImage as generateImage, tool } from "ai";
import { z } from "zod";

export const generateImageTool = tool({
  description: "Generate an image",
  inputSchema: z.object({
    prompt: z.string().describe("The prompt to generate the image from")
  }),
  execute: async ({ prompt }) => {
    const { image } = await generateImage({
      model: "openai/gpt-5-nano",
      prompt
    });
    // In production, save to blob storage and return URL
    return { image: image.base64, prompt };
  }
});`;

	let serverCode = `import {
  convertToModelMessages,
  createGateway,
  type InferUITools,
  stepCountIs,
  streamText,
  type UIMessage,
} from "ai";
import { generateImageTool } from "#lib/components/cookbook/tools/generate-image.ts";
import { AI_GATEWAY_API_KEY } from "$env/static/private";

const tools = {
  generateImageTool,
};

const gateway = createGateway({
  apiKey: AI_GATEWAY_API_KEY,
});

export type ChatTools = InferUITools<typeof tools>;

export const POST = async ({ request }) => {
  const { messages }: { messages: UIMessage[] } = await request.json();

  const result = streamText({
    model: gateway("openai/gpt-oss-20b"),
    messages: await convertToModelMessages(messages),
    stopWhen: stepCountIs(5),
    tools,
  });

  return result.toUIMessageStreamResponse();
};`;

	let displayCode = `{#each message.parts as part}
  {#if part.type === "tool-invocation"}
    {#if part.toolInvocation.state === "result"}
      <img
        src={\`data:image/png;base64,\${part.toolInvocation.result.image}\`}
        alt={part.toolInvocation.result.prompt}
        class="rounded-lg"
      />
    {:else}
      <span>🎨 Generating image...</span>
    {/if}
  {/if}
{/each}`;
</script>

<MetaTags
	title="Generate Image - Svelte Cookbook"
	description="Generate images from text prompts using AI image generation models."
	openGraph={{
		title: "Generate Image - Svelte Cookbook",
		description: "Generate images from text prompts using AI image generation models.",
		type: "article",
		url: "https://svelte-ai-elements.vercel.app/cookbook/generate-image",
	}}
/>

<article class="mx-auto px-4 py-8 md:px-6 md:py-10">
	<header class="mb-12">
		<div class="mb-6 flex flex-col items-start gap-4 sm:flex-row sm:justify-between">
			<h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">Generate Image</h1>

			<CopyPageDropdown class="shrink-0" componentName="Generate Image" {llmsTxtUrl} />
		</div>

		<div class="mb-6 flex flex-wrap items-center gap-2">
			<Badge variant="secondary">Images</Badge>
			<Badge variant="secondary">Generation</Badge>
			<Badge variant="secondary">Tools</Badge>
		</div>

		<p class="text-muted-foreground text-base leading-relaxed sm:text-lg">
			Create images by describing what you want. The AI uses image generation models to
			transform your text prompts into visuals.
		</p>
	</header>

	<section class="mb-12">
		<h2 class="mb-6 text-3xl font-semibold">Demo</h2>
		<p class="text-muted-foreground mb-4 text-sm">Describe an image to generate!</p>
		<Demo />
	</section>

	<section class="mb-16">
		<h2 class="mb-6 text-3xl font-semibold">Image Generation Tool</h2>
		<p class="text-muted-foreground mb-6 leading-relaxed">
			The <code class="text-foreground">experimental_generateImage</code> function creates images
			from prompts. Wrap it in a tool so the AI can call it when needed.
		</p>
		<SingleFile
			code={{
				code: toolCode,
				name: "tools/generate-image.ts",
				lang: "typescript",
				highlight: [[10, 14]],
			}}
		/>
	</section>

	<section class="mb-16">
		<h2 class="mb-6 text-3xl font-semibold">Server Endpoint</h2>
		<SingleFile
			code={{
				code: serverCode,
				name: "/+server.ts",
				lang: "typescript",
				highlight: [[3, 3]],
			}}
		/>
	</section>

	<section class="mb-10">
		<h2 class="mb-6 text-3xl font-semibold">Display Generated Images</h2>
		<p class="text-muted-foreground mb-6 leading-relaxed">
			Images are returned as base64. Use a data URL to display them immediately without
			needing to upload to storage first.
		</p>
		<SingleFile
			code={{
				code: displayCode,
				name: "+page.svelte",
				lang: "svelte",
				highlight: [[2, 8]],
			}}
		/>
	</section>

	<footer>
		<Button
			href="https://github.com/SikandarJODD/ai-elements/tree/master/src/routes/cookbook/generate-image"
			target="_blank"
			variant="outline"
			class="gap-2"
		>
			<svg class="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
				<path
					d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
				></path>
			</svg>
			View on GitHub
		</Button>
		<CookbookPrevNext currentSlug="generate-image" />
	</footer>
</article>
