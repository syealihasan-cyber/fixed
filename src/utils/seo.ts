/**
 * SEO Utility for Verde Hut
 * Manages dynamic meta tags, structured data, and SEO optimizations
 */

export interface SEOData {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  ogImage?: string;
  twitterImage?: string;
}

/**
 * Update document meta tags dynamically
 */
export const updateMetaTags = (seoData?: SEOData) => {
  if (!seoData) return;
  // Update title
  document.title = seoData.title;
  
  // Update or create meta description
  updateOrCreateMeta('name', 'description', seoData.description);
  
  // Update or create keywords
  if (seoData.keywords) {
    updateOrCreateMeta('name', 'keywords', seoData.keywords.join(', '));
  }
  
  // Update canonical URL
  if (seoData.canonical) {
    updateOrCreateMeta('rel', 'canonical', seoData.canonical, true);
  }
  
  // Open Graph tags
  updateOrCreateMeta('property', 'og:title', seoData.title);
  updateOrCreateMeta('property', 'og:description', seoData.description);
  if (seoData.ogImage) {
    updateOrCreateMeta('property', 'og:image', seoData.ogImage);
  }
  
  // Twitter Card tags
  updateOrCreateMeta('name', 'twitter:title', seoData.title);
  updateOrCreateMeta('name', 'twitter:description', seoData.description);
  if (seoData.twitterImage) {
    updateOrCreateMeta('name', 'twitter:image', seoData.twitterImage);
  }
};

/**
 * Helper function to update or create meta tags
 */
const updateOrCreateMeta = (
  attrType: string,
  attrValue: string,
  content: string,
  isRel = false
) => {
  const selector = isRel 
    ? `link[${attrType}="${attrValue}"]`
    : `meta[${attrType}="${attrValue}"]`;
  
  let element = document.querySelector(selector) as HTMLMetaElement | HTMLLinkElement;
  
  if (element) {
    if ('content' in element) {
      (element as HTMLMetaElement).content = content;
    } else if ('href' in element) {
      (element as HTMLLinkElement).href = content;
    }
  } else {
    if (isRel) {
      const link = document.createElement('link');
      link.setAttribute(attrType, attrValue);
      link.setAttribute('href', content);
      document.head.appendChild(link);
    } else {
      const meta = document.createElement('meta');
      meta.setAttribute(attrType, attrValue);
      meta.setAttribute('content', content);
      document.head.appendChild(meta);
    }
  }
};

/**
 * Lazy load images with intersection observer
 */
export const initLazyLoading = () => {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            img.classList.add('loaded');
          }
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
};

/**
 * Preload critical resources
 */
export const preloadResources = () => {
  const criticalResources = [
    { href: '/fonts/primary-font.woff2', as: 'font', type: 'font/woff2' },
    { href: '/images/hero-bg.jpg', as: 'image' },
  ];

  criticalResources.forEach(resource => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = resource.href;
    if (resource.as) link.setAttribute('as', resource.as);
    if (resource.type) link.setAttribute('type', resource.type);
    document.head.appendChild(link);
  });
};

/**
 * Add structured data dynamically
 */
export const addStructuredData = (data: Record<string, any>) => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.text = JSON.stringify(data);
  document.head.appendChild(script);
};

/**
 * Track page views for analytics
 */
export const trackPageView = (path?: string) => {
  if (!path) path = window.location.pathname;
  if (typeof window !== 'undefined') {
    // Google Analytics
    if ((window as any).gtag) {
      (window as any).gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: path,
      });
    }
    
    // Facebook Pixel
    if ((window as any).fbq) {
      (window as any).fbq('track', 'PageView');
    }
  }
};

/**
 * Generate SEO-friendly slug from text
 */
export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

/**
 * Optimize images for web
 */
export const optimizeImage = (
  src: string,
  width = 1200,
  height = 630,
  quality = 80
): string => {
  // If using a CDN like Cloudinary or Imgix, transform the URL
  // Example for Cloudinary:
  const params = `w_${width},h_${height},q_${quality}`;
  
  // Check if src is already a Cloudinary URL
  if (src.includes('cloudinary.com')) {
    return src.replace('/upload/', `/upload/${params}/`);
  }
  
  // Check if src is an Imgix URL
  if (src.includes('imgix.net')) {
    const separator = src.includes('?') ? '&' : '?';
    return `${src}${separator}w=${width}&h=${height}&q=${quality}`;
  }
  
  // For local images or other URLs, return original src
  // In production, you would proxy these through an image optimization service
  return src;
};

/**
 * Check if page is being prerendered for SEO
 */
export const isPrerendering = (): boolean => {
  return navigator.userAgent.toLowerCase().includes('prerender');
};

/**
 * Set language and locale
 */
export const setLocale = (locale: string) => {
  document.documentElement.lang = locale;
  document.documentElement.setAttribute('xml:lang', locale);
};

/**
 * Manage hreflang tags for multilingual support
 */
export const addHreflang = (href: string, lang: string) => {
  const link = document.createElement('link');
  link.rel = 'alternate';
  link.hreflang = lang;
  link.href = href;
  document.head.appendChild(link);
};
