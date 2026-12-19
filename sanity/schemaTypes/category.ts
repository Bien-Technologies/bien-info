import { defineField, defineType } from 'sanity';

export const CATEGORY_TITLES = [
  'AI & Technology',
  'Workplace Communication',
  'AI Roleplay',
  'Sales & Customer Experience',
  'Learning & Development',
  'Industry Insights',
] as const;

export const category = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: 'title' },
  },
});