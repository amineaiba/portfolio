import { notFound } from "next/navigation";

// Any URL that matches no page lands here and shows app/[lang]/not-found.tsx
// (in the right language, with a 404 status).
export default function CatchAll() {
  notFound();
}
