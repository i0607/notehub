import { z } from 'zod';

export const noteSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(100),
  body: z.string().max(2000),
});
