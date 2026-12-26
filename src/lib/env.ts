import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
	OPENROUTER_API_KEY: {
		type: "string",
		description: "The API key for OpenRouter. You can get one from https://openrouter.ai/",
	},
	PUBLIC_WEBSITE_URL: {
		type: "string",
		description: "The public URL of the website. Used for generating absolute URLs.",
	},
});
