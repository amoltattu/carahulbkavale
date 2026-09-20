import type { MetadataRoute } from "next";
import { blogsContent } from "@/data/blogsData";
import { servicesData } from "@/data/servicesData";
import { absoluteUrl } from "@/lib/seo";

const currentTimestamp = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: currentTimestamp,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/about-us"),
      lastModified: currentTimestamp,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/about-us/leadership"),
      lastModified: currentTimestamp,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/about-us/client-spread"),
      lastModified: currentTimestamp,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/services"),
      lastModified: currentTimestamp,
      changeFrequency: "daily",
      priority: 0.98,
    },
    {
      url: absoluteUrl("/blog"),
      lastModified: currentTimestamp,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/compliance-calendar"),
      lastModified: currentTimestamp,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/related-links"),
      lastModified: currentTimestamp,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/careers"),
      lastModified: currentTimestamp,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: currentTimestamp,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/faqs"),
      lastModified: currentTimestamp,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/newsletter"),
      lastModified: currentTimestamp,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/privacy-policy"),
      lastModified: currentTimestamp,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: absoluteUrl("/terms-of-service"),
      lastModified: currentTimestamp,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  const serviceCategoryRoutes = [...new Set(Object.values(servicesData).map((service) => service.category))].map(
    (category) => ({
      url: absoluteUrl(`/services/${category}`),
      lastModified: currentTimestamp,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })
  );

  const serviceRoutes = Object.values(servicesData).map((service) => ({
    url: absoluteUrl(`/services/${service.category}/${service.slug}`),
    lastModified: currentTimestamp,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const blogRoutes = Object.entries(blogsContent).map(([slug, post]) => {
    let postDate = currentTimestamp;
    if (post.updatedDate) {
      const parsed = new Date(post.updatedDate);
      if (!isNaN(parsed.getTime())) postDate = parsed;
    } else if (post.date) {
      const parsed = new Date(post.date);
      if (!isNaN(parsed.getTime())) postDate = parsed;
    }

    return {
      url: absoluteUrl(`/blog/${slug}`),
      lastModified: postDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    };
  });

  return [...staticRoutes, ...serviceCategoryRoutes, ...serviceRoutes, ...blogRoutes];
}
