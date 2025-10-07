// src/application/validation/organizationSchema.ts
import { z } from "zod";

export const OrganizationSchema = z.object({
  id: z.string().optional(),
  name: z
    .string("Name is required")
    .trim()
    .min(10, "Organization name must be at least 10 characters")
    .max(100, "Name must be under 100 characters")
    .regex(/^[a-zA-Z ]+$/, "Name must contain only letters and spaces"),
    // .transform((val) => val.charAt(0).toUpperCase() + val.slice(1)),

  code: z
    .string("Code is required")
    .trim()
    .min(2, "Organization code must be at least 2 characters")
    .regex(/^[A-Z0-9_-]+$/, "Code must be uppercase letters, numbers, dashes or underscores")
    .max(20, "Code must be under 20 characters"),
    
  description: z
    .string("Description is required")
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(255, "Description must be under 255 characters"),

  isActive: z.boolean().optional().default(true),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export type OrganizationInput = z.infer<typeof OrganizationSchema>;
