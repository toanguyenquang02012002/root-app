# Host App

React Native host app dùng Re.Pack + Module Federation để load mini-app từ localhost ở dev và từ CDN ở production.

## Internal Docs

- `docs/WEBPACK_REPACK_RUNBOOK.vi.md`
- `docs/AI_PROMPTS_WEBPACK.vi.md`

## Commands

```bash
yarn start
yarn ios
yarn android
yarn bundle:ios
yarn bundle:android
```

## Notes

- `index.js` chịu trách nhiệm runtime resolver cho remote container/chunk.
- `webpack.config.mjs` cấu hình host federation và shared dependencies.
- `src/config/mini-apps.config.tsx` là nguồn cấu hình tập trung cho mini-app metadata, dev port và CDN URL.
# root-app
# root-app
# root-app
