import { z } from "zod";
import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config";

const sareeStorySchema = defaultSchema.extend({
  image: fields.image().min(1),
  imageAlt: z.string().min(1),
  themeLabel: z.enum(["Colour study", "Border study", "Occasion styling", "Textile detail"]),
  order: z.number().int().nonnegative(),
  conceptOnly: z.literal(true),
});

export default defineConfig({
  collections: {
    "saree-stories": defineCollection({
      label: "Saree story concepts",
      titleField: "title",
      schema: sareeStorySchema,
    }),
  },
});
