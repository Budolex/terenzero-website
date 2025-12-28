import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function ForDevelopers(): JSX.Element {
    return (
        <Layout
            title="Dla Deweloperów - Przygotowanie Inwestycji"
            description="Kompleksowa obsługa deweloperów: czyszczenie działek, wyburzenia, dokumentacja BDO. Terminowość i profesjonalizm.">
            <div className="hero hero--primary hero-custom" style={{
                background: 'linear-gradient(rgba(15, 61, 100, 0.85), rgba(10, 43, 70, 0.9)), url("/img/hero.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: 'white',
                padding: '6rem 2rem',
                clipPath: 'polygon(0 0, 100% 0, 100% 90%, 0 100%)'
            }}>
                <div className="container">
                    <h1>Oferta dla Deweloperów</h1>
                    <p className="hero__subtitle">Twój partner w przygotowaniu terenu pod inwestycję</p>
                </div>
            </div>
            <main className="container margin-vert--xl">
                <div className="row">
                    <div className="col col--8">
                        <h2>Czego oczekujesz od wykonawcy?</h2>
                        <ul className="clean-list" style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
                            <li>✅ <strong>Terminowości:</strong> Wiemy, że harmonogram budowy nie wybacza opóźnień.</li>
                            <li>✅ <strong>Legalności:</strong> Pełna odpowiedzialność za odpady (BDO) i BHP.</li>
                            <li>✅ <strong>Kompleksowości:</strong> Od wyburzenia, przez wywóz, aż po niwelację terenu.</li>
                        </ul>

                        <hr className="margin-vert--lg" />

                        <h3>Nasze atuty w pracy z deweloperami</h3>
                        <div className="row">
                            <div className="col col--6">
                                <h4>Dokumentacja dla urzędów</h4>
                                <p>Przygotowujemy kompletną dokumentację powykonawczą, karty przekazania odpadów i oświadczenia niezbędne do odbiorów.</p>
                            </div>
                            <div className="col col--6">
                                <h4>Elastyczność</h4>
                                <p>Pracujemy w systemie wielozmianowym, jeśli wymaga tego harmonogram. Dostosowujemy się do logistyki budowy.</p>
                            </div>
                        </div>

                        <h3>Realizacje</h3>
                        <p>Współpracowaliśmy przy przygotowaniu terenów pod osiedla mieszkaniowe i obiekty biurowe w Krakowie i okolicach.</p>
                    </div>
                    <div className="col col--4">
                        <div className="card padding--lg item-shadow--lw sticky-top" style={{ top: '100px' }}>
                            <h3>Rozpocznij współpracę</h3>
                            <p>Szukasz stałego partnera do wyburzeń?</p>
                            <Link to="/kontakt" className="button button--primary button--block">
                                Zapytaj o ofertę B2B
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
