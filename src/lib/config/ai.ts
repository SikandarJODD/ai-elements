import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { OPENROUTER_API_KEY } from "$app/env/private";
import { PUBLIC_WEBSITE_URL } from "$app/env/public";

export const openrouter = createOpenRouter({
	apiKey: OPENROUTER_API_KEY,
	appName: "Svelte AI Elements",
	appUrl: PUBLIC_WEBSITE_URL,
});

// export const defaultModel = "z-ai/glm-4.5-air:free";
export let defaultModel = "openrouter/free";
