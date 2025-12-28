import React from 'react';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

export default function ServicesIndex(): JSX.Element {
    return (
        <Layout
            title="Nasze Usługi"
            description="Pełna oferta TerenZero: wyburzenia, rozbiórki selektywne, recykling gruzu, usuwanie azbestu. Sprawdź szczegóły.">
            <div className="hero hero--primary hero-custom">
                <div className="container">
                    <h1>Usługi TerenZero</h1>
                    <p className="hero__subtitle">Kompleksowe przygotowanie terenu pod inwestycję</p>
                </div>
            </div>
            <main>
                <HomepageFeatures />
                <section className="container padding-vert--xl">
                    <h2>Dlaczego my?</h2>
                    <div className="row">
                        <div className="col col--6">
                            <h3>Proces w 5 krokach</h3>
                            <ul>
                                <li><strong>1. Wizja lokalna + ocena ryzyka:</strong> Dokładna analiza obiektu.</li>
                                <li><strong>2. Plan i harmonogram:</strong> Optymalizacja czasu i kosztów.</li>
                                <li><strong>3. Zabezpieczenia BHP + strefy:</strong> Pełne bezpieczeństwo.</li>
                                <li><strong>4. Rozbiórka + selekcja:</strong> Maksymalny odzysk surowców.</li>
                                <li><strong>5. Protokoły + przekazanie:</strong> Teren gotowy do budowy.</li>
                            </ul>
                        </div>
                        <div className="col col--6">
                            <h3>Gwarancja TerenZero</h3>
                            <p>Działamy legalnie, wystawiamy karty KPO, posiadamy ubezpieczenie OC na roboty wyburzeniowe. Z nami nie martwisz się o formalności.</p>
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
