import type { Metadata } from "next";
import { ServicePage } from "@/components/services/service-page";
import { programme } from "@/content/services";
import { sharedOpenGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  title: programme.title,
  description: programme.description,
  openGraph: {
    ...sharedOpenGraph,
    title: `${programme.title} | Segasa`,
    description: programme.description,
  },
};

export default function ProgrammePage() {
  return <ServicePage />;
}
