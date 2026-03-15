# Deploy to Vercel via CLI

## 1. Log in (one-time)

In a terminal, from this project folder:

```powershell
cd "d:\Coding\projects\website"
npx vercel login
```

Complete the browser or email flow to authenticate.

## 2. Deploy

**Preview (e.g. `your-project-xxx.vercel.app`):**

```powershell
npm run deploy
```

**Production (e.g. `your-project.vercel.app`):**

```powershell
npm run deploy:prod
```

Or with npx:

```powershell
npx vercel --yes          # preview
npx vercel --prod --yes   # production
```

After the first deploy, the project is linked; future runs use the same Vercel project.
