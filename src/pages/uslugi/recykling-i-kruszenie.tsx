import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function ServicePage(): JSX.Element {
    return (
        <Layout
            title="Recykling Gruzu i Kruszenie Betonu"
            description="Mobilne kruszenie gruzu na placu budowy. Odzysk kruszywa, oszczędność na transporcie i zakupie materiału.">
            <main className="container margin-vert--xl">
                <div className="row">
                    <div className="col col--8">
                        <h1>Recykling i Kruszenie</h1>
                        <p className="lead">Zmień odpad w pełnowartościowy materiał budowlany bezpośrednio na placu budowy.</p>

                        <h2>Mobilne kruszenie gruzu</h2>
                        <p>Oferujemy usługę kruszenia gruzu betonowego i ceglanego przy użyciu mobilnych kruszarek szczękowych i udarowych.</p>

                        <h2>Korzyści</h2>
                        <ul>
                            <li><strong>Oszczędność:</strong> Nie płacisz za wywóz gruzu i zakup kruszywa pod podbudowę.</li>
                            <li><strong>Ekologia:</strong> Zmniejszasz ślad węglowy inwestycji.</li>
                            <li><strong>Logistyka:</strong> Redukcja ruchu ciężarówek na budowie.</li>
                        </ul>

                        <h2>Zastosowanie kruszywa z recyklingu</h2>
                        <p>Otrzymany materiał (frakcje 0-31, 0-63 mm) idealnie nadaje się na podbudowy dróg, placów, chodników oraz utwardzanie terenu.</p>
                    </div>
                    <div className="col col--4">
                        <div className="card padding--lg item-shadow--lw sticky-top" style={{ top: '100px' }}>
                            <h3>Zapytaj o kruszenie</h3>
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
