import { cleanup, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import LegalPage from "./page.tsx";
import { LEGAL_DOCUMENTS, LEGAL_LINKS } from "./documents.ts";

vi.mock("@/hooks/use-settings", () => ({
  useSiteSettings: () => ({
    settings: {
      store: { name: "HAWK", tagline: "Speakers and sound systems" },
      contact: {
        email: "hello@hawk.example",
        phone: "+27 11 000 0000",
        address: "1 Example Street, Cape Town",
        hours: "Monday to Friday",
      },
      sales: { returnsPolicy: "" },
    },
    ready: true,
    error: null,
  }),
}));

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

function renderLegal(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/legal/:doc" element={<LegalPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("legal policy pages", () => {
  it.each(LEGAL_DOCUMENTS.map((doc) => [doc.slug, doc] as const))(
    "renders %s with its sections and update date",
    (slug, doc) => {
      renderLegal("/legal/" + slug);
      expect(
        screen.getByRole("heading", { level: 1, name: doc.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(/Last updated/)).toHaveTextContent(
        /27 November 2026/,
      );
      const headings = screen.getAllByRole("heading", { level: 2 });
      // Sections plus the contact heading rendered by the layout component.
      expect(headings.length).toBeGreaterThanOrEqual(
        doc.body.filter((b) => b.type === "h2").length + 1,
      );
      expect(screen.queryByText(/Placeholder/i)).not.toBeInTheDocument();
    },
  );

  it("links each section from the contents box", () => {
    renderLegal("/legal/terms");
    const first = LEGAL_DOCUMENTS[0].body.find((b) => b.type === "h2");
    expect(first?.type).toBe("h2");
    const anchor = (first as { type: "h2"; text: string }).text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    expect(
      screen.getByRole("link", { name: /accepting these terms/i }),
    ).toHaveAttribute("href", "#" + anchor);
  });

  it("states the subjects covered by each policy", () => {
    renderLegal("/legal/privacy");
    expect(
      screen.getByText(/Protection of Personal Information Act 4 of 2013/),
    ).toBeInTheDocument();
    cleanup();
    renderLegal("/legal/refunds");
    expect(screen.getAllByText(/7 days of delivery/).length).toBeGreaterThan(0);
    cleanup();
    renderLegal("/legal/terms");
    expect(
      screen.getByText(/governed by the laws of South Africa/),
    ).toBeInTheDocument();
  });

  it("links the remaining policies from every document", () => {
    renderLegal("/legal/terms");
    const related = screen.getByRole("heading", {
      name: "Related policies",
    }).parentElement!;
    expect(within(related).getByText("Privacy policy")).toHaveAttribute(
      "href",
      "/legal/privacy",
    );
    expect(
      within(related).getByText("Refund and returns policy"),
    ).toHaveAttribute("href", "/legal/refunds");
    expect(within(related).queryByText("Terms and conditions")).toBeNull();
  });

  it("offers every policy when the document does not exist", () => {
    renderLegal("/legal/not-a-policy");
    expect(
      screen.getByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
    for (const link of LEGAL_LINKS) {
      expect(screen.getByRole("link", { name: link.label })).toHaveAttribute(
        "href",
        link.to,
      );
    }
  });
});
