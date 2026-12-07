import type { Metadata } from "next";
import { V2Portfolio } from "@/components/v2/V2Portfolio";

export const metadata: Metadata = {
  title: "v2 Concept — Thijmen Koster",
  robots: {
    index: false,
    follow: false,
  },
};

export default function V2Page() {
  return <V2Portfolio />;
}
