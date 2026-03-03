import { z } from "zod";

export const TicketSchema = z.object({
  summary: z.string(),
  priority: z.enum(["low", "medium", "high"]),
  helpfulNotes: z.string(),
  relatedSkills: z.array(z.string())
});