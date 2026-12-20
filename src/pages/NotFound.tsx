import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { Nav } from '../components/sections/Nav';
import { Footer } from '../components/sections/Footer';
import { Barcode } from '../components/Barcode';
import { CategoryArt } from '../components/CategoryArt';

export function NotFound() {
  return (
    <>
      <Nav />
      <main className="flex-1 py-8 sm:py-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          {/* Accent-green 404 poster block styled after reference 03-error-404.png */}
          <div className="bg-cat-coding text-ink border-2 border-ink p-5 sm:p-8 shadow-[6px_6px_0_#EDE6D3]">
            {/* Top status bar */}
            <div
              className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-ink/30 text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span>■ SYSTEM FAILURE /// ROUTE NOT FOUND</span>
              <span>REF: 404_AR_2026 +</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 items-stretch">
              {/* Left 8 cols: Giant Anton ERROR 404 */}
              <div className="lg:col-span-8 flex flex-col justify-between">
                <h1
                  className="text-[clamp(4.5rem,14vw,11rem)] leading-[0.86] uppercase tracking-tight select-none"
                  style={{ fontFamily: 'var(--font-anton)' }}
                >
                  ERROR
                  <br />
                  404
                </h1>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="border border-ink p-4 bg-cat-coding flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs uppercase leading-relaxed font-semibold" style={{ fontFamily: 'var(--font-mono)' }}>
                      THE PAGE YOU ARE LOOKING FOR DOES NOT EXIST OR HAS BEEN MOVED.
                    </p>
                  </div>

                  <div className="border border-ink p-4 bg-ink text-cat-coding flex flex-col justify-between gap-3">
                    <span className="text-xs uppercase tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>
                      STATUS CODE: 404 NOT FOUND
                    </span>
                    <Link
                      to="/"
                      className="btn-poster inline-flex items-center justify-center bg-cat-coding text-ink px-4 py-2.5 text-xs font-bold uppercase tracking-widest border border-ink"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      BACK TO REWINDS ▸
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right 4 cols: Wireframe globe + hazard strip + barcode */}
              <div className="lg:col-span-4 flex flex-col gap-4">
                <div className="bg-ink text-cat-coding p-4 border border-ink flex-1 flex flex-col justify-between">
                  <div className="flex justify-between text-[10px] uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
                    <span>SERVER RESPONSE:</span>
                    <span>+</span>
                  </div>
                  <CategoryArt category="dev-tools" className="my-3 h-40 border-cat-coding/30" />
                  <div className="text-[11px] uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
                    NOT_FOUND // SIGNAL LOST
                  </div>
                </div>

                <div
                  className="h-6 border border-ink"
                  style={{
                    background:
                      'repeating-linear-gradient(-45deg, #07080A 0px, #07080A 10px, #8BE04E 10px, #8BE04E 20px)',
                  }}
                  aria-hidden="true"
                />

                <div className="border border-ink p-3 bg-cat-coding flex items-center justify-between">
                  <span className="text-xs font-bold uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
                    404 NOT_FOUND
                  </span>
                  <Barcode seed="error-404-poster" height={24} className="w-28 text-ink" />
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div
              className="pt-3 border-t border-ink/30 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-widest"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span>DIGITAL DEAD END +</span>
              <span>RECONNECT AND TRY AGAIN</span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
