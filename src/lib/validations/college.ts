import { z } from "zod";

export const collegeQuerySchema = z.object({
  search: z.string().optional(),
  state: z.string().optional(),

  type: z.enum(["Public", "Private", "Deemed"]).optional(),

  minFee: z.coerce.number().optional(),
  maxFee: z.coerce.number().optional(),

  minRating: z.coerce.number().min(0).max(5).optional(),

  sortBy: z
    .enum([
      "rating",
      "fees_asc",
      "fees_desc",
      "name",
    ])
    .optional(),

  page: z.coerce.number().default(1),

  limit: z.coerce.number().max(20).default(10),
});

export type CollegeQueryInput =
  z.infer<typeof collegeQuerySchema>;