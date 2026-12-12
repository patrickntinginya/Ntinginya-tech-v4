import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { getCurrentProfile, isStaffRole } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false, nocache: true },
};

type SP = { next?: string | string[]; error?: string | string[] };
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function LoginPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const profile = await getCurrentProfile();
  if (profile && isStaffRole(profile.role)) redirect("/admin");

  const next = first(sp.next);
  const forbidden = first(sp.error) === "forbidden";

  return (
    <section className="site-login-stage relative isolate overflow-hidden py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-20" aria-hidden="true">
        <div className="absolute -right-20 top-0 h-96 w-96 rounded-full border border-white/40" />
        <div className="absolute -right-8 top-12 h-72 w-72 rounded-full border border-maize-300/50" />
      </div>
      <Container className="relative">
        <div className="mx-auto max-w-md rounded-3xl border border-white/30 bg-paper p-6 shadow-lift sm:p-9">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-field-800">Ntinginya Tech / Secure access</p>
          <h1 className="mt-3 font-sans text-3xl font-semibold tracking-tight">Sign in</h1>
          <p className="mt-2 text-base text-deep/75">Administrator access for Ntinginya Tech.</p>
          {forbidden ? (
            <p role="alert" className="mt-5 rounded-lg border border-red-700/40 bg-red-50 p-3 font-sans text-sm text-red-900">
              That account does not have access to the admin area.
            </p>
          ) : null}
          {!isSupabaseConfigured() ? (
            <p role="alert" className="mt-5 rounded-lg border border-maize-700/50 bg-maize-300/40 p-3 font-sans text-sm">
              Sign-in is not set up yet. Supabase settings were not available when this site was built. If they
              have been added in Netlify, redeploy the site so the build picks them up.
            </p>
          ) : null}
          <LoginForm next={next} />
        </div>
      </Container>
    </section>
  );
}
