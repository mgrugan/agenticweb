import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ConsumerShell } from "@/components/consumer/shell";
import "./consumer.css";

export const metadata: Metadata = {
  title: { default: "Action Engine", template: "%s · Action Engine" },
  description: "Tell it what you want to get done online. It finds the right site and does it for you.",
};

export default function ConsumerLayout({ children }: { children: ReactNode }) {
  return <ConsumerShell>{children}</ConsumerShell>;
}
