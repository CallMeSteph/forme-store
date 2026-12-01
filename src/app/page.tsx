import type { Metadata } from "next";
import { CollectionsShowcase } from "@/components/home/collections-showcase";
import { CuratedEdit } from "@/components/home/curated-edit";
import { Hero } from "@/components/home/hero";
import { Lifestyle } from "@/components/home/lifestyle";
import { Newsletter } from "@/components/home/newsletter";
import { Philosophy } from "@/components/home/philosophy";
import { SelectedPieces } from "@/components/home/selected-pieces";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: site.title },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CollectionsShowcase />
      <SelectedPieces />
      <Philosophy />
      <CuratedEdit />
      <Lifestyle />
      <Newsletter />
    </>
  );
}
