import { z } from "zod";
export const contactSchema = z.object({
  name: z.string().trim().min(3).max(100),
  email: z.string().trim().max(254).email(),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(300).optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;
