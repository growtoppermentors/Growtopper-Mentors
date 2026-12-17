import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import the combined blogs & exams/scholarships guide data
import { blogs } from './src/data/blogs.js';
import { examsData, scholarshipsData } from './src/data/examsAndScholarshipsData.js';

const dynamicGuides = [...examsData, ...scholarshipsData].filter(
  (g) => g.link && g.link.startsWith('/exams-scholarships/guide/')
);

const distDir = path.resolve(__dirname, 'dist');
const indexPath = path.resolve(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error("index.html not found in dist. Make sure to run vite build first.");
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexPath, 'utf-8');

const SITE_ORIGIN = 'https://www.growtopper.app';

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const safeJsonLd = (obj) => JSON.stringify(obj).replace(/<\//g, '<\\/');

const buildRouteJsonLd = (meta, absoluteImage) => {
  const pageUrl = `${SITE_ORIGIN}${meta.urlPath}`;
  const cleanTitle = (meta.title || '').replace(/\s*\|\s*Growtopper(\s*Mentors)?$/i, '').trim() || meta.title;
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` }
  ];

  if (meta.urlPath.startsWith('/blog/') && meta.urlPath !== '/blog') {
    breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_ORIGIN}/blog` });
    breadcrumbItems.push({ '@type': 'ListItem', position: 3, name: cleanTitle, item: pageUrl });
  } else if (meta.urlPath.startsWith('/exams-scholarships/guide/')) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Exams & Scholarships',
      item: `${SITE_ORIGIN}/exams-scholarships`
    });
    breadcrumbItems.push({ '@type': 'ListItem', position: 3, name: cleanTitle, item: pageUrl });
  } else if (meta.urlPath !== '/') {
    breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: cleanTitle, item: pageUrl });
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems
  };

  let primarySchema;
  let extraSchema = null;
  if (meta.type === 'article') {
    primarySchema = {
      '@context': 'https://schema.org',
      '@type': meta.urlPath.startsWith('/blog/') ? 'BlogPosting' : 'Article',
      headline: cleanTitle,
      description: meta.description,
      image: absoluteImage ? [absoluteImage] : [`${SITE_ORIGIN}/og-home.png`],
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      ...(meta.datePublished ? { datePublished: meta.datePublished, dateModified: meta.datePublished } : {}),
      author: {
        '@type': meta.author ? 'Person' : 'Organization',
        name: meta.author || 'Growtopper Academic Research'
      },
      publisher: {
        '@type': 'Organization',
        name: 'Growtopper Mentors',
        logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/logo.png` }
      }
    };
  } else if (meta.urlPath === '/aimentor') {
    primarySchema = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Growtopper 1-1 AI Mentor',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      url: pageUrl,
      description: meta.description,
      audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
        description: '3-Day Free Trial for Grades 6-12'
      }
    };
    extraSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Does AI Mentor give away homework answers to copy, or make my child think?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It teaches through guided Socratic steps. Mentors explain one logical step at a time on the whiteboard and run 5-second Quick Checks so students understand concepts rather than copy-pasting solutions.'
          }
        },
        {
          '@type': 'Question',
          name: 'Do I need a card or UPI autopay for the 3-day free trial? What happens on Day 4?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No card or payment mandate is collected to start the 3-day trial, and there is zero automatic charge on Day 4. You can review mentorship options upfront on the Pricing page.'
          }
        },
        {
          '@type': 'Question',
          name: 'Which classes and school boards are supported?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Growtopper AI Mentor supports students in Grades 6–12 across CBSE, ICSE, NCERT, and major Indian state boards, alongside 6 life and future-skill mentors.'
          }
        },
        {
          '@type': 'Question',
          name: 'Is my child’s voice, camera, and study data safe under India’s DPDP Act 2023?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Microphone and notebook camera permissions remain off until explicitly tapped by the student, behavioral ad tracking of minors is disabled, and parents can manage consent or request erasure via /privacy-rights.'
          }
        }
      ]
    };
  } else {
    primarySchema = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: meta.title,
      description: meta.description,
      url: pageUrl,
      isPartOf: { '@type': 'WebSite', name: 'Growtopper', url: `${SITE_ORIGIN}/` }
    };
  }

  return `<script type="application/ld+json">${safeJsonLd(primarySchema)}</script>\n    <script type="application/ld+json">${safeJsonLd(breadcrumbSchema)}</script>${extraSchema ? `\n    <script type="application/ld+json">${safeJsonLd(extraSchema)}</script>` : ''}`;
};

const generateHtml = (meta) => {
  let html = baseHtml;
  
  // Ensure absolute image URL on canonical www origin (zero 308 redirects for social crawlers)
  let absoluteImage = meta.image;
  if (absoluteImage && absoluteImage.startsWith('/')) {
    absoluteImage = `${SITE_ORIGIN}${absoluteImage}`;
  } else if (absoluteImage && absoluteImage.startsWith('https://www.growtopper.app/')) {
    absoluteImage = absoluteImage.replace('https://www.growtopper.app/', `${SITE_ORIGIN}/`);
  }
  const ogType = meta.type || 'website';

  // Replace Title
  html = html.replace(/<title>.*?<\/title>/gi, `<title>${meta.title}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content=".*?"\s*\/?>/gi, `<meta name="description" content="${meta.description.replace(/"/g, '&quot;')}" />`);
  
  // Replace OG Tags (using regex to catch existing meta tags)
  html = html.replace(/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/gi, `<meta property="og:title" content="${meta.title.replace(/"/g, '&quot;')}" />`);
  html = html.replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/gi, `<meta property="og:description" content="${meta.description.replace(/"/g, '&quot;')}" />`);
  // Replace OG Tags
  html = html.replace(/<meta\s+property="og:type"\s+content=".*?"\s*\/?>/gi, `<meta property="og:type" content="${ogType}" />`);
  html = html.replace(/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/gi, `<meta property="og:title" content="${meta.title.replace(/"/g, '&quot;')}" />`);
  html = html.replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/gi, `<meta property="og:description" content="${meta.description.replace(/"/g, '&quot;')}" />`);
  if (absoluteImage) {
    const safeImg = absoluteImage.replace(/"/g, '&quot;');
    const imgType = absoluteImage.includes('.jpg') || absoluteImage.includes('.jpeg') ? 'image/jpeg' : 'image/png';
    html = html.replace(/<meta\s+property="og:image"\s+content=".*?"\s*\/?>/gi, `<meta property="og:image" content="${safeImg}" />`);
    html = html.replace(/<meta\s+property="og:image:secure_url"\s+content=".*?"\s*\/?>/gi, `<meta property="og:image:secure_url" content="${safeImg}" />`);
    html = html.replace(/<meta\s+property="og:image:type"\s+content=".*?"\s*\/?>/gi, `<meta property="og:image:type" content="${imgType}" />`);
  }
  html = html.replace(/<meta\s+property="og:image:alt"\s+content=".*?"\s*\/?>/gi, `<meta property="og:image:alt" content="${meta.title.replace(/"/g, '&quot;')}" />`);
  html = html.replace(/<meta\s+property="og:url"\s+content=".*?"\s*\/?>/gi, `<meta property="og:url" content="${SITE_ORIGIN}${meta.urlPath}" />`);
  
  // Replace Twitter Tags
  html = html.replace(/<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/gi, `<meta name="twitter:title" content="${meta.title.replace(/"/g, '&quot;')}" />`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/gi, `<meta name="twitter:description" content="${meta.description.replace(/"/g, '&quot;')}" />`);
  if (absoluteImage) {
    html = html.replace(/<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/gi, `<meta name="twitter:image" content="${absoluteImage}" />`);
  }

  // Replace Canonical
  html = html.replace(/<link\s+rel="canonical"\s+href=".*?"\s*\/?>/gi, `<link rel="canonical" href="${SITE_ORIGIN}${meta.urlPath}" />`);

  // Replace Home Course/FAQ/Breadcrumb schema on subpages with route-specific Schema.org JSON-LD
  if (meta.urlPath !== '/') {
    const schemaBlockRegex = /<!-- ===== STRUCTURED DATA: Course \/ EducationalOccupationalProgram ===== -->[\s\S]*?<!-- ===== STRUCTURED DATA: BreadcrumbList ===== -->[\s\S]*?<\/script>/i;
    html = html.replace(schemaBlockRegex, buildRouteJsonLd(meta, absoluteImage));
  }

  // Provide clean semantic <noscript> fallback inside #root for non-JS crawlers (zero visual flash)
  const heading = escapeHtml((meta.title || '').replace(/\s*\|\s*Growtopper(\s*Mentors)?$/i, '').trim() || meta.title);
  const summary = escapeHtml(meta.description || '');
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><noscript><main style="max-width:720px;margin:48px auto;padding:0 20px;font-family:system-ui,sans-serif"><h1>${heading}</h1><p>${summary}</p><nav><a href="https://www.growtopper.app/">Home</a> · <a href="https://www.growtopper.app/aimentor">1-1 AI Mentor</a> · <a href="https://www.growtopper.app/30-days-growth-challenge">30 Days Growth Challenge</a> · <a href="https://www.growtopper.app/pricing">Pricing</a> · <a href="https://www.growtopper.app/exams-scholarships">Exams &amp; Scholarships</a> · <a href="https://www.growtopper.app/blog">Blog</a> · <a href="https://www.growtopper.app/privacy-rights">DPDP Parent Rights</a></nav></main></noscript></div>`
  );

  return html;
};

// --- 1. GENERATE STATIC PAGES FOR MAIN ROUTES ---
const mainPages = [
  {
    path: '/pitchdeck',
    title: 'Pitch Deck | Growtopper Mentors',
    description: "Official open pitch deck for Growtopper Mentors — India's 1-on-1 mentorship & live AI Classroom platform for Grades 6–12.",
    urlPath: '/pitchdeck',
    image: 'https://www.growtopper.app/og-home.png'
  },
  {
    path: '/aimentor',
    title: '1-1 AI Mentor | Grades 6–12 Live Voice & Whiteboard Learning | Growtopper',
    description: 'Growtopper 1-1 AI Mentor for Grades 6–12 (CBSE, ICSE, NCERT). Live voice tutoring, notebook camera help, auto whiteboard, and chapter quizzes.',
    urlPath: '/aimentor',
    image: 'https://www.growtopper.app/og-aimentor.png'
  },
  {
    path: '/30-days-growth-challenge',
    title: '30 Days Growth Challenge | Growtopper Mentors',
    description: 'Master Math, Science, AI, and Business in just 30 days. Join the #1 mentor-led student growth program in India.',
    urlPath: '/30-days-growth-challenge',
    image: 'https://www.growtopper.app/og-30-days.png'
  },
  {
    path: '/1-1-clarity-session-call',
    title: '1-1 Clarity Session Call | Growtopper Mentors',
    description: 'Book a 1-on-1 Clarity Session with an expert mentor. Get an AI-driven SWOT analysis and a personalized growth roadmap for your child.',
    urlPath: '/1-1-clarity-session-call',
    image: 'https://www.growtopper.app/og-clarity-session.png'
  },
  {
    path: '/pricing',
    title: 'Pricing & Plans | Growtopper Mentors',
    description: 'View pricing for our Clarity Session, 30-Day Growth Challenge, and Elite/Pro Long-Term Mentorship plans.',
    urlPath: '/pricing',
    image: 'https://www.growtopper.app/og-pricing.png'
  },
  {
    path: '/syllabus',
    title: 'Curriculum & Syllabus | Growtopper Mentors',
    description: 'Explore the full 30-day curriculum covering Mathematics, Science, Technology, Financial Literacy, and Communication skills.',
    urlPath: '/syllabus',
    image: 'https://www.growtopper.app/og-syllabus.png'
  },
  {
    path: '/blog',
    title: 'Blog & Resources | Growtopper Mentors',
    description: 'Insights, tips, and strategies for students and parents on education, career building, and holistic growth.',
    urlPath: '/blog',
    image: 'https://www.growtopper.app/og-blog.png'
  },
  {
    path: '/oav2027',
    title: 'OAV Admission 2027: Complete Guide | Growtopper',
    description: 'Everything you need to know about the Odisha Adarsha Vidyalaya Entrance Test (OAVET) 2027. Official guidelines, dates, and eligibility.',
    urlPath: '/oav2027',
    image: 'https://www.growtopper.app/images/oav2027-preview.jpg'
  },
  {
    path: '/jnv2027',
    title: 'JNV Admission 2027: Class 9 & 11 Guide | Growtopper',
    description: 'Everything you need to know about Jawahar Navodaya Vidyalaya lateral entry for Class IX & XI 2027. Official guidelines, dates, and eligibility.',
    urlPath: '/jnv2027',
    image: 'https://www.growtopper.app/images/jnv2027-preview.jpg'
  },
  {
    path: '/exams-scholarships',
    title: 'Top Exams & Scholarships 2027 | Growtopper',
    description: 'Discover and track the best school-level entrance exams (OAV, JNV, Sainik School) and government scholarships (NMMS, PMST, NTSE).',
    urlPath: '/exams-scholarships',
    image: 'https://www.growtopper.app/images/exams-preview.jpg'
  },
  {
    path: '/aissee2027',
    title: 'Sainik School Entrance Exam (AISSEE) 2027 Guide | Growtopper',
    description: 'Complete research playbook for All India Sainik School Entrance Exam (AISSEE) 2027. Get eligibility, exam pattern, dates, and syllabus for Class 6 & 9.',
    urlPath: '/aissee2027',
    image: 'https://www.growtopper.app/images/aissee2027-preview.jpg'},
    {
      path: '/shreshta2027',
      title: 'SHRESHTA (NETS) 2027 Entrance Exam Guide | Growtopper',
      description: 'Complete syllabus, dates, and eligibility for the SHRESHTA National Entrance Test (NETS) 2027 for SC students.',
      urlPath: '/shreshta2027',
      image: 'https://www.growtopper.app/images/exams-preview.jpg'
    },
    {
      path: '/privacy-policy',
      title: 'Privacy Policy | Growtopper Mentors',
      description: 'DPDP Act 2023 compliant Privacy Policy & Verifiable Parental Consent framework for Growtopper Education.',
      urlPath: '/privacy-policy',
      image: 'https://www.growtopper.app/og-home.png'
    },
    {
      path: '/privacy-rights',
      title: 'DPDP Parent Rights & Consent Portal | Growtopper Mentors',
      description: 'Verify signed DPDP Act 2023 parental consent receipts, request a student data summary, update details, withdraw consent, or file a grievance hassle-free.',
      urlPath: '/privacy-rights',
      image: 'https://www.growtopper.app/og-home.png'
    },
    {
      path: '/terms-of-service',
      title: 'Terms of Service | Growtopper Mentors',
      description: 'Fair, transparent Terms of Service for parents, students & Growtopper Education across Mentorship, AI Classroom & Pricing.',
      urlPath: '/terms-of-service',
      image: 'https://www.growtopper.app/og-home.png'
    }
  ];

mainPages.forEach(page => {
  const specificDir = path.resolve(distDir, page.path.replace(/^\//, '')); // remove leading slash
  if (!fs.existsSync(specificDir)) {
    fs.mkdirSync(specificDir, { recursive: true });
  }
  const html = generateHtml(page);
  fs.writeFileSync(path.resolve(specificDir, 'index.html'), html);
});
console.log(`Successfully generated static HTML pages for ${mainPages.length} main routes!`);

// --- 2. GENERATE STATIC PAGES FOR BLOGS ---
const blogDir = path.resolve(distDir, 'blog');
if (!fs.existsSync(blogDir)) {
  fs.mkdirSync(blogDir, { recursive: true });
}

let count = 0;
blogs.forEach(blog => {
  const specificDir = path.resolve(blogDir, blog.slug);
  if (!fs.existsSync(specificDir)) {
    fs.mkdirSync(specificDir, { recursive: true });
  }
  
  const meta = {
    type: 'article',
    title: `${blog.title} | Growtopper Mentors`,
    description: blog.excerpt,
    image: blog.image,
    author: blog.author,
    datePublished: blog.date ? new Date(blog.date).toISOString().split('T')[0] : undefined,
    urlPath: `/blog/${blog.slug}`
  };

  const html = generateHtml(meta);
  fs.writeFileSync(path.resolve(specificDir, 'index.html'), html);
  count++;
});

console.log(`Successfully generated static HTML pages for ${count} blogs!`);

// --- 2b. GENERATE STATIC PAGES FOR EXAM & SCHOLARSHIP GUIDES ---
let guideCount = 0;
dynamicGuides.forEach(guide => {
  const relPath = guide.link.replace(/^\//, '');
  const specificDir = path.resolve(distDir, relPath);
  if (!fs.existsSync(specificDir)) {
    fs.mkdirSync(specificDir, { recursive: true });
  }
  const meta = {
    type: 'article',
    title: `${guide.title} 2027 Guide | Growtopper`,
    description: guide.tagline || `${guide.title} eligibility, 2026-2027 dates, syllabus/benefits, and step-by-step application guide.`,
    image: 'https://www.growtopper.app/images/exams-preview.jpg',
    urlPath: guide.link
  };
  fs.writeFileSync(path.resolve(specificDir, 'index.html'), generateHtml(meta));
  guideCount++;
});
console.log(`Successfully generated static HTML pages for ${guideCount} exam/scholarship guides!`);


// --- 3. APPEND BLOGS TO SITEMAP.XML ---
const sitemapPath = path.resolve(__dirname, 'public/sitemap.xml');
const distSitemapPath = path.resolve(distDir, 'sitemap.xml');

let sitemapContent = '';
if (fs.existsSync(distSitemapPath)) {
  sitemapContent = fs.readFileSync(distSitemapPath, 'utf-8');
} else if (fs.existsSync(sitemapPath)) {
  sitemapContent = fs.readFileSync(sitemapPath, 'utf-8');
}

if (sitemapContent) {
  let blogUrls = '';
  const today = new Date().toISOString().split('T')[0];
  blogs.forEach(blog => {
    const lastmod = blog.date ? new Date(blog.date).toISOString().split('T')[0] : today;
    blogUrls += `
  <url>
    <loc>https://www.growtopper.app/blog/${blog.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
  });
  dynamicGuides.forEach(guide => {
    blogUrls += `
  <url>
    <loc>https://www.growtopper.app${guide.link}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
  });
  
  sitemapContent = sitemapContent.replace('</urlset>', blogUrls + '\n</urlset>');
  fs.writeFileSync(distSitemapPath, sitemapContent);
  console.log('Successfully updated sitemap.xml with blog URLs!');
}

// --- 4. INLINE CRITICAL CSS ---
try {
  const assetsDir = path.resolve(distDir, 'assets');
  if (fs.existsSync(assetsDir)) {
    const files = fs.readdirSync(assetsDir);
    const match = baseHtml.match(/href="\/assets\/(index-[^"]+\.css)"/); const cssFile = (match && match[1]) || files.find(f => f.startsWith('index-') && f.endsWith('.css'));
    if (cssFile) {
      const cssPath = path.resolve(assetsDir, cssFile);
      const cssContent = fs.readFileSync(cssPath, 'utf8');
      
      // Function to inline CSS in a given HTML file
      const inlineCssInFile = (filePath) => {
        if (fs.existsSync(filePath)) {
          let html = fs.readFileSync(filePath, 'utf8');
          // Replace the <link rel="stylesheet"> with <style>
          const linkRegex = new RegExp(`<link\\s+rel="stylesheet"\\s+crossorigin\\s+href="/assets/${cssFile}"\\s*>`, 'i');
          html = html.replace(linkRegex, `<style>${cssContent}</style>`);
          fs.writeFileSync(filePath, html);
        }
      };
      
      // Inline in main index.html
      if (fs.existsSync(indexPath)) {
        const homeHtml = fs.readFileSync(indexPath, 'utf8').replace(
          '<div id="root"></div>',
          '<div id="root"><noscript><main style="max-width:720px;margin:48px auto;padding:0 20px;font-family:system-ui,sans-serif"><h1>Growtopper Mentors — Mentor for Everything (Grades 6–12)</h1><p>India\'s first mentor-led student growth and 1-on-1 AI tutoring platform for Grades 6–12 across CBSE, ICSE, and NCERT.</p><nav><a href="https://www.growtopper.app/aimentor">1-1 AI Mentor</a> · <a href="https://www.growtopper.app/30-days-growth-challenge">30 Days Growth Challenge</a> · <a href="https://www.growtopper.app/1-1-clarity-session-call">1-1 Clarity Session</a> · <a href="https://www.growtopper.app/pricing">Pricing</a> · <a href="https://www.growtopper.app/exams-scholarships">Exams &amp; Scholarships</a> · <a href="https://www.growtopper.app/blog">Blog</a> · <a href="https://www.growtopper.app/privacy-rights">DPDP Parent Rights</a></nav></main></noscript></div>'
        );
        fs.writeFileSync(indexPath, homeHtml);
      }
      inlineCssInFile(indexPath);
      
      // Inline in generated main routes
      mainPages.forEach(page => {
        const specificDir = path.resolve(distDir, page.path.replace(/^\//, ''));
        inlineCssInFile(path.resolve(specificDir, 'index.html'));
      });
      
      // Inline in blog routes
      blogs.forEach(blog => {
        const specificDir = path.resolve(blogDir, blog.slug);
        inlineCssInFile(path.resolve(specificDir, 'index.html'));
      });

      // Inline in exam/scholarship guide routes
      dynamicGuides.forEach(guide => {
        const specificDir = path.resolve(distDir, guide.link.replace(/^\//, ''));
        inlineCssInFile(path.resolve(specificDir, 'index.html'));
      });
      
      console.log(`Successfully inlined ${cssFile} into HTML files!`);
    }
  }
} catch (error) {
  console.error("Error inlining CSS:", error);
}

// --- 5. COPY .well-known DIRECTORY TO DIST ---
try {
  const wellKnownSrc = path.resolve(__dirname, 'public/.well-known');
  const wellKnownDist = path.resolve(distDir, '.well-known');
  if (fs.existsSync(wellKnownSrc)) {
    if (!fs.existsSync(wellKnownDist)) {
      fs.mkdirSync(wellKnownDist, { recursive: true });
    }
    fs.cpSync(wellKnownSrc, wellKnownDist, { recursive: true });
    console.log('Successfully copied .well-known to dist!');
  }
} catch (error) {
  console.error('Error copying .well-known:', error);
}
