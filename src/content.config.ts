import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Alle teksten, links en foto's van de site staan in `src/content/site.json`.
 * Dit schema controleert dat bestand bij elke start en elke build:
 * een typfout of een ontbrekend veld geeft meteen een duidelijke foutmelding.
 *
 * Foto's zijn altijd optioneel. Staat er geen foto in het bestand, dan
 * verdwijnt dat onderdeel van de pagina (of valt het terug op tekst).
 * Paden naar foto's zijn relatief ten opzichte van site.json,
 * bijvoorbeeld "../assets/hero.jpg".
 */
const site = defineCollection({
  loader: file('src/content/site.json'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),

      header: z.object({
        name: z.string(),
        date: z.string(),
      }),

      hero: z.object({
        date: z.string(),
        titleTop: z.string(),
        titleBottom: z.string(),
        lead: z.string(),
        text: z.string(),
        photo: image().optional(),
        photoPosition: z.string().default('50% 50%'),
      }),

      activities: z.object({
        heading: z.string(),
        items: z.array(z.string()),
      }),

      food: z.object({
        heading: z.string(),
        intro: z.string(),
        items: z.array(
          z.object({
            name: z.string(),
            description: z.string(),
            photo: image().optional(),
            url: z.string().optional(),
          }),
        ),
      }),

      sponsors: z.object({
        heading: z.string(),
        items: z.array(
          z.object({
            name: z.string(),
            logo: image().optional(),
            url: z.string().optional(),
          }),
        ),
      }),

      donation: z.object({
        heading: z.string(),
        text: z.string(),
        qr: image().optional(),
        qrCaption: z.string(),
        buttonLabel: z.string(),
        buttonUrl: z.string().optional(),
      }),

      footer: z.object({
        organisation: z.string(),
        instagramUrl: z.string().optional(),
        instagramLabel: z.string().default('Instagram'),
      }),
    }),
});

export const collections = { site };
