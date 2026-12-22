import { defineConfig, globalIgnores } from "eslint/config";
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import robloxTs from "eslint-plugin-roblox-ts";
import prettier from "eslint-plugin-prettier";
import tsParser from "@typescript-eslint/parser";
import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

export default defineConfig([
    globalIgnores(["out"]),
    {
        extends: compat.extends(
            "eslint:recommended",
            "plugin:@typescript-eslint/recommended",
            "plugin:roblox-ts/recommended-legacy",
            "plugin:prettier/recommended"
        ),

        plugins: {
            "@typescript-eslint": typescriptEslint,
            robloxTs,
            prettier
        },

        languageOptions: {
            parser: tsParser,
            ecmaVersion: 2018,
            sourceType: "module",

            parserOptions: {
                jsx: true,
                useJSXTextNode: true,
                project: "./tsconfig.json"
            }
        },

        rules: {
            camelcase: "off",
            "prettier/prettier": "warn",

            "@typescript-eslint/no-namespace": "off",

            "@typescript-eslint/no-require-imports": "off",

            "@typescript-eslint/naming-convention": [
                "error",
                {
                    selector: "interface",
                    format: ["PascalCase"],
                    prefix: ["I"]
                },
                {
                    selector: "variable",
                    format: ["camelCase", "UPPER_CASE"],
                    leadingUnderscore: "allow"
                },
                {
                    selector: "variable",
                    format: ["PascalCase"],
                    modifiers: ["const", "global"],
                    leadingUnderscore: "allow"
                },
                {
                    selector: "variable",
                    format: ["UPPER_CASE"],
                    modifiers: ["const", "exported"],
                    leadingUnderscore: "allow"
                },
                {
                    selector: "method",
                    format: ["PascalCase"],
                    leadingUnderscore: "allow"
                },
                {
                    selector: "function",
                    format: ["camelCase"],
                    leadingUnderscore: "allow"
                },
                {
                    selector: "variable",
                    types: ["boolean"],
                    format: ["PascalCase"],
                    prefix: ["is", "should", "has", "can"]
                },
                {
                    selector: "parameter",
                    format: ["camelCase"],
                    leadingUnderscore: "allow"
                },
                {
                    selector: "memberLike",
                    modifiers: ["private"],
                    format: ["camelCase"],
                    leadingUnderscore: "require"
                },
                {
                    selector: "typeLike",
                    format: ["PascalCase"]
                }
            ]
        }
    }
]);
