import type { MetadataRoute } from "next";
export default function sitemap():MetadataRoute.Sitemap {const base="https://www.example.com";return ["","/shop","/about","/contact","/faq","/policies"].map(path=>({url:base+path,lastModified:new Date(),changeFrequency:"weekly",priority:path===""?1:0.6}));}
