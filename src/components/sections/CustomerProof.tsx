import rewinds from '../../data/rewinds.json';
import type { Rewind } from '../../types';
import { Logo } from '../Logo';
import '../../sections/customer-proof/style.css';

const allRewinds = rewinds as Rewind[];

export function CustomerProof() {
  return (
    <div className="customer-proof-root">
      <section className="customer-proof" aria-label="Featured tools">
        <div className="proof-layout" style={{ gridTemplateColumns: '1fr', gap: '20px' }}>
          <div className="customers">
            <p>Rewinds from tools you already use</p>
            <div
              className="logo-grid"
              style={{
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              }}
            >
              {allRewinds.map((item) => (
                <div
                  key={item.id}
                  className="tile"
                  style={{
                    gap: '10px',
                    padding: '14px 16px',
                    justifyContent: 'flex-start',
                  }}
                >
                  <Logo url={item.url} name={item.name} size={24} />
                  <span
                    style={{
                      fontSize: '13px',
                      fontWeight: 500,
                      color: 'var(--color-fg)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
