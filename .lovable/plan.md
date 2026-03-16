

# Auto-Generate Blog Posts (2 per day)

## Overview
Set up an automated system that generates 2 blog posts daily using Lovable AI, storing them in the existing `blog_posts` table.

## Architecture

```text
pg_cron (twice daily) → HTTP call → Edge Function → Lovable AI Gateway → Insert into blog_posts
```

## Steps

### 1. Create Edge Function: `generate-blog-post`
- Accepts a request (from cron or manual trigger)
- Calls Lovable AI (google/gemini-3-flash-preview) with a prompt to generate a blog post relevant to your portfolio topics (Node.js, React, TypeScript, M-Pesa, AWS, databases, etc.)
- Uses tool calling to extract structured output: title, slug, excerpt, content (markdown), tags, read_time
- Inserts the generated post into `blog_posts` with `published: true` and `published_at: now()`
- Update `supabase/config.toml` with `verify_jwt = false` for the function

### 2. Schedule with pg_cron
- Enable `pg_cron` and `pg_net` extensions
- Create two cron jobs: one at 8:00 AM EAT and one at 6:00 PM EAT (UTC+3), so posts appear at reasonable times
- Each job calls the edge function via `net.http_post`

### 3. Topic Variety
- The AI prompt will include a rotating list of topics (backend dev, frontend, DevOps, payments, databases, real-time apps, security, etc.) to ensure diverse content
- A random topic selection mechanism to avoid duplicates

## Technical Details

- **Model**: google/gemini-3-flash-preview (fast, cost-effective)
- **Slug generation**: derived from title, lowercased, hyphenated
- **Content length**: ~800-1200 words per post
- **Tags**: 2-4 per post, auto-generated
- **Read time**: calculated from word count

