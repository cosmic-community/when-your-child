// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    title?: string;
    tagline?: string;
    description?: string;
    icon_emoji?: string;
    featured_image?: CosmicImage;
    phone?: string;
    learn_more_url?: string;
  };
}

export interface Location extends CosmicObject {
  type: 'locations';
  metadata: {
    title?: string;
    address?: string;
    phone?: string;
    hours?: string;
    location_image?: CosmicImage;
    map_url?: string;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    title?: string;
    quote?: string;
    patient_name?: string;
    rating?: number;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isService(obj: CosmicObject): obj is Service {
  return obj.type === 'services';
}

export function isLocation(obj: CosmicObject): obj is Location {
  return obj.type === 'locations';
}

export function isTestimonial(obj: CosmicObject): obj is Testimonial {
  return obj.type === 'testimonials';
}