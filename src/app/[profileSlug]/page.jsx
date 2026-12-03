import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import ProfileDetailView from "@/components/ProfileDetailView";
import { LEADERSHIP_PROFILES } from "@/data/leadership-profiles";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(LEADERSHIP_PROFILES).map((profileSlug) => ({ profileSlug }));
}

function getProfile(profileSlug) {
  if (!Object.hasOwn(LEADERSHIP_PROFILES, profileSlug)) {
    notFound();
  }
  return LEADERSHIP_PROFILES[profileSlug];
}

export async function generateMetadata({ params }) {
  const { profileSlug } = await params;
  const profile = getProfile(profileSlug);

  return {
    title: profile.name,
    description: profile.seoDescription,
    openGraph: {
      title: profile.seoTitle,
      description: profile.seoDescription,
    },
  };
}

export default async function ProfilePage({ params }) {
  const { profileSlug } = await params;
  const profile = getProfile(profileSlug);

  return (
    <PageShell currentPath="/leadership/">
      <ProfileDetailView profile={profile} />
    </PageShell>
  );
}
