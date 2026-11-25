import type { Metadata } from "next";
import { Studio } from "./Studio";

export const metadata: Metadata = { title: "Studio dashboard", robots: { index: false } };

export default function StudioPage() {
  return <Studio />;
}
