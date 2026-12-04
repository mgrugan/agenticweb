import type { Metadata } from "next";
import { ChatApp } from "@/components/consumer/chat";

export const metadata: Metadata = { title: { absolute: "Tesseract" } };

export default function ConsumerHome() {
  return <ChatApp />;
}
