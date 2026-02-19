import { z } from 'zod';
import { insertNominationSchema, nominations } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  nominations: {
    create: {
      method: 'POST' as const,
      path: '/api/nominations',
      input: insertNominationSchema,
      responses: {
        201: z.custom<typeof nominations.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    list: {
      method: 'GET' as const,
      path: '/api/nominations',
    },
    vote: {
      method: 'POST' as const,
      path: '/api/nominations/:id/vote',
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

export type NominationInput = z.infer<typeof api.nominations.create.input>;
export type NominationResponse = z.infer<typeof api.nominations.create.responses[201]>;
