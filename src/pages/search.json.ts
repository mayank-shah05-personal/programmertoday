import { getCollection } from 'astro:content';

export async function GET() {
  const tutorials = await getCollection('tutorials');
  const pages = await getCollection('pages');

  const searchIndex = [
    ...tutorials.map(t => ({
      title: t.data.title,
      slug: t.data.slug,
      category: t.data.category,
      categoryName: t.data.categoryName || t.data.category,
      tags: t.data.tags || [],
      excerpt: t.data.excerpt || '',
    })),
    ...pages.map(p => ({
      title: p.data.title,
      slug: p.data.slug,
      category: p.data.slug,
      categoryName: 'Page',
      tags: [],
      excerpt: '',
    })),
  ];

  return new Response(JSON.stringify(searchIndex), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
