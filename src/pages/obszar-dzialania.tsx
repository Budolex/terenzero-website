import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function AreaPage(): JSX.Element {
    return (
        <Layout
            title="Obszar Działania - Kraków i Małopolska"
            description="Świadczymy usługi wyburzeniowe w promieniu 150 km od Krakowa. Małopolska, Śląsk, Podkarpacie.">
            <main className="container margin-vert--xl">
                <h1 className="text--center">Obszar działania</h1>
                <p className="lead text--center">Baza sprzętowa w Krakowie. Dojeżdżamy do 150 km.</p>

                <div className="row margin-top--xl">
                    <div className="col col--6">
                        <h2>Główne lokalizacje</h2>
                        <ul className="clean-list check-list">
                            <li>📍 <strong>Kraków</strong> (wszystkie dzielnice)</li>
                            <li>📍 <strong>Wieliczka, Niepołomice, Skawina</strong></li>
                            <li>📍 <strong>Bochnia, Brzesko, Tarnów</strong></li>
                            <li>📍 <strong>Oświęcim, Chrzanów, Olkusz</strong></li>
                            <li>📍 <strong>Myślenice, Wadowice, Sucha Beskidzka</strong></li>
                            <li>📍 <strong>Katowice i Aglomeracja Śląska</strong></li>
                        </ul>
                        <p className="margin-top--lg">
                            Realizujemy również większe projekty wyjazdowe na terenie całej Polski południowej.
                        </p>
                        <Link to="/kontakt" className="button button--primary button--lg">
                            Sprawdź dojazd
                        </Link>
                    </div>
                    <div className="col col--6">
                        <div style={{ position: 'relative', overflow: 'hidden', paddingTop: '56.25%', borderRadius: '8px', border: '1px solid #ddd' }}>
                            <iframe
                                title="Mapa zasięgu i dojazdu TerenZero"
                                src="https://maps.google.com/maps?q=ul.+Elżbiety+Drużbackiej+136,+30-699+Kraków&t=&z=10&ie=UTF8&iwloc=&output=embed"
                                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
