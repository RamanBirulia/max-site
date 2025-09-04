import rss from '@astrojs/rss';

export async function GET(context) {
  return rss({
    title: 'Maxim Birulia',
    description: 'Software designer at day, leather crafter at night',
    site: context.site,
    items: [
      // Add your blog posts here when you have them
      // {
      //   title: 'First Blog Post',
      //   pubDate: new Date('2023-01-01'),
      //   description: 'This is my first blog post',
      //   link: '/blog/first-post/',
      // },
    ],
    customData: `<language>en-us</language>`,
  });
}
