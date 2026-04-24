import {
  CategorySection,
  HeroSection,
  RecentNewsSection,
  SportsArticleSection,
  TrendingSection
} from "@/components/site-sections";

export const revalidate = 3600;

export default function HomePage() {
  return (
    <div className="space-y-0">
      <HeroSection />
      <CategorySection />
      <TrendingSection />
      <SportsArticleSection />
      <RecentNewsSection />
    </div>
  );
}
