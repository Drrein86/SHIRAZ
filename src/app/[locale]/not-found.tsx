import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-[0.65rem] uppercase tracking-luxury text-gold">404</p>
      <h1 className="mt-4 font-serif text-4xl font-light text-ink md:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-sm text-sm text-mocha">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/he"
        className="mt-8 inline-flex border border-ink px-8 py-3 text-[0.7rem] uppercase tracking-luxury text-ink transition-colors hover:bg-ink hover:text-ivory"
      >
        Return Home
      </Link>
    </Container>
  );
}
