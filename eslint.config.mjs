// eslint.config.js
import ts from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";

export default [
  {
    // 모든 JS/TS 파일에 적용
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      // 최신 문법 지원
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
    },
    plugins: {
      "@typescript-eslint": ts,
    },
    rules: {
      // 타입 import 일관성 강제
      "@typescript-eslint/consistent-type-imports": ["error"],
      // 파일당 최대 라인 수 경고
      "max-lines": [
        "warn",
        { max: 250, skipBlankLines: true, skipComments: true },
      ],
      // @typescript-eslint 추천 룰 합치기
      ...ts.configs.recommended.rules,
    },
    ignores: ["**/.next/**"], // Next.js 빌드 산출물 무시
  },
];
