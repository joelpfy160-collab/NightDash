import { z } from 'zod';
import { insertTrafficRouteSchema, insertNewsBookmarkSchema, insertStockSchema, insertCalendarEventSchema
} from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
};

export const api = {
  traffic: {
    list: {
      method: 'GET' as const,
      path: '/api/traffic/routes',
      responses: { 200: z.array(z.any()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/traffic/routes',
      input: insertTrafficRouteSchema,
      responses: { 201: z.any(), 400: errorSchemas.validation },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/traffic/routes/:id',
      input: insertTrafficRouteSchema.partial(),
      responses: { 200: z.any(), 404: errorSchemas.notFound },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/traffic/routes/:id',
      responses: { 204: z.void() },
    },
  },
  stocks: {
    list: {
      method: 'GET' as const,
      path: '/api/stocks',
      responses: { 200: z.array(z.any()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/stocks',
      input: insertStockSchema,
      responses: { 201: z.any(), 400: errorSchemas.validation },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/stocks/:id',
      responses: { 204: z.void() },
    },
  },
  calendar: {
    list: {
      method: 'GET' as const,
      path: '/api/calendar',
      responses: { 200: z.array(z.any()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/calendar',
      input: insertCalendarEventSchema,
      responses: { 201: z.any(), 400: errorSchemas.validation },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/calendar/:id',
      responses: { 204: z.void() },
    },
  },
  newsBookmarks: {
    list: {
      method: 'GET' as const,
      path: '/api/news/bookmarks',
      responses: { 200: z.array(z.any()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/news/bookmarks',
      input: insertNewsBookmarkSchema,
      responses: { 201: z.any() },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/news/bookmarks/:id',
      responses: { 204: z.void() },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
