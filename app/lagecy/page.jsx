import { redirect } from "next/navigation";

export default function MisspelledLegacyRoute() {
  redirect("/legacy");
}