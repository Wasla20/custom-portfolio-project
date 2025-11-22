import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types
export interface Skill {
  id: number;
  name: string;
  proficiency: number;
  icon: string;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  image?: string;
  techStack: string;
  githubUrl?: string;
  liveUrl?: string;
  createdAt: string;
  featured: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category?: Category;
  categoryId?: number;
  image?: string;
  createdAt: string;
  updatedAt: string;
  published: boolean;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// API Methods
export const skillsApi = {
  getAll: () => api.get<Skill[]>('/skills'),
};

export const projectsApi = {
  getAll: () => api.get<Project[]>('/projects'),
  getFeatured: () => api.get<Project[]>('/projects/featured'),
  getBySlug: (slug: string) => api.get<Project>(`/projects/slug/${slug}`),
};

export const categoriesApi = {
  getAll: () => api.get<Category[]>('/categories'),
};

export const blogApi = {
  getAll: () => api.get<BlogPost[]>('/blog'),
  getBySlug: (slug: string) => api.get<BlogPost>(`/blog/slug/${slug}`),
};

export const contactApi = {
  create: (data: ContactForm) => api.post('/contact', data),
};

export default api;