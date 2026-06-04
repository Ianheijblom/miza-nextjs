/**
 * Content-types — bron-van-waarheid: docs/CONTENT.md.
 * Tijdens fase 2/3 worden deze gevuld met mock-data; in fase 4 met CMS-data.
 * De shape blijft identiek zodat de overstap naar CMS transparant is.
 */

export type Audience = "particulier" | "zakelijk";

export interface ImageRef {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Settings {
  // Contact
  phone: string;
  phoneRaw: string;
  email: string;
  whatsapp: string;
  whatsappLabel: string;

  // Address
  visitAddress?: {
    street: string;
    postalCode: string;
    city: string;
  };
  workArea: string;

  // Socials
  socials: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
    tiktok?: string;
  };

  // Legal
  kvk: string;
  vatNumber?: string;

  // Trust badges (voor trustbar)
  trustItems: Array<{ label: string }>;

  // SEO defaults
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    defaultOgImage: string;
    siteUrl: string;
  };
}

export interface Project {
  _id: string;
  slug: string;
  title: string;
  audience: Audience;
  type: string;
  city: string;
  neighborhood?: string;
  year: number;
  duration: string;
  buildTime?: string;

  heroImage: ImageRef;
  excerpt: string;
  description: string;

  blocks: Array<{
    number: string;
    title: string;
    paragraphs: string[];
  }>;

  beforeAfter?: {
    beforeImage: ImageRef;
    afterImage: ImageRef;
    caption?: string;
  };

  gallery: ImageRef[];

  facts: Array<{
    label: string;
    value: string;
  }>;

  relatedServiceSlug?: string;

  testimonial?: {
    quote: string;
    authorName: string;
  };

  filterCategory: Audience;
  filterType: string;
}

export interface Service {
  _id: string;
  slug: string;
  audience: Audience;
  order: number;

  title: string;
  tag: string;
  cardDescription: string;
  cardImage?: ImageRef;

  hero?: {
    eyebrow: string;
    title: string;
    lead: string;
    image: ImageRef;
  };
  detailBlocks?: Array<{
    title: string;
    paragraphs: string[];
    image?: ImageRef;
  }>;
  faqs?: Array<{ question: string; answer: string }>;
  relatedProjectSlugs?: string[];
}

export interface Testimonial {
  _id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  authorAvatar: ImageRef;
  audience: Audience;
  relatedProjectSlug?: string;
  featured: boolean;
  order?: number;
}

export interface KbArticle {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  audience: Audience;
  category: string;
  readTime: string;
  publishedAt: string;
  author?: {
    name: string;
    role: string;
    avatar?: ImageRef;
  };
  coverImage: ImageRef;
  body: string;
  related?: string[];
}

export interface NeighborhoodGroup {
  name: string;
  note: string;
}

export interface City {
  _id: string;
  slug: string;
  name: string;
  region: string;

  heroEyebrow: string;
  heroTitle: string;
  heroLead: string;

  cityStats: Array<{ value: string; label: string }>;

  trustItems?: Array<{ label: string }>;

  expertiseEyebrow: string;
  expertiseTitle: string;
  expertiseDescription: string;

  housingTypes: Array<{
    era: string;
    title: string;
    description: string;
  }>;

  neighborhoodsEyebrow: string;
  neighborhoodsTitle: string;
  neighborhoodsDescription: string;
  neighborhoods: {
    inCity: NeighborhoodGroup[];
    nearby: NeighborhoodGroup[];
  };

  faqs: Array<{ question: string; answer: string }>;

  testimonial?: {
    quote: string;
    authorName: string;
    authorRole: string;
  };

  active: boolean;
  order: number;
}

export interface Faq {
  _id: string;
  question: string;
  answer: string;
  category: string;
  audience?: Audience | "both";
  citySlug?: string;
  order?: number;
}
