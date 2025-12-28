import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import TrustSignals from '@site/src/components/TrustSignals';

function HomepageHeader() {
    const { siteConfig } = useDocusaurusContext();
    return (
        <header className="hero-custom">
            <div className="container">
                <h1>{siteConfig.title}</h1>
                <p className="hero__subtitle">{siteConfig.tagline}</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
                    <Link
                        className="button button--secondary button--lg uppercase"
                        to="/kontakt">
                        Zapytaj o wycenę
                    </Link>
                    <Link
                        className="button button--outline button--secondary button--lg uppercase"
                        style={{ color: 'white', borderColor: 'white' }}
                        to="/uslugi">
                        Zobacz usługi
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default function Home(): JSX.Element {
    const { siteConfig } = useDocusaurusContext();
    return (
        <Layout
            title={`Rozbiórki i Wyburzenia Kraków`}
            description="TerenZero - Profesjonalne wyburzenia, rozbiórki, recykling i przygotowanie terenu pod inwestycję w Krakowie i Małopolsce. Pełna dokumentacja BDO.">
            <HomepageHeader />
            <TrustSignals />
            <main>
                <HomepageFeatures />

                <section className="padding-vert--xl text--center" style={{ background: '#f4f6f8' }}>
                    <div className="container">
                        <h2>Obszar działania: Kraków + 150 km</h2>
                        <p className="margin-bottom--lg">Obsługujemy inwestycje w całej Małopolsce i na Śląsku.</p>
                        <Link to="/obszar-dzialania" className="button button--primary button--lg">
                            Sprawdź mapę dojazdu
                        </Link>
                    </div>
                </section>

            </main>
        </Layout>
    );
}
