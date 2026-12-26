import Root from "./code.svelte";
import Overflow from "./code-overflow.svelte";
import CopyButton from "./code-copy-button.svelte";
import type { CodeCopyButtonProps, CodeRootProps } from "./types";
import SingleFile from "./single-file.svelte";
import MultipleFiles from "./multiple-files.svelte";
import MultipleSelectFiles from "./multiple-select-files.svelte";

export { codeVariants, type CodeVariant } from "./code.svelte";

export {
	Root,
	CopyButton,
	Overflow,
	SingleFile,
	MultipleFiles,
	MultipleSelectFiles,
	type CodeRootProps as RootProps,
	type CodeCopyButtonProps as CopyButtonProps,
};
