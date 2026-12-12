import Link from "next/link";
import { notFound } from "next/navigation";
import { createSupabasePublicClient } from "@/lib/supabase/server";
import ApkSafetyNotice from "@/components/apps/ApkSafetyNotice";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { CmsImage } from "@/components/media/CmsImage";

export const revalidate = 60;

export default async function PublicAppPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = createSupabasePublicClient();
  if (!supabase) notFound();

  const { data: app } = await supabase
    .from("apps")
    .select("id,name,slug,description,icon_url")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (!app) notFound();

  const { data: releases } = await supabase
    .from("app_releases")
    .select("id,version,version_code,release_notes,file_name,size_bytes,published_at")
    .eq("app_id", app.id)
    .eq("status", "PUBLISHED")
    .not("published_at", "is", null)
    .order("version_code", { ascending: false });

  const latest = releases?.[0];

  return (
    <>
      <PageHero variant="product" crumb="Apps" title={app.name} description={app.description || "A Ntinginya Tech application."}>
        {app.icon_url ? <CmsImage src={app.icon_url} alt="" width={72} height={72} sizes="72px" className="h-[4.5rem] w-[4.5rem] rounded-2xl object-cover" /> : null}
      </PageHero>
      <section className="bg-mist py-12 sm:py-16">
        <Container className="max-w-4xl">
          <ApkSafetyNotice />
          <div className="site-app-stage rounded-3xl p-6 text-white shadow-lift sm:p-10">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-maize-300">Official app distribution</p>
            <h2 className="mt-3 font-sans text-2xl font-semibold">Your next release, ready when you are.</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">Check the version and release notes before installing. Only download applications from sources you trust.</p>
          </div>

          {latest ? (
          <div className="mt-6 rounded-2xl border border-deep/10 bg-white p-6 shadow-card sm:p-8">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-field-800">Latest release</p>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
              <div>
                <h2 className="font-sans text-xl font-semibold">Version {latest.version}</h2>
                <p className="mt-1 text-sm text-deep/65">{(latest.size_bytes / 1048576).toFixed(1)} MB</p>
              </div>
              <a href={`/api/apps/${latest.id}/download`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-deep px-6 font-sans font-semibold text-white transition-colors hover:bg-field-800">
                Download APK
              </a>
            </div>
          </div>
          ) : (
            <p className="mt-6 rounded-2xl border border-dashed border-deep/25 bg-white p-6 text-sm">No published APK release is available yet.</p>
        )}

          <section className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-field-800">Release notes</p>
                <h2 className="mt-2 font-sans text-2xl font-semibold">Version history</h2>
              </div>
              <Link href="/apps" className="font-sans text-sm font-semibold underline underline-offset-4">All apps</Link>
            </div>
            {!releases?.length ? <p className="mt-4 text-sm text-deep/65">No releases published.</p> : (
          <div className="mt-5 space-y-3">
            {releases.map((release) => (
              <div key={release.id} className="rounded-2xl border border-deep/10 bg-white p-5 shadow-card sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">Version {release.version}</h3>
                    <p className="text-xs text-deep/65">Code {release.version_code} · {(release.size_bytes / 1048576).toFixed(1)} MB</p>
                  </div>
                  <a className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href={`/api/apps/${release.id}/download`}>Download</a>
                </div>
                {release.release_notes ? <p className="mt-3 whitespace-pre-wrap text-sm text-deep/75">{release.release_notes}</p> : null}
              </div>
            ))}
          </div>
        )}
          </section>
          <Link href="/apps" className="mt-8 inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold"><span aria-hidden="true">←</span> All apps</Link>
        </Container>
      </section>
    </>
  );
}
