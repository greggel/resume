# Personal card after apex cutover

Apex (`greggelman.com`) becomes the **security planning** preview. The live Vite personal card remains on the resume tunnel:

- **`https://resume.greggelman.com`**
- **`https://greggelman.com/me/`** → 302 to resume (Worker handles this when deployed)

If you still maintain the personal-card repo, you can add a reciprocal link:

```tsx
<a href="https://greggelman.com/">Security planning</a>
```

No change required on the personal card for the `/me` redirect path on Worker deploy.