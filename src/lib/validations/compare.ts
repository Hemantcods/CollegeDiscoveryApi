import { z } from "zod";

export const compareSchema = z.object({
  slugs: z
    .array(z.string())
    .min(2, "At least 2 colleges required")
    .max(3, "Maximum 3 colleges allowed"),
});

export type CompareInput = z.infer<typeof compareSchema>;