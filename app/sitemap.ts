import type { MetadataRoute } from 'next';

const BASE_URL = 'https://snap-content.takumi-oda.com';

export const dynamic = 'force-static';

// 公開・インデックス対象の主要ページのみを列挙する。
// トップ（/）は takumi-oda.com へ転送するので含めない。
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-06-30');

  return [
    {
      url: `${BASE_URL}/url-extractor`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/link-collector`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];
}
