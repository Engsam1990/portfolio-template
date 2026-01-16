import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  author?: string;
  tags?: string[];
}

const SEO = ({
  title = "Samuel Mwaniki Muthui | Full-Stack Developer & Software Engineer",
  description = "Expert Full-Stack Developer specializing in React, Node.js, TypeScript, and cloud solutions. Building scalable web applications and innovative digital experiences.",
  image = "/og-image.png",
  url = "https://samuelmuthui.top",
  type = "website",
  publishedTime,
  author = "Samuel Mwaniki Muthui",
  tags = [],
}: SEOProps) => {
  const fullTitle = title.includes("Samuel") ? title : `${title} | Samuel Mwaniki Muthui`;
  
  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="author" content={author} />
      {tags.length > 0 && <meta name="keywords" content={tags.join(', ')} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image.startsWith('http') ? image : `https://samuelmuthui.top${image}`} />
      <meta property="og:site_name" content="Samuel Mwaniki Muthui Portfolio" />
      
      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === 'article' && author && (
        <meta property="article:author" content={author} />
      )}
      {type === 'article' && tags.map((tag, index) => (
        <meta key={index} property="article:tag" content={tag} />
      ))}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image.startsWith('http') ? image : `https://samuelmuthui.top${image}`} />
      <meta name="twitter:creator" content="@samuelmuthui" />

      {/* Canonical */}
      <link rel="canonical" href={url} />
    </Helmet>
  );
};

export default SEO;