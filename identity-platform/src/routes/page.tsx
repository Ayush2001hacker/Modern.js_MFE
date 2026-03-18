import React, { Suspense } from 'react';
import { Helmet } from '@modern-js/runtime/head';

const ConnectorsList = React.lazy(() => import('remote/ConnectorsList'));

const Index = () => (
  <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
    <Helmet>
      <link
        rel="icon"
        type="image/x-icon"
        href="https://lf3-static.bytednsdoc.com/obj/eden-cn/uhbfnupenuhf/favicon.ico"
      />
    </Helmet>
    <main style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1a1a2e', marginBottom: 8 }}>
        Identity Platform
      </h1>
      <p style={{ color: '#6b7280', marginBottom: 32 }}>
        Host application consuming a remote component via Module Federation
      </p>

      <div
        style={{
          border: '1px solid #e5e7eb',
          borderRadius: 16,
          padding: 24,
          background: '#fafafa',
        }}
      >
        <Suspense
          fallback={
            <div style={{ textAlign: 'center', padding: 40, color: '#9ca3af' }}>
              Loading remote component...
            </div>
          }
        >
          <ConnectorsList />
        </Suspense>
      </div>
    </main>
  </div>
);

export default Index;
