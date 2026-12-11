import { defineCollection, z } from "astro:content";

const postsCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		published: z.date(),
		updated: z.date().optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().nullable().default(""),
		lang: z.string().optional().default(""),

		/* For internal use */
		prevTitle: z.string().default(""),
		prevSlug: z.string().default(""),
		nextTitle: z.string().default(""),
		nextSlug: z.string().default(""),
	}),
});
const specCollection = defineCollection({
	schema: z.object({
		title: z.string().optional(),
		tagline: z.string().optional(),
		highlights: z
			.array(
				z.object({
					icon: z.string(),
					title: z.string(),
					text: z.string(),
				}),
			)
			.optional()
			.default([]),
		testimonials: z
			.array(
				z.object({
					name: z.string(),
					role: z.string(),
					quote: z.string(),
				}),
			)
			.optional()
			.default([]),
	}),
});
export const collections = {
	posts: postsCollection,
	spec: specCollection,
};
