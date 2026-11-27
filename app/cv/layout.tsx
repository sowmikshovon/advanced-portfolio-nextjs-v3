import type { Metadata } from "next";
import { cvMetadata } from "@/lib/copy";

export const metadata: Metadata = {
  title: cvMetadata.title,
  description: cvMetadata.description,
};

export default function CvLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
