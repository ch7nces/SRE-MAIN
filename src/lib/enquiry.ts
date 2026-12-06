import { z } from "zod";

export const enquirySchema = z.object({
  enquiry_type: z.enum(["quote", "visit", "contact"]),
  full_name: z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+ ]{10,15}$/, "Enter a valid phone number (10 digits)"),
  product: z.string().trim().max(100).optional(),
  quantity: z.string().trim().max(100).optional(),
  location: z.string().trim().max(200).optional(),
  preferred_date: z.string().trim().max(50).optional(),
  message: z.string().trim().max(1000, "Please keep it under 1000 characters").optional(),
});
export type Enquiry = z.infer<typeof enquirySchema>;
