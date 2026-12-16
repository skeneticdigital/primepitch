import { Button } from '../components/ui/Button';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta('Page Not Found', 'The requested page could not be found.');

  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-2xl px-6 text-center lg:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-[#202735] sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-[#202735]/75">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button to="/" variant="primary" size="md">
            Return Home
          </Button>
          <Button to="/contact" variant="outline-dark" size="md">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
