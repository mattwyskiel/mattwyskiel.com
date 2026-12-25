import { Recap } from "@whiskey/web-ui/components/wrapped/recap";
import "@whiskey/web-ui/components/wrapped/wrapped.css";
import type { Metadata } from "next";

import { aListOrigin } from "@/lib/mixes";

const description =
  "I listened to music on 327 days in 2026 and finished 10,421 tracks. Here’s what I listened to in Roon, including my own DJ mixes on A-List.";

export const metadata: Metadata = {
  title: "Roon Wrapped 2026 | Matt Wyskiel",
  description,
  openGraph: {
    type: "website",
    title: "Roon Wrapped 2026 | Matt Wyskiel",
    description,
    url: "https://mattwyskiel.com/wrapped",
    images: { url: "https://mattwyskiel.com/ogimage.png" },
  },
};

export default function WrappedPage() {
  return <Recap audience="public" aListUrl={aListOrigin()} />;
}
