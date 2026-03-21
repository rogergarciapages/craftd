# Craftd ⚡

Craftd is a premium, high-performance web application built with a modern, scalable tech stack, designed to provide a rich and fast user experience.

## ✨ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Directory)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Framer Motion](https://www.framer.com/motion/) for fluid animations
- **Database & Auth**: [Supabase](https://supabase.com/)
- **Payments**: [Stripe](https://stripe.com/)
- **Email Delivery**: [Resend](https://resend.com/)
- **Analytics**: [PostHog](https://posthog.com/)
- **Media Storage**: AWS S3 & CloudFront
- **AI Integration**: Anthropic Claude API

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Environment Variables

Copy the example environment file and populate it with your real service keys:

```bash
cp .env.example .env
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🔒 Security Requirements & Supabase RLS

This project utilizes Supabase. Because Supabase provides an API directly accessible by the client, **Row Level Security (RLS) is highly recommended and practically mandatory for production.**

By enabling RLS, you ensure that authenticated users can only access or modify their own data, preventing malicious actors from scraping or deleting your database from the client.
