import { defineAction } from "astro:actions";
import { z } from "astro/zod";

export const server = {
  notify: defineAction({
    accept: "form",
    input: z.object({
      email: z
        .string({ error: "Please provide a valid email" })
        .pipe(z.email({ error: "Please provide a valid email" })),
    }),
    handler: async (input) => {
      return { success: true, email: input.email };
    },
  }),
};
