import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedApps } from "@/lib/apps/public";
import ApkSafetyNotice from "@/components/apps/ApkSafetyNotice";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { CmsImage } from "@/components/media/CmsImage";

export const revalidate = 60;

export default async function AppsPage() {
  const apps = await getPublishedApps();

  return (
    <>
      <PageHero crumb="Apps" title="Software made to move with you." description="Discover applications built and published by Ntinginya Tech, with clear release information and secure, direct APK distribution." />
      <section className="bg-mist py-12 sm:py-16">
        <Container>
          <ApkSafetyNotice />
          {!apps.length ? (
            <p className="rounded-2xl border border-dashed border-deep/20 bg-paper p-8 text-center text-deep/70">
              No published apps are available yet.
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => (
            <article
              key={app.id}
              className="app-release-card flex flex-col rounded-2xl border border-deep/10 bg-white p-6 shadow-card"
            >
              <div className="flex items-center gap-4">
                {app.icon_url ? (
                  <CmsImage src={app.icon_url} alt="" width={64} height={64} sizes="64px" className="h-16 w-16 rounded-xl object-cover" />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-mist text-2xl font-bold">
                    {app.name.slice(0, 1)}
                  </div>
                )}

                <div>
                  <h2 className="text-xl font-semibold">{app.name}</h2>
                  <p className="mt-1 text-sm text-deep/65">
                    Version {app.latestRelease.version}
                  </p>
                </div>
              </div>

              <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-deep/70">
                {app.description || "Application by Ntinginya Tech."}
              </p>

              <p className="mt-3 text-xs text-deep/60">
                {(app.latestRelease.size_bytes / 1048576).toFixed(1)} MB
                {" · "}Version code {app.latestRelease.version_code}
              </p>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                <a
                  href={`/api/apps/${app.latestRelease.id}/download`}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-deep px-5 text-sm font-semibold text-white transition hover:bg-field-800"
                >
                  Download APK
                </a>

                <Link
                  href={`/apps/${app.slug}`}
                  className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline underline-offset-4"
                >
                  Details <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
