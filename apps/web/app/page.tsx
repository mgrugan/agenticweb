import type { Metadata } from "next";
import { Landing } from "@/components/consumer/landing";
import { ConsumerShell } from "@/components/consumer/shell";
import "./app/consumer.css";

export const metadata: Metadata = {
  title: { absolute: "Action Engine: the web as tested actions for AI agents" },
  description: "We map websites and learn the actions you can take on them, then run them for a fraction of the compute a frontier AI model needs.",
};

export default function Home() {
  return (
    <ConsumerShell>
      <Landing />
    </ConsumerShell>
  );
}
