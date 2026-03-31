import { z } from "zod";

export const priorities = ["low", "medium", "high"];
export const statuses = ["open", "in_progress", "resolved", "closed"];

export const createTicketSchema = z.object({
  name: z.string().trim().min(1, "Name is required."),
  email: z.string().trim().email("Enter a valid email address."),
  subject: z.string().trim().min(1, "Subject is required."),
  description: z.string().trim().min(1, "Description is required."),
  priority: z.enum(priorities)
});

export const updateStatusSchema = z.object({
  status: z.enum(statuses)
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required.")
});
