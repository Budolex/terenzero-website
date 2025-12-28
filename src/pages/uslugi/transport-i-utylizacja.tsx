import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function ServicePage(): JSX.Element {
    return (
        <Layout
            title="Transport i Utylizacja Gruzu"
            description="Wywóz gruzu i odpadów budowlanych Kraków. Kontenery, własna flota, pełna dokumentacja BDO.">
            <main className="container margin-vert--xl">
                <div className="row">
                    <div className="col col--8">
                        <h1>Transport i Utylizacja Odpadów</h1>
                        <p className="lead">Kompleksowa obsługa logistyczna odpadów budowlanych i poremontowych.</p>

                        <h2>Oferujemy</h2>
                        <ul>
                            <li>Wywóz gruzu (beton, cegła, ceramika).</li>
                            <li>Odbiór odpadów zmieszanych z budowy.</li>
                            <li>Transport materiałów sypkich (ziemia, piasek).</li>
                            <li>Wynajem kontenerów na gruz.</li>
                        </ul>

                        <h2>Legalność i BDO</h2>
                        <div className="alert alert--warning">
                            Jako wytwórca odpadów odpowiadasz za nie do momentu przekazania uprawnionemu podmiotowi. My przejmujemy tę odpowiedzialność.
                        </div>
                        <p className="margin-top--md">Wystawiamy Karty Przekazania Odpadów (KPO) w systemie BDO. Masz pewność, że Twoje odpady trafią do legalnej utylizacji lub recyklingu.</p>
                    </div>
                    <div className="col col--4">
                        <div className="card padding--lg item-shadow--lw sticky-top" style={{ top: '100px' }}>
                            <h3>Zamów wywóz</h3>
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
