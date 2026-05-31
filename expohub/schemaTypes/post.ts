import {defineField, defineType} from 'sanity'

export const postType = defineType({
name: 'post',
title: 'Blog Posts',
type: 'document',
fields: [
defineField({
name: 'title',
title: 'Title',
type: 'string',
validation: Rule => Rule.required(),
}),

defineField({
  name: 'slug',
  title: 'Slug',
  type: 'slug',
  options: {
    source: 'title',
  },
  validation: Rule => Rule.required(),
}),

defineField({
  name: 'excerpt',
  title: 'Short Description',
  type: 'text',
  rows: 3,
}),

defineField({
  name: 'publishedAt',
  title: 'Published At',
  type: 'datetime',
  initialValue: () => new Date().toISOString(),
}),

defineField({
  name: 'heroImage',
  title: 'Hero Image',
  type: 'image',
  options: {
    hotspot: true,
  },
}),

defineField({
  name: 'content',
  title: 'Content',
  type: 'array',
  of: [{type: 'block'}],
}),

defineField({
  name: 'gallery',
  title: 'Gallery Images',
  type: 'array',
  of: [
    {
      type: 'image',
      options: {
        hotspot: true,
      },
    },
  ],
}),

],
})