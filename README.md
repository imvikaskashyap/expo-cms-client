# CMS Public Website (Next.js)

Public-facing website for the Expo Stand Services CMS.

This site displays:
- Latest blog posts
- All blog posts
- Individual blog details
- Dynamic CMS pages (About, Contact, etc.)

---

## Tech Stack
- Next.js (App Router)
- React 18
- Server-Side Rendering (SSR)
- SEO-friendly pages

---

## Requirements
- Node.js 18+
- Backend server running

---

## Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment File
Create a `.env.local` file from `.env.local.example`:

```env
NEXT_PUBLIC_API_BASE=http://localhost:4000/api/v1
```

---

## Run Public Website

```bash
npm run dev
```

Website will run at:

```
http://localhost:3000
```

---

## Pages & Routes

- `/` → Latest published posts  
- `/posts` → All blog posts  
- `/posts/:slug` → Single blog post  
- `/:slug` → Dynamic CMS pages  

---

## Notes
- This website consumes only public APIs from the backend.
- Content is managed from the React Admin Panel.
- SEO URLs are powered by slugs.

---

## Video Walkthrough
A short video walkthrough of the full project is included with the assignment submission.
