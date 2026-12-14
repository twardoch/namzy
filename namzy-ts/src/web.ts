// this_file: src/web.ts
// Browser entry point — exposes namzy.generate() on window.namzy.

export {
	generate,
	generateMany,
	applyRotation,
	buildName,
	mulberry32,
	STEMS,
	ROTATIONS,
} from "./index.js";
export type { NamzyOptions } from "./index.js";
