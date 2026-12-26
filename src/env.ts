import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
	PUBLIC_WEBSITE_URL: { public: true, static: true },
	OPENROUTER_API_KEY: { static: true },
});
