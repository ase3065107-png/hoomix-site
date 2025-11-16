import { redirect } from "next/navigation";

export default function Home() {
  // Default route "/" → redirect to English version
  redirect("/en");
}

