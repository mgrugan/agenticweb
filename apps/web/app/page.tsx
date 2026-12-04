import type { Metadata } from "next";
import { Landing } from "@/components/consumer/landing";
import { ConsumerShell } from "@/components/consumer/shell";
import "./app/consumer.css";

export const metadata: Metadata = {
  title: { absolute: "Tesseract: the web, as actions AI agents can run" },
  description: "Tesseract maps websites and learns the actions you can take on them, then runs them for a fraction of the compute a frontier AI model needs.",
};

export default function Home() {
  return (
    <ConsumerShell wide>
      <Landing />
    </ConsumerShell>
  );
}
