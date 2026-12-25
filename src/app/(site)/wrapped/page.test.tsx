import { describe, expect, test } from "bun:test";

import { Recap } from "@whiskey/web-ui/components/wrapped/recap";
import { renderToStaticMarkup } from "react-dom/server";

import WrappedPage from "./page";

function anchors(html: string) {
  return [...html.matchAll(/<a\b[^>]*>/g)].map((match) => {
    const tag = match[0];
    return {
      tag,
      href: tag.match(/href="([^"]*)"/)?.[1] ?? "",
    };
  });
}

describe("public Roon Wrapped page", () => {
  test("publishes the same listening numbers as the owner edition with public-facing context", () => {
    const publicHtml = renderToStaticMarkup(<WrappedPage />);
    const ownerHtml = renderToStaticMarkup(<Recap audience="owner" />);

    for (const datum of [
      "327",
      "10,421",
      "607h 30m",
      "85-day streak",
      "4,857",
      "International",
      "Dawn Richard",
      "Emo Club Sine Wave Anthem Mix",
      "Only Girl Running Blind Mix",
      "108",
    ]) {
      expect(ownerHtml).toContain(datum);
      expect(publicHtml).toContain(datum);
    }

    expect(publicHtml).toContain("I use Roon to play music around my house");
    expect(publicHtml).toContain("A-List is where I publish my DJ mixes");
    expect(publicHtml).toContain("* How the numbers work");
    expect(publicHtml).not.toContain("<details>");
    expect(publicHtml).not.toContain("Emo Club 43 of 61 · Only Girl 25 of 29");
    expect(publicHtml).not.toContain(
      "On Accident 107 of 136 · Side Effects 29 of 30",
    );
    expect(publicHtml).not.toContain("You finished ");
    expect(publicHtml).not.toContain("Your mixes took the lead");
    expect(publicHtml).not.toContain("You opened with");
  });

  test("links only to in-page anchors or safe external URLs", () => {
    const html = renderToStaticMarkup(<WrappedPage />);
    const links = anchors(html);
    expect(links.length).toBeGreaterThanOrEqual(3);

    for (const { tag, href } of links) {
      if (href.startsWith("#")) {
        expect(["#tracks", "#mixes"]).toContain(href);
      } else {
        expect(href).toStartWith("https://");
        expect(tag).toContain('target="_blank"');
        expect(tag).toContain('rel="noopener noreferrer"');
      }
    }
  });
});
