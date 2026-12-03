import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { draftCaseStudy } from "./case-study.server";

const schema = z.object({
  brand: z.string().trim().min(1).max(120),
  lang: z.enum(["es", "en"]),
  notes: z.string().max(5000),
  metrics: z.array(z.object({ label: z.string().trim().min(1).max(60), value: z.string().trim().min(1).max(60) })).max(20),
});

export const generateCaseStudy = createServerFn({ method: "POST" })
  .inputValidator((d) => schema.parse(d))
  .handler(async ({ data }) => draftCaseStudy(data));
