import type { MetadataRoute } from "next";
import { columns } from "@/data/columns";

const siteUrl = "https://go-group-consul.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/columns", "/statement", "/privacy"];
  return [
    ...paths.map((path) => ({
      url: new URL(path, siteUrl).toString(),
      changeFrequency: "monthly" as const,
    })),
    ...columns.map((column) => ({
      url: new URL(`/columns/${column.slug}`, siteUrl).toString(),
      changeFrequency: "monthly" as const,
    })),
  ];
}
