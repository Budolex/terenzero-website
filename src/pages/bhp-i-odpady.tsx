import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function CompliancePage(): JSX.Element {
    return (
        <Layout
            title="BHP i Odpady - Standardy TerenZero"
            description="Bezpieczeństwo na budowie, legalna utylizacja odpadów, BDO, dokumentacja powykonawcza. Sprawdź nasze standardy.">
            <main className="container margin-vert--xl">
                <h1 className="text--center">Bezpieczeństwo i Ekologia</h1>
                <p className="lead text--center">Dwa filary naszej działalności: Ludzie i Środowisko.</p>

                <div className="row margin-top--xl">
                    <div className="col col--4">
                        <div className="card padding--lg h-100">
                            <h2 className="text--center">👷 BHP</h2>
                            <p>Roboty wyburzeniowe należą do najbardziej ryzykownych w budownictwie. Dlatego:</p>
                            <ul>
                                <li>Każda budowa posiada Plan BiOZ (Bezpieczeństwo i Ochrona Zdrowia).</li>
                                <li>Stosujemy strefy niebezpieczne i wygrodzenia.</li>
                                <li>Pracownicy posiadają aktualne badania i szkoleń.</li>
                                <li>Używamy certyfikowanych środków ochrony osobistej.</li>
                            </ul>
                        </div>
                    </div>
                    <div className="col col--4">
                        <div className="card padding--lg h-100">
                            <h2 className="text--center">♻️ Odpady (BDO)</h2>
                            <p>Gospodarka odpadami w pełnej zgodzie z ustawą:</p>
                            <ul>
                                <li>Jesteśmy zarejestrowani w BDO.</li>
                                <li>Wystawiamy Karty Przekazania Odpadów (KPO).</li>
                                <li>Maksymalizujemy recykling (kruszenie betonu, złom).</li>
                                <li>Odpowiadamy za transport i utylizację.</li>
                            </ul>
                        </div>
                    </div>
                    <div className="col col--4">
                        <div className="card padding--lg h-100">
                            <h2 className="text--center">📄 Dokumentacja</h2>
                            <p>Na koniec prac Inwestor otrzymuje komplet dokumentów:</p>
                            <ul>
                                <li>Protokoły odbioru robót.</li>
                                <li>Karty przekazania odpadów.</li>
                                <li>Oświadczenia o prawidłowości wykonania prac (dla PINB).</li>
                                <li>Dokumentację fotograficzną (na życzenie).</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="text--center margin-vert--xl">
                    <h3>Środowisko</h3>
                    <p style={{ maxWidth: '800px', margin: '0 auto' }}>
                        Dbamy o minimalizację wpływu na otoczenie. Stosujemy zraszacze wodne do ograniczenia pylenia.
                        Prowadzimy stały monitoring hałasu przy pracach w centrum miasta.
                    </p>
                </div>
            </main>
        </Layout>
    );
}
