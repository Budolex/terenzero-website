import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function ServicePage(): JSX.Element {
    return (
        <Layout
            title="Wyburzenia Mechaniczne Kraków"
            description="Profesjonalne wyburzenia mechaniczne hal, budynków i infrastruktury ciężkim sprzętem. Kraków i okolice.">
            <main className="container margin-vert--xl">
                <div className="row">
                    <div className="col col--8">
                        <h1>Wyburzenia Mechaniczne</h1>
                        <img src="/img/service-mechanical.png" alt="Ciężki sprzęt wyburzeniowy w akcji" className="margin-bottom--lg shadow--md" style={{ borderRadius: '8px', width: '100%', maxHeight: '400px', objectFit: 'cover' }} />
                        <p className="lead">Szybkie i skuteczne usuwanie kubatury przy użyciu ciężkiego sprzętu wyburzeniowego.</p>

                        <h2>Co obejmuje usługa?</h2>
                        <ul>
                            <li>Wyburzanie hal przemysłowych i magazynowych.</li>
                            <li>Rozbiórka budynków mieszkalnych i komercyjnych.</li>
                            <li>Kruszenie elementów żelbetowych (fundamenty, stropy).</li>
                            <li>Wyburzanie obiektów inżynieryjnych (kominy, silosy).</li>
                        </ul>

                        <h2>Kiedy warto wybrać wyburzenie mechaniczne?</h2>
                        <p>Gdy liczy się czas i obiekt jest wolnostojący lub pozwala na bezpieczne użycie koparek wyburzeniowych. To najszybsza metoda oczyszczenia terenu.</p>

                        <h2>Park maszynowy</h2>
                        <p>Dysponujemy koparkami z osprzętem wyburzeniowym (szczęki, młoty hydrauliczne, nożyce) dostosowanym do różnych konstrukcji (stal, beton, cegła).</p>

                        <div className="alert alert--info margin-vert--md">
                            <strong>Dokumentacja:</strong> Po zakończeniu prac otrzymasz pełną dokumentację środowiskową i karty przekazania odpadów.
                        </div>
                    </div>
                    <div className="col col--4">
                        <div className="card padding--lg item-shadow--lw sticky-top" style={{ top: '100px' }}>
                            <h3>Zapytaj o wycenę</h3>
                            <p>Potrzebujesz wyburzyć budynek w Krakowie lub Małopolsce?</p>
                            <Link to="/kontakt" className="button button--primary button--block">
                                Skontaktuj się
                            </Link>
                            <hr />
                            <ul className="clean-list">
                                <li>✅ Bezpłatna wycena</li>
                                <li>✅ Wizja lokalna</li>
                                <li>✅ Legalna utylizacja</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
