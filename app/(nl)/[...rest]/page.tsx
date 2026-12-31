import { notFound } from "next/navigation";

// Catches unknown addresses so the 404 page keeps the header and language.
export default function UnknownPage() {
  notFound();
}
