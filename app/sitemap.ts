import type { MetadataRoute } from "next";
import { blogCollections, collectionPath, entryPath } from "@/lib/blog-content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...blogCollections.flatMap(collection => [
      collectionPath(collection),
      ...collection.entries.map(entry => entryPath(collection, entry)),
    ]),
    "/hangzhou-ink-map/",
    "/civ6-civilizations/",
  ];

  return paths.map(path => ({ url: new URL(path, "https://joohw.github.io").href }));
}
