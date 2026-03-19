import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Share2, 
  Twitter, 
  Linkedin, 
  Copy,
  BookOpen,
  ArrowRight,
  Facebook,
  MessageCircle
} from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { trackSocialShare, trackWhatsAppClick } from "@/lib/analytics";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import SEO from "@/components/SEO";

// Sample blog posts for fallback
const samplePosts: Record<string, any> = {
  "building-scalable-rest-apis": {
    id: "1",
    slug: "building-scalable-rest-apis",
    title: "Building Scalable REST APIs with Node.js and Express",
    excerpt: "Learn how to architect production-ready APIs with proper error handling, validation, and security best practices.",
    content: `
# Building Scalable REST APIs with Node.js and Express

In this comprehensive guide, we'll explore how to build production-ready REST APIs that can scale to handle thousands of requests per second.

## Prerequisites

Before we dive in, make sure you have:
- Node.js 18+ installed
- Basic understanding of JavaScript/TypeScript
- Familiarity with HTTP concepts

## Setting Up the Project

Let's start by creating a new project:

\`\`\`bash
mkdir my-api && cd my-api
npm init -y
npm install express typescript @types/express ts-node
\`\`\`

## Creating the Server

Here's our basic Express server setup:

\`\`\`typescript
import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});
\`\`\`

## Error Handling Middleware

Proper error handling is crucial for production APIs:

\`\`\`typescript
interface AppError extends Error {
  statusCode: number;
  isOperational: boolean;
}

const errorHandler = (err: AppError, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Internal server error';
  
  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};
\`\`\`

## Conclusion

Building scalable APIs requires attention to:
1. Proper error handling
2. Input validation
3. Connection pooling
4. Caching strategies
5. Rate limiting

With these foundations in place, your API will be ready for production traffic.

---

*Thanks for reading! Feel free to reach out if you have questions.*
`,
    cover_image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=600&fit=crop",
    tags: ["Node.js", "API Design", "Backend"],
    read_time: "8 min read",
    published: true,
    published_at: "2025-01-10T00:00:00Z",
    created_at: "2025-01-10T00:00:00Z"
  },
  "mastering-typescript-react": {
    id: "2",
    slug: "mastering-typescript-react",
    title: "Mastering TypeScript: Advanced Patterns for React",
    excerpt: "Explore advanced TypeScript patterns including generics, utility types, and type-safe component design.",
    content: `
# Mastering TypeScript: Advanced Patterns for React

TypeScript has become an essential tool for building robust React applications. In this guide, we'll explore advanced patterns that will take your TypeScript skills to the next level.

## Generic Components

One of the most powerful TypeScript features is generics. Here's how to create reusable components:

\`\`\`typescript
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string;
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map((item) => (
        <li key={keyExtractor(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}
\`\`\`

## Utility Types

TypeScript provides powerful utility types:

\`\`\`typescript
// Pick only specific properties
type UserPreview = Pick<User, 'id' | 'name' | 'avatar'>;

// Make all properties optional
type PartialUser = Partial<User>;

// Make all properties required
type RequiredUser = Required<User>;

// Exclude specific properties
type UserWithoutPassword = Omit<User, 'password'>;
\`\`\`

## Discriminated Unions

Perfect for handling different states:

\`\`\`typescript
type LoadingState = { status: 'loading' };
type SuccessState<T> = { status: 'success'; data: T };
type ErrorState = { status: 'error'; error: string };

type AsyncState<T> = LoadingState | SuccessState<T> | ErrorState;

function renderState<T>(state: AsyncState<T>) {
  switch (state.status) {
    case 'loading':
      return <Spinner />;
    case 'success':
      return <Data data={state.data} />;
    case 'error':
      return <Error message={state.error} />;
  }
}
\`\`\`

## Conclusion

These advanced TypeScript patterns will help you write more maintainable and type-safe React applications.
`,
    cover_image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=1200&h=600&fit=crop",
    tags: ["TypeScript", "React", "Frontend"],
    read_time: "12 min read",
    published: true,
    published_at: "2025-01-05T00:00:00Z",
    created_at: "2025-01-05T00:00:00Z"
  },
  "mpesa-stk-push-guide": {
    id: "3",
    slug: "mpesa-stk-push-guide",
    title: "Implementing M-Pesa STK Push: A Complete Guide",
    excerpt: "Step-by-step tutorial on integrating M-Pesa payment gateway into your web applications with practical examples.",
    content: `
# Implementing M-Pesa STK Push: A Complete Guide

M-Pesa is the leading mobile money platform in Kenya. In this guide, we'll implement the STK Push feature for seamless payments.

## Prerequisites

1. Safaricom Developer Account
2. M-Pesa API credentials
3. Node.js backend

## Getting API Credentials

Visit the [Safaricom Developer Portal](https://developer.safaricom.co.ke) to:
1. Create an app
2. Get Consumer Key and Secret
3. Generate your shortcode

## Generating Access Token

\`\`\`typescript
async function getAccessToken() {
  const auth = Buffer.from(\`\${consumerKey}:\${consumerSecret}\`).toString('base64');
  
  const response = await fetch(
    'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
    {
      headers: { Authorization: \`Basic \${auth}\` }
    }
  );
  
  const data = await response.json();
  return data.access_token;
}
\`\`\`

## Initiating STK Push

\`\`\`typescript
async function initiateSTKPush(phoneNumber: string, amount: number) {
  const token = await getAccessToken();
  const timestamp = new Date().toISOString().replace(/[-:T.]/g, '').slice(0, 14);
  const password = Buffer.from(\`\${shortcode}\${passkey}\${timestamp}\`).toString('base64');
  
  const response = await fetch(
    'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
    {
      method: 'POST',
      headers: {
        Authorization: \`Bearer \${token}\`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: amount,
        PartyA: phoneNumber,
        PartyB: shortcode,
        PhoneNumber: phoneNumber,
        CallBackURL: callbackUrl,
        AccountReference: 'Payment',
        TransactionDesc: 'Payment'
      })
    }
  );
  
  return response.json();
}
\`\`\`

## Handling Callbacks

Always implement robust callback handling for payment confirmations.

## Conclusion

M-Pesa integration opens up your application to millions of mobile money users in Kenya and beyond.
`,
    cover_image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=600&fit=crop",
    tags: ["Payments", "M-Pesa", "Integration"],
    read_time: "15 min read",
    published: true,
    published_at: "2024-12-28T00:00:00Z",
    created_at: "2024-12-28T00:00:00Z"
  },
  "mysql-indexing-strategies": {
    id: "4",
    slug: "mysql-indexing-strategies",
    title: "Database Optimization: Indexing Strategies for MySQL",
    excerpt: "Deep dive into MySQL indexing, query optimization techniques, and performance monitoring for high-traffic applications.",
    content: `
# Database Optimization: Indexing Strategies for MySQL

Proper indexing is crucial for database performance. Let's explore strategies to optimize your MySQL queries.

## Understanding Index Types

### B-Tree Indexes
The default index type, ideal for:
- Equality comparisons (=)
- Range queries (<, >, BETWEEN)
- ORDER BY operations

\`\`\`sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_orders_date ON orders(created_at);
\`\`\`

### Composite Indexes
Perfect for queries filtering on multiple columns:

\`\`\`sql
CREATE INDEX idx_orders_user_status ON orders(user_id, status);
\`\`\`

## Index Selection Best Practices

1. **Index columns in WHERE clauses**
2. **Consider column cardinality** - high cardinality columns benefit more
3. **Use covering indexes** - include all columns needed by the query
4. **Avoid over-indexing** - each index adds write overhead

## Analyzing Query Performance

\`\`\`sql
EXPLAIN SELECT * FROM orders 
WHERE user_id = 123 AND status = 'completed';
\`\`\`

Look for:
- **type**: Should be 'ref' or 'const', not 'ALL'
- **rows**: Lower is better
- **Extra**: Avoid 'Using filesort'

## Conclusion

Strategic indexing can dramatically improve query performance while minimizing storage overhead.
`,
    cover_image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=1200&h=600&fit=crop",
    tags: ["MySQL", "Database", "Performance"],
    read_time: "10 min read",
    published: true,
    published_at: "2024-12-20T00:00:00Z",
    created_at: "2024-12-20T00:00:00Z"
  },
  "aws-deployment-guide": {
    id: "5",
    slug: "aws-deployment-guide",
    title: "Deploying to AWS: EC2, Docker, and CI/CD Pipeline",
    excerpt: "Complete walkthrough of setting up a production deployment pipeline with AWS services and GitHub Actions.",
    content: `
# Deploying to AWS: EC2, Docker, and CI/CD Pipeline

Learn how to deploy your applications to AWS with a robust CI/CD pipeline.

## Setting Up EC2

1. Launch an EC2 instance with Amazon Linux 2
2. Configure security groups
3. Set up SSH access

\`\`\`bash
# Connect to your instance
ssh -i "your-key.pem" ec2-user@your-instance-ip
\`\`\`

## Installing Docker

\`\`\`bash
sudo yum update -y
sudo amazon-linux-extras install docker
sudo service docker start
sudo usermod -a -G docker ec2-user
\`\`\`

## Dockerfile

\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
\`\`\`

## GitHub Actions Workflow

\`\`\`yaml
name: Deploy to AWS

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Build Docker image
        run: docker build -t myapp .
        
      - name: Deploy to EC2
        run: |
          # SSH and deploy commands
\`\`\`

## Conclusion

With this setup, every push to main automatically deploys your application to production.
`,
    cover_image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop",
    tags: ["AWS", "DevOps", "Docker"],
    read_time: "20 min read",
    published: true,
    published_at: "2024-12-15T00:00:00Z",
    created_at: "2024-12-15T00:00:00Z"
  },
  "realtime-socketio-features": {
    id: "6",
    slug: "realtime-socketio-features",
    title: "Building Real-time Features with Socket.io",
    excerpt: "Create live chat, notifications, and collaborative features using WebSockets and Socket.io.",
    content: `
# Building Real-time Features with Socket.io

Real-time features are essential for modern applications. Let's build them with Socket.io.

## Setting Up Socket.io

\`\`\`typescript
import { Server } from 'socket.io';
import http from 'http';

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});
\`\`\`

## Building Live Chat

\`\`\`typescript
// Server
socket.on('chat:message', (data) => {
  io.to(data.roomId).emit('chat:message', {
    id: Date.now(),
    userId: socket.userId,
    message: data.message,
    timestamp: new Date()
  });
});

// Client
socket.emit('chat:message', {
  roomId: 'general',
  message: 'Hello everyone!'
});
\`\`\`

## Real-time Notifications

\`\`\`typescript
// Send to specific user
io.to(\`user:\${userId}\`).emit('notification', {
  title: 'New message',
  body: 'You have a new message from John'
});
\`\`\`

## Conclusion

Socket.io makes it easy to add real-time features to your applications.
`,
    cover_image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop",
    tags: ["Socket.io", "Real-time", "WebSocket"],
    read_time: "14 min read",
    published: true,
    published_at: "2024-12-08T00:00:00Z",
    created_at: "2024-12-08T00:00:00Z"
  }
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const { toast } = useToast();
  const articleRef = useRef<HTMLDivElement>(null);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!articleRef.current) return;
      const el = articleRef.current;
      const rect = el.getBoundingClientRect();
      const totalHeight = el.scrollHeight;
      const scrolled = Math.max(0, -rect.top);
      const viewable = totalHeight - window.innerHeight;
      const pct = viewable > 0 ? Math.min(100, Math.round((scrolled / viewable) * 100)) : 0;
      setReadProgress(pct);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { data: post, isLoading } = useQuery({
    queryKey: ["blog-post", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();
      
      if (error) throw error;
      return data || (slug && samplePosts[slug]) || null;
    }
  });

  const { data: relatedPosts } = useQuery({
    queryKey: ["related-posts", post?.tags, slug],
    enabled: !!post,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("id, slug, title, excerpt, cover_image, tags, read_time, published_at")
        .eq("published", true)
        .neq("slug", slug!)
        .limit(3);
      
      if (error) throw error;
      if (data && data.length > 0) return data;

      // Fallback to sample posts
      return Object.values(samplePosts)
        .filter((p) => p.slug !== slug)
        .slice(0, 3)
        .map(({ id, slug, title, excerpt, cover_image, tags, read_time, published_at }) => ({
          id, slug, title, excerpt, cover_image, tags, read_time, published_at
        }));
    }
  });

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({ title: "Link copied!", description: "Share it with others." });
  };

  const shareOnTwitter = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(post?.title || "");
    trackSocialShare('twitter', post?.title);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank");
  };

  const shareOnLinkedIn = () => {
    const url = encodeURIComponent(window.location.href);
    trackSocialShare('linkedin', post?.title);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank");
  };

  const shareOnFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    trackSocialShare('facebook', post?.title);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
  };

  const shareOnWhatsApp = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`${post?.title || ""} - ${window.location.href}`);
    trackSocialShare('whatsapp', post?.title);
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  const contactOnWhatsApp = () => {
    trackWhatsAppClick('blog_post');
    window.open(`https://wa.me/254704617912`, "_blank");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 px-4 max-w-4xl mx-auto">
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-6 w-1/2 mb-8" />
          <Skeleton className="h-[400px] w-full mb-8" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <Link to="/blog">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={post.title}
        description={post.excerpt}
        image={post.cover_image || "/og-image.png"}
        url={`https://samuelmuthui.top/blog/${post.slug}`}
        type="article"
        publishedTime={post.published_at || post.created_at}
        tags={post.tags || []}
      />
      <ScrollProgress />
      
      {/* Reading Progress Indicator */}
      {readProgress > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-1 right-4 z-[61] bg-background/80 backdrop-blur-sm border border-border rounded-full px-3 py-1 flex items-center gap-2 shadow-lg"
        >
          <div className="w-8 h-8 relative">
            <svg className="w-8 h-8 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15" fill="none" stroke="hsl(var(--muted))" strokeWidth="3" />
              <circle
                cx="18" cy="18" r="15" fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="3"
                strokeDasharray={`${readProgress * 0.9425} 94.25`}
                strokeLinecap="round"
                className="transition-all duration-200"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-foreground">
              {readProgress}%
            </span>
          </div>
        </motion.div>
      )}

      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/blog">
              <Button variant="ghost" className="mb-8 hover:bg-primary/10">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to All Articles
              </Button>
            </Link>

            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags?.map((tag: string, index: number) => (
                <Badge key={index} variant="secondary" className="bg-primary/10 text-primary">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex items-center gap-6 text-muted-foreground mb-8">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(post.published_at || post.created_at).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric"
                })}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.read_time}
              </span>
            </div>

            {/* Share buttons */}
            <div className="flex items-center gap-2 mb-8">
              <span className="text-sm text-muted-foreground mr-2">Share:</span>
              <Button variant="ghost" size="icon" onClick={shareOnTwitter} title="Share on Twitter">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={shareOnLinkedIn} title="Share on LinkedIn">
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={shareOnFacebook} title="Share on Facebook">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={shareOnWhatsApp} title="Share on WhatsApp">
                <MessageCircle className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={copyLink} title="Copy link">
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cover Image */}
      {post.cover_image && (
        <section className="px-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-5xl mx-auto"
          >
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full h-[400px] object-cover rounded-3xl"
            />
          </motion.div>
        </section>
      )}

      {/* Content */}
      <section className="px-4 pb-20" ref={articleRef}>
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-4xl mx-auto prose prose-invert prose-lg max-w-none"
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              code({ node, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || "");
                const inline = !match;
                return !inline ? (
                  <SyntaxHighlighter
                    style={oneDark}
                    language={match[1]}
                    PreTag="div"
                    className="rounded-xl !bg-secondary/50 !p-6 my-6"
                  >
                    {String(children).replace(/\n$/, "")}
                  </SyntaxHighlighter>
                ) : (
                  <code className="bg-secondary/50 px-2 py-1 rounded text-primary" {...props}>
                    {children}
                  </code>
                );
              },
              h1: ({ children }) => (
                <h1 className="text-4xl font-bold mt-12 mb-6 text-foreground">{children}</h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-3xl font-bold mt-10 mb-4 text-foreground">{children}</h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-2xl font-bold mt-8 mb-3 text-foreground">{children}</h3>
              ),
              p: ({ children }) => (
                <p className="text-muted-foreground leading-relaxed mb-6">{children}</p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-6">{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground mb-6">{children}</ol>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-primary pl-6 italic text-muted-foreground my-6">
                  {children}
                </blockquote>
              ),
              a: ({ href, children }) => (
                <a href={href} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              ),
              hr: () => <hr className="border-border my-8" />
            }}
          >
            {post.content}
          </ReactMarkdown>
        </motion.article>
      </section>

      {/* Related Posts */}
      {relatedPosts && relatedPosts.length > 0 && (
        <section className="px-4 py-20 bg-secondary/20">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-primary/10">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Related Articles</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost.id} to={`/blog/${relatedPost.slug}`}>
                  <Card className="glass h-full hover:border-primary/30 transition-all group">
                    {relatedPost.cover_image && (
                      <div className="h-40 overflow-hidden rounded-t-lg">
                        <img
                          src={relatedPost.cover_image}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <CardContent className="p-4">
                      <h3 className="font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="glass-strong p-12 glow">
            <h2 className="text-2xl font-bold mb-4">Enjoyed this article?</h2>
            <p className="text-muted-foreground mb-6">
              Let's work together on your next project!
            </p>
            <Link to="/#contact">
              <Button size="lg" className="glow">
                Get in Touch
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPost;
