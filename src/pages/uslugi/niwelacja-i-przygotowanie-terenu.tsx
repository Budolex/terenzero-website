import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function ServicePage(): JSX.Element {
    return (
        <Layout
            title="Niwelacja i Przygotowanie Terenu"
            description="Roboty ziemne, wykopy, niwelacja terenu pod inwestycję. Kompleksowe czyszczenie działek w Krakowie.">
            <main className="container margin-vert--xl">
                <div className="row">
                    <div className="col col--8">
                        <h1>Niwelacja i Przygotowanie Terenu</h1>
                        <p className="lead">Od "zielonej łąki" lub gruzowiska do terenu gotowego pod fundamenty. Kompleksowe roboty ziemne.</p>

                        <h2>Zakres usług</h2>
                        <ul>
                            <li>Niwelacja i profilowanie terenu.</li>
                            <li>Wykopy pod fundamenty i instalacje i przyłącza.</li>
                            <li>Wymiana gruntu (wywóz ziemi, dowóz kruszywa).</li>
                            <li>Karczowanie i usuwanie drzew/krzewów (wycinka pod inwestycję).</li>
                            <li>Utwardzanie dróg technologicznych i placów składowych.</li>
                        </ul>

                        <h2>Sprzęt</h2>
                        <p>Wykorzystujemy koparki gąsienicowe i kołowe, spycharki oraz wywrotki, co pozwala nam na szybką realizację nawet dużych zadań ziemnych.</p>
                    </div>
                    <div className="col col--4">
                        <div className="card padding--lg item-shadow--lw sticky-top" style={{ top: '100px' }}>
                            <h3>Przygotuj działkę</h3>
                            <Link to="/kontakt" className="button button--primary button--block">
                                Skontaktuj się
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
