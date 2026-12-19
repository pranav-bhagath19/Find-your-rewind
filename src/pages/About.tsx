import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { ProgressBar } from '../components/ProgressBar';

export function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-6">About All Rewinds</h1>
          <p className="mb-4">
            All Rewinds is a small directory of year-end Rewind / Wrapped /
            Year-in-Review pages from different companies. Pick one and open it
            in a new tab — no backend, no tracking, just links.
          </p>
          <p className="mb-6">
            This is a static site built with Vite + React, Tailwind CSS,
            framer-motion, and react-router, deployed on Vercel.
          </p>
          <p className="mb-6">
            Want to add a Rewind?{' '}
            <Link to="/submit">Submit it via GitHub</Link>
            .
          </p>
          <p className="text-sm text-muted">
            Built with&horbar; no invented data. Every entry links to a real page
            supplied by contributors.
          </p>
        </div>
      </main>
      <ProgressBar />
    </div>
  );
}
