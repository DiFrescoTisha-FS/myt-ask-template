/**
 * Custom SEO Hook
 * 
 * LEARNING NOTE: This hook demonstrates how to create reusable logic
 * for managing SEO meta tags across your application. It uses the
 * react-helmet-async library to safely update the document head.
 * 
 * WHY THIS MATTERS: SEO is crucial for discoverability. Google and other
 * search engines use these meta tags to understand and rank your content.
 * 
 * @example
 * // In your page component:
 * useSEO({
 *   title: 'About Us',
 *   description: 'Learn about mytCreative and our mission',
 *   keywords: ['digital solutions', 'web development'],
 * });
 */

import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
}

// CONFIGURATION: Default SEO values for the entire application
// These serve as fallbacks when specific pages don't provide their own
const DEFAULT_SEO = {
  title: 'mytCreative - Digital Solutions',
  description: 'Advancing future generations of digital creative minds',
  keywords: ['mytCreative', 'digital solutions', 'web development', 'technology'],
  image: '/og-image.jpg', // TODO: Add your Open Graph image
  type: 'website' as const,
};

export function useSEO(props: SEOProps = {}) {
  const {
    title = DEFAULT_SEO.title,
    description = DEFAULT_SEO.description,
    keywords = DEFAULT_SEO.keywords,
    image = DEFAULT_SEO.image,
    url = window.location.href,
    type = DEFAULT_SEO.type,
  } = props;

  // PATTERN: Construct the full page title with your brand
  // This ensures brand consistency across all pages
  const fullTitle = title === DEFAULT_SEO.title 
    ? title 
    : `${title} | mytCreative`;

  // LEARNING NOTE: We use useEffect to track page views
  // In production, you'd send this to Google Analytics or similar
  useEffect(() => {
    if (import.meta.env.DEV) {
      console.log(`[SEO] Page view: ${fullTitle}`);
    }
    
    // TODO(ENHANCEMENT): Add Google Analytics tracking here
    // Example: gtag('event', 'page_view', { page_title: fullTitle });
  }, [fullTitle]);

  return (
    <Helmet>
      {/* BASIC META TAGS - Essential for SEO */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ')} />
      
      {/* OPEN GRAPH TAGS - For social media sharing (Facebook, LinkedIn) */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      
      {/* TWITTER CARD TAGS - For Twitter/X sharing */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* CANONICAL URL - Prevents duplicate content issues */}
      <link rel="canonical" href={url} />
      
      {/* STRUCTURED DATA - Helps search engines understand your content */}
      {/* TODO(ENHANCEMENT): Add JSON-LD structured data for rich snippets */}
    </Helmet>
  );
}

/**
 * BEST PRACTICES for SEO:
 * 
 * 1. UNIQUE TITLES: Each page should have a unique, descriptive title (50-60 chars)
 * 2. META DESCRIPTIONS: Write compelling descriptions (150-160 chars) with keywords
 * 3. OPEN GRAPH IMAGES: Use 1200x630px images for optimal social sharing
 * 4. CANONICAL URLS: Always set canonical URLs to avoid duplicate content penalties
 * 5. STRUCTURED DATA: Implement JSON-LD for rich snippets in search results
 * 
 * TESTING TOOLS:
 * - Google's Rich Results Test: https://search.google.com/test/rich-results
 * - Facebook's Sharing Debugger: https://developers.facebook.com/tools/debug/
 * - Twitter Card Validator: https://cards-dev.twitter.com/validator
 */