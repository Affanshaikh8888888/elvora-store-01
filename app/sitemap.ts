import type { MetadataRoute } from "next";
export default function sitemap():MetadataRoute.Sitemap {const base="https://elvora-store-bjgkbmrq2-affanshaikh8888888.vercel.app";return ["","/shop","/about","/contact","/faq","/policies"].map(path=>({url:base+path,lastModified:new Date(),changeFrequency:"weekly",priority:path===""?1:0.6}));}
