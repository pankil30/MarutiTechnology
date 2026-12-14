import { z } from "zod";

export const CONTACT_SUBJECTS = ["General", "Support", "Partnership", "Careers"] as const;

/** Shared by the contact form (client) and /api/contact (server). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(120, "Email is too long."),
  subject: z.enum(CONTACT_SUBJECTS, "Please choose a subject."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(3000, "Message is too long (max 3000 characters)."),
  /** Honeypot: hidden from people, often filled in by spam bots. Must stay empty. */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
