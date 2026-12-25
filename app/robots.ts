import type { MetadataRoute } from "next";
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:"*",allow:"/",disallow:["/admin"]},sitemap:"https://elvora-store-bjgkbmrq2-affanshaikh8888888.vercel.app/sitemap.xml"};}
