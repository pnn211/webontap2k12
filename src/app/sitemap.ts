import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/toan",
    "/tieng-anh",
    "/flashcards",
    "/kiem-tra-anh",
    "/kiem-tra-anh/multiple_choice",
    "/kiem-tra-anh/pronunciation",
    "/kiem-tra-anh/stress",
    "/kiem-tra-anh/signs",
    "/de-thuc-chien",
    "/cong-dong",
    "/tuyen-sinh",
    "/tien-do",
    "/gioi-thieu",
    "/quyen-rieng-tu",
    "/dieu-khoan",
  ];
  return routes.map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
