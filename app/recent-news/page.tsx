import { RecentNewsSection } from "@/components/site-sections";

export const revalidate = 3600;

export default async function RecentNewsPage() {
  return (
    <div className="pt-2">
      <RecentNewsSection />
    </div>
  );
}
