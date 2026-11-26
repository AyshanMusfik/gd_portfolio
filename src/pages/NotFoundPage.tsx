import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="site-container min-h-[75vh] flex flex-col items-center justify-center text-center pt-32 pb-24 space-y-6">
      <div className="flex h-16 w-16 items-center justify-center border border-border-subtle bg-surface-secondary text-text-muted">
        <AlertCircle size={30} />
      </div>

      <div className="space-y-2">
        <span className="text-xs uppercase tracking-widest text-text-muted">404 Error</span>
        <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-text-primary">
          Page Not Found
        </h1>
        <p className="text-text-secondary text-sm max-w-md mx-auto">
          The requested page could not be found or has been moved within the portfolio index.
        </p>
      </div>

      <div className="pt-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 border border-accent bg-accent px-6 py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-accent-hover transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
};
