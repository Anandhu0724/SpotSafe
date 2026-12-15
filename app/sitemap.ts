import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    {
      url: 'https://spotsafe1.vercel.app/',
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://spotsafe1.vercel.app/auth/login',
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://spotsafe1.vercel.app/auth/sign-up',
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]
}
