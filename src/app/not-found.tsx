import { ButtonLink } from "@/components/ui/Buttons";
import { Accent } from "@/components/ui/SectionHead";

/* Shown for any unknown URL, so it speaks both languages. */
export default function NotFound() {
  return (
    <section className="grid min-h-[70svh] place-items-center bg-cream px-4 py-16 text-center">
      <div className="grid max-w-[640px] justify-items-center gap-5">
        <span className="eyebrow">Error 404</span>
        <h1 className="display text-ink">
          This page was <Accent>not found.</Accent>
        </h1>
        <p className="lead">
          The page you’re looking for doesn’t exist. Let’s get you back on track.
          <span lang="mr" className="mt-2 block">
            आपण शोधत असलेले पान उपलब्ध नाही.
          </span>
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/mr/" variant="outline">
            मुख्यपृष्ठ (मराठी)
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
