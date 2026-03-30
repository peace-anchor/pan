import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://peaceanchor.org',
      lastModified: new Date(),
    },
    {
      url: 'https://peaceanchor.org/about',
      lastModified: new Date(),
    },
    {
      url: 'https://peaceanchor.org/aid',
      lastModified: new Date(),
    },
    {
      url: 'https://peaceanchor.org/news',
      lastModified: new Date(),
    },
    {
      url: 'https://peaceanchor.org/contact',
      lastModified: new Date(),
    },
  ]
}