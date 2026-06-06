import { z } from "zod";

export const predictorSchema = z.object({
  examName: z.enum(["JEE Main", "JEE Advanced", "BITSAT", "VITEEE", "SRMJEEE"]),

  rank: z.coerce.number().int().positive(),

  category: z.enum(["General", "OBC", "SC", "ST"]),
});

export type PredictorInput = z.infer<typeof predictorSchema>;
