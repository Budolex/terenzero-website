import React from 'react';
import CookieBanner from '@site/src/components/CookieBanner';

// Default implementation, that you can customize
export default function Root({ children }: { children: React.ReactNode }) {
    return (
        <>
            {children}
            <CookieBanner />
        </>
    );
}
