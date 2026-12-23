import { FlatCompat } from "@eslint/eslintrc";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const compat = new FlatCompat({
  baseDirectory: projectRoot,
  resolvePluginsRelativeTo: path.join(projectRoot, "node_modules", "eslint-config-next"),
});

const nextConfig = compat.extends("next/core-web-vitals", "next/typescript");

const config = [
  { ignores: [".next/**", "node_modules/**", "out/**", "build/**", "next-env.d.ts"] },
  ...nextConfig,
];

export default config;
