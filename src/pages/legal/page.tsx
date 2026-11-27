import { Link, useParams } from "react-router-dom";
import { format } from "date-fns";
import StoreContact from "@/components/layout/store-contact.tsx";
import { Button } from "@/components/ui/button.tsx";
import { getLegalDocument, LEGAL_LINKS } from "./documents.ts";

function anchor(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function LegalPage() {
  const { doc = "" } = useParams();
  const policy = getLegalDocument(doc);

  if (!policy) {
    return (
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-24 text-center">
        <h1 className="font-serif text-5xl font-extrabold uppercase">
          Page not found
        </h1>
        <p className="text-muted-foreground">
          That policy does not exist. Choose one of the documents below.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {LEGAL_LINKS.map((link) => (
            <Button key={link.to} asChild variant="outline">
              <Link to={link.to}>{link.label}</Link>
            </Button>
          ))}
        </div>
      </div>
    );
  }

  const sections = policy.body.filter((b) => b.type === "h2");
  const others = LEGAL_LINKS.filter(
    (link) => link.to !== "/legal/" + policy.slug,
  );

  return (
    <article className="mx-auto max-w-3xl space-y-10 px-4 py-12 lg:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>{" "}
        / Legal
      </nav>

      <header className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[.3em] text-primary">
          Legal
        </p>
        <h1 className="text-balance font-serif text-5xl font-extrabold uppercase leading-[0.95] sm:text-6xl">
          {policy.title}
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          {policy.summary}
        </p>
        <p className="text-sm text-muted-foreground">
          Last updated {format(new Date(policy.updatedAt), "d MMMM yyyy")}
        </p>
      </header>

      {sections.length > 2 && (
        <nav aria-label="On this page" className="border bg-card p-6 text-sm">
          <h2 className="mb-3 font-serif text-xl font-bold uppercase">
            On this page
          </h2>
          <ul className="columns-1 gap-x-8 space-y-2 sm:columns-2">
            {sections.map((section) => (
              <li key={section.text} className="break-inside-avoid">
                <a
                  href={"#" + anchor(section.text)}
                  className="text-muted-foreground hover:text-primary"
                >
                  {section.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="space-y-4 leading-relaxed">
        {policy.body.map((block, i) => {
          if (block.type === "h2")
            return (
              <h2
                key={i}
                id={anchor(block.text)}
                className="scroll-mt-24 pt-4 font-serif text-3xl font-bold uppercase"
              >
                {block.text}
              </h2>
            );
          if (block.type === "ul")
            return (
              <ul
                key={i}
                className="list-disc space-y-1.5 pl-6 text-muted-foreground"
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          if (block.type === "ol")
            return (
              <ol
                key={i}
                className="list-decimal space-y-1.5 pl-6 text-muted-foreground"
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            );
          return (
            <p key={i} className="text-muted-foreground">
              {block.text}
            </p>
          );
        })}
      </div>

      <StoreContact />

      <section className="border-t pt-6">
        <h2 className="mb-4 font-serif text-2xl uppercase font-bold">
          Related policies
        </h2>
        <ul className="space-y-2 text-sm">
          {others.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="font-semibold text-primary underline underline-offset-4"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
