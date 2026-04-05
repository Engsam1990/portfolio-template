import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const TOPICS = [
  "Building RESTful APIs with Node.js and Express",
  "React Performance Optimization Techniques",
  "TypeScript Advanced Patterns and Best Practices",
  "Integrating M-Pesa Payments in Web Applications",
  "AWS Lambda and Serverless Architecture",
  "PostgreSQL Query Optimization",
  "Real-time Applications with WebSockets",
  "Authentication and Authorization Best Practices",
  "Docker and Container Orchestration for Developers",
  "CI/CD Pipelines with GitHub Actions",
  "Next.js vs Vite: Choosing the Right Tool",
  "Database Design Patterns for Scalable Apps",
  "CSS Grid and Flexbox Layout Mastery",
  "API Security: Preventing Common Vulnerabilities",
  "State Management in Modern React Apps",
  "Building Progressive Web Apps (PWAs)",
  "GraphQL vs REST: When to Use Which",
  "Tailwind CSS Tips for Production Apps",
  "MySQL to PostgreSQL Migration Strategies",
  "Monitoring and Logging for Production Apps",
  "Building E-commerce Platforms with React",
  "Mobile-First Design Principles",
  "Caching Strategies for Web Applications",
  "Microservices Architecture Patterns",
  "Testing Strategies for Full Stack Applications",
  "Deploying to AWS EC2 with cPanel",
  "Building Dashboards with React and Chart.js",
  "SEO Optimization for Single Page Applications",
  "Working with Supabase for Backend Development",
  "Kenyan Tech Ecosystem and Opportunities",
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function calculateReadTime(content: string): string {
  const words = content.split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  return `${minutes} min read`;
}

async function verifyAdmin(req: Request): Promise<boolean> {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return false;

  const authClient = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: authHeader } } }
  );

  const token = authHeader.replace("Bearer ", "");
  const { data: claimsData, error: claimsError } = await authClient.auth.getUser(token);
  if (claimsError || !claimsData?.user) return false;

  const { data: roleData } = await authClient
    .from("user_roles")
    .select("role")
    .eq("user_id", claimsData.user.id)
    .eq("role", "admin")
    .maybeSingle();

  return !!roleData;
}

async function generateCoverImage(
  title: string,
  tags: string[],
  LOVABLE_API_KEY: string,
  supabase: ReturnType<typeof createClient>
): Promise<string | null> {
  try {
    const prompt = `Create a modern, professional tech blog cover image for an article titled "${title}". The image should feature abstract technology elements related to ${tags.join(", ")}. Use a dark, sophisticated color palette with vibrant accent colors. Include subtle code elements, geometric patterns, or circuit-like designs. The image should be clean and suitable as a blog header. No text in the image.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3.1-flash-image-preview",
        messages: [{ role: "user", content: prompt }],
        modalities: ["image", "text"],
      }),
    });

    if (!response.ok) {
      console.error("Image generation failed:", response.status);
      return null;
    }

    const data = await response.json();
    const imageUrl = data.choices?.[0]?.message?.images?.[0]?.image_url?.url;
    if (!imageUrl) {
      console.error("No image in AI response");
      return null;
    }

    // Extract base64 data and upload to storage
    const base64Data = imageUrl.replace(/^data:image\/\w+;base64,/, "");
    const imageBytes = Uint8Array.from(atob(base64Data), (c) => c.charCodeAt(0));
    const fileName = `cover-${Date.now()}.png`;

    const { error: uploadError } = await supabase.storage
      .from("blog-covers")
      .upload(fileName, imageBytes, { contentType: "image/png", upsert: false });

    if (uploadError) {
      console.error("Upload error:", uploadError.message);
      return null;
    }

    const { data: publicUrl } = supabase.storage.from("blog-covers").getPublicUrl(fileName);
    console.log("Cover image generated:", publicUrl.publicUrl);
    return publicUrl.publicUrl;
  } catch (err) {
    console.error("Cover image generation error:", err);
    return null;
  }
}

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const isCronTrigger = typeof body.trigger === "string" && body.trigger.startsWith("cron-");

    if (!isCronTrigger) {
      const isAdmin = await verifyAdmin(req);
      if (!isAdmin) {
        return new Response(
          JSON.stringify({ error: "Unauthorized" }),
          { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
      }
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const topic = TOPICS[Math.floor(Math.random() * TOPICS.length)];
    console.log(`Generating blog post about: "${topic}" (trigger: ${body.trigger || "manual"})`);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content: `You are a senior full-stack developer named Samuel Mwaniki Muthui writing technical blog posts. Write in first person, sharing practical experience. Use markdown formatting with code examples. Posts should be 1000-1500 words, educational and actionable. Include real-world scenarios from building web apps in the Kenyan tech ecosystem when relevant.`,
          },
          {
            role: "user",
            content: `Write a detailed, high-quality technical blog post about: "${topic}". Include:
- A compelling introduction with a real-world problem
- Multiple sections with clear headings
- At least 3 practical code examples
- Best practices and common pitfalls
- A conclusion with actionable takeaways`,
          },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "create_blog_post",
              description: "Create a structured blog post with all required fields.",
              parameters: {
                type: "object",
                properties: {
                  title: { type: "string", description: "Engaging blog post title" },
                  excerpt: { type: "string", description: "1-2 sentence summary (max 200 chars)" },
                  content: { type: "string", description: "Full blog post content in markdown" },
                  tags: { type: "array", items: { type: "string" }, description: "3-4 relevant tags" },
                },
                required: ["title", "excerpt", "content", "tags"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "create_blog_post" } },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) throw new Error("No tool call in AI response");

    const args = JSON.parse(toolCall.function.arguments);
    const { title, excerpt, content, tags } = args;

    // Generate cover image in parallel with slug/readtime calculation
    const coverImagePromise = generateCoverImage(title, tags, LOVABLE_API_KEY, supabase);

    const slug = slugify(title) + "-" + Date.now();
    const readTime = calculateReadTime(content);

    const coverImage = await coverImagePromise;

    const { error: insertError } = await supabase.from("blog_posts").insert({
      title,
      slug,
      excerpt,
      content,
      tags,
      read_time: readTime,
      cover_image: coverImage,
      published: true,
      published_at: new Date().toISOString(),
    });

    if (insertError) throw insertError;

    console.log(`Blog post generated: "${title}" (${readTime}) cover: ${coverImage ? "yes" : "no"}`);

    return new Response(
      JSON.stringify({ success: true, title, slug, hasCoverImage: !!coverImage }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error generating blog post:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Failed to generate blog post" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
