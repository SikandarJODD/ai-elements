import Root from "./code.svelte";
import Overflow from "./code-overflow.svelte";
import CopyButton from "./code-copy-button.svelte";
import type { CodeCopyButtonProps, CodeRootProps } from "./types";

export { codeVariants, type CodeVariant } from "./code.svelte";

export {
	Root,
	CopyButton,
	Overflow,
	type CodeRootProps as RootProps,
	type CodeCopyButtonProps as CopyButtonProps,
};
