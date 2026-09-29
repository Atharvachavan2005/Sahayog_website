import { ButtonLink } from "@/components/ui/Buttons";
import { Accent } from "@/components/ui/SectionHead";

/* Shown for any unknown URL, so it speaks both languages. */
export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-ink px-5 text-center text-white">
      <div className="grid max-w-[640px] justify-items-center gap-6">
        <span className="eyebrow eyebrow-light">Error 404</span>
        <h1 className="display text-[clamp(2.6rem,6vw,4.6rem)]">
          This page has <Accent gold>moved on.</Accent>
        </h1>
        <p className="lead lead-light">
          The page you’re looking for doesn’t exist. Let’s get you back on track.
          <span lang="mr" className="mt-2 block">
            आपण शोधत असलेले पान उपलब्ध नाही.
          </span>
        </p>
        <div className="flex flex-wrap justify-center gap-3.5">
          <ButtonLink href="/" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/mr/" variant="ghost">
            मुख्यपृष्ठ (मराठी)
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
