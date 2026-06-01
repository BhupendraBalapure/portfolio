import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowLeft } from 'react-icons/fi';
import { Button } from '../components/ui/Button';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 — page not found | bhupendra-balapure</title>
      </Helmet>
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <div className="font-mono text-7xl font-bold text-accent text-glow-accent sm:text-9xl">
          404
        </div>
        <h1 className="mt-6 font-mono text-xl font-bold text-term-bright sm:text-2xl">
          <span className="text-accent">$</span> path not found
        </h1>
        <p className="mt-3 max-w-md font-mono text-xs text-term-muted sm:text-sm">
          <span className="text-term-dim">// </span>
          the page you're looking for doesn't exist or has been moved.
        </p>
        <Button as={Link} to="/" variant="primary" className="mt-8">
          <FiArrowLeft className="h-3.5 w-3.5" />
          [ back_to_home ]
        </Button>
      </div>
    </>
  );
}
