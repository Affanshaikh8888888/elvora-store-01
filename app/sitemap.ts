import type { MetadataRoute } from "next";
import { products } from "../lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://elvora-store-git-main-affanshaikh8888888.vercel.app";
  const pages = ["", "/shop", "/about", "/contact", "/faq", "/policies"];
  const staticEntries: MetadataRoute.Sitemap = pages.map((path) => ({
    url: base + path,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.6,
  }));
  const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
    url: base + "/product/" + product.slug,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));
  return [...staticEntries, ...productEntries];
}
