import tseslint from "typescript-eslint";

export default tseslint.config(
	{ ignores: ["**/dist/**", "docs/**", "src/**"] },
	...tseslint.configs.recommended,
	{
		rules: {
			eqeqeq: ["error", "always", { null: "ignore" }],
			"prefer-const": "error",
			"@typescript-eslint/no-explicit-any": "warn",
			// "jap/spec-terms": "error",   // the Port-Address rule from before
		},
	},
);
