import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function ServicePage(): JSX.Element {
    return (
        <Layout
            title="Rozbiórki Selektywne i Ręczne"
            description="Precyzyjne rozbiórki w centrach miast, przy czynnych zakładach. Minimalizacja hałasu i zapylenia.">
            <main className="container margin-vert--xl">
                <div className="row">
                    <div className="col col--8">
                        <h1>Rozbiórki Selektywne</h1>
                        <p className="lead">Precyzyjny demontaż w wymagających warunkach: centra miast, zabytki, czynne zakłady przemysłowe.</p>

                        <h2>Na czym to polega?</h2>
                        <p>Rozbiórka selektywna to kontrolowany demontaż, gdzie każdy rodzaj odpadu (drewno, stal, szkło, gruz) jest oddzielany u źródła. Pozwala to na maksymalny recykling i obniżenie kosztów utylizacji.</p>

                        <h2>Zakres prac</h2>
                        <ul>
                            <li>Demontaż ręczny instalacji i wykończeń.</li>
                            <li>Rozbiórka ścian działowych i stropów wewnątrz budynków.</li>
                            <li>Usuwanie fasad i elewacji bez naruszania konstrukcji nośnej.</li>
                            <li>Prace w obiektach zabytkowych pod nadzorem konserwatora.</li>
                        </ul>

                        <h2>Bezpieczeństwo i BHP</h2>
                        <p>Stosujemy kurtyny przeciwpyłowe, zraszacze i ekrany akustyczne, aby zminimalizować uciążliwość dla sąsiedztwa. Każdy projekt poprzedzamy planem BiOZ.</p>
                    </div>
                    <div className="col col--4">
                        <div className="card padding--lg item-shadow--lw sticky-top" style={{ top: '100px' }}>
                            <h3>Zapytaj o wycenę</h3>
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
