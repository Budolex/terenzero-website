import React, { useState, useEffect } from 'react';
import Link from '@docusaurus/Link';

export default function CookieBanner(): JSX.Element | null {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        // Check if user has already accepted or rejected cookies
        const cookieConsent = localStorage.getItem('cookie-consent');
        if (!cookieConsent) {
            setShowBanner(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'accepted');
        setShowBanner(false);
    };

    if (!showBanner) {
        return null;
    }

    return (
        <div className="cookie-banner" style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: '#1b1b1d',
            color: '#fff',
            padding: '1rem',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 -2px 10px rgba(0,0,0,0.2)',
            borderTop: '1px solid #444'
        }}>
            <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                <div style={{ flex: '1 1 300px' }}>
                    <strong>Szanujemy Twoją prywatność.</strong>
                    <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>
                        Używamy plików cookies, aby zapewnić prawidłowe działanie strony oraz (opcjonalnie) do analizy ruchu.
                        Możesz dowiedzieć się więcej w <Link to="/polityka-prywatnosci" style={{ color: '#ff8c00', textDecoration: 'underline' }}>Polityce Prywatności</Link>.
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        className="button button--primary"
                        onClick={handleAccept}
                    >
                        Akceptuję
                    </button>
                </div>
            </div>
        </div>
    );
}
