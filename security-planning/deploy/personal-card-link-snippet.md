# Personal card link (production SPA)

The live `greggelman.com` personal card is **not** built from this Laravel tree. After deploying the preview, add a link in that Vite app, for example:

```tsx
<a href="https://plan.greggelman.com">Identity security planning (pilot)</a>
```

Optional short path redirect on the static host: serve `/plan/` as a 302 to `https://plan.greggelman.com`.