import IndexTsRaw from "#lib/components/ai-elements/sources/index.ts?raw";
import SourceSvelteRaw from "#lib/components/ai-elements/sources/source.svelte?raw";
import SourcesContentSvelteRaw from "#lib/components/ai-elements/sources/sources-content.svelte?raw";
import SourcesTriggerSvelteRaw from "#lib/components/ai-elements/sources/sources-trigger.svelte?raw";
import SourcesSvelteRaw from "#lib/components/ai-elements/sources/sources.svelte?raw";

import type { ComponentDoc, ComponentMeta, InstallComponentDocs } from "#lib/types/structure.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCode from "./examples/preview.svelte?raw";

export const meta: ComponentMeta = {
	id: "sources",
	title: "Sources",
	description:
		"The Sources component allows a user to view the sources or citations used to generate a response.",
	category: "ai-elements",
};

const seo: SEO = {
	title: "Sources",
	description:
		"The Sources component allows a user to view the sources or citations used to generate a response.",
	keywords: ["Svelte", "Sources", "Component"],
};

const install_block: InstallComponentDocs = {
	packages: [],
	install_code: [
		{ name: "index.ts", code: IndexTsRaw, lang: "typescript", isExpand: true },
		{ name: "source.svelte", code: SourceSvelteRaw, lang: "svelte" },
		{ name: "sources-content.svelte", code: SourcesContentSvelteRaw, lang: "svelte" },
		{ name: "sources-trigger.svelte", code: SourcesTriggerSvelteRaw, lang: "svelte" },
		{ name: "sources.svelte", code: SourcesSvelteRaw, lang: "svelte" },
	],
	folder_structure: `src/
└── lib/
	└── components/
		└── ai-elements/
			└── sources/
				├── index.ts
				├── source.svelte
				├── sources-content.svelte
				├── sources-trigger.svelte
				└── sources.svelte`,
};

export const data: ComponentDoc = {
	...meta,
	preview: {
		preview: Preview,
		code: {
			name: "preview.svelte",
			code: PreviewCode,
			lang: "svelte",
		},
	},
	install_block,
	seo,
	props: [],
};
