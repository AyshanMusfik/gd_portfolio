import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="site-container min-h-[70vh] flex flex-col items-center justify-center text-center py-24 space-y-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-100 border border-border-subtle text-muted">
        <AlertCircle size={32} />
      </div>

      <div className="space-y-2">
        <span className="text-xs uppercase tracking-widest text-muted">404 Error</span>
        <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
          Page Not Found
        </h1>
        <p className="text-muted text-sm max-w-md mx-auto">
          The requested page could not be found or has been moved within the portfolio index.
        </p>
      </div>

      <div className="pt-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3 text-sm font-semibold uppercase text-black hover:bg-neutral-300 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
};
