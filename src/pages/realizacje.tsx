import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const CaseStudies = [
    {
        title: 'Rozbiórka hali magazynowej',
        location: 'Kraków, Rybitwy',
        scope: 'Wyburzenie mechaniczne, kruszenie betonu, niwelacja.',
        result: 'Odzyskano 2000 ton kruszywa.',
        image: 'img/docusaurus-social-card.jpg', // Placeholder
    },
    {
        title: 'Selektywna rozbiórka kamienicy',
        location: 'Kraków, Stare Miasto',
        scope: 'Ręczny demontaż stropów, zachowanie fasady.',
        result: 'Prace bez uciążliwości dla sąsiadów.',
        image: 'img/docusaurus-social-card.jpg', // Placeholder
    },
    {
        title: 'Likwidacja estakady',
        location: 'Skawina, Teren Przemysłowy',
        scope: 'Demontaż konstrukcji stalowej, cięcie tlenowe.',
        result: 'Złom przekazany do huty.',
        image: 'img/docusaurus-social-card.jpg', // Placeholder
    },
];

export default function CaseStudiesPage(): JSX.Element {
    return (
        <Layout
            title="Realizacje - Wyburzenia i Rozbiórki"
            description="Zobacz nasze wybrane realizacje. Wyburzenia hal, rozbiórki w centrum Krakowa, roboty ziemne.">
            <main className="container margin-vert--xl">
                <h1 className="text--center margin-bottom--lg">Nasz Realizacje</h1>
                <p className="lead text--center margin-bottom--xl">Przykłady wykonanych prac w Krakowie i Małopolsce.</p>

                <div className="row">
                    {CaseStudies.map((item, idx) => (
                        <div key={idx} className="col col--4 margin-bottom--lg">
                            <div className="card h-100">
                                <div className="card__header">
                                    <h3>{item.title}</h3>
                                </div>
                                <div className="card__body">
                                    <p><strong>Lokalizacja:</strong> {item.location}</p>
                                    <p><strong>Zakres:</strong> {item.scope}</p>
                                    <p><strong>Wynik:</strong> {item.result}</p>
                                </div>
                                <div className="card__footer">
                                    <div className="alert alert--secondary">Oto przykład realizacji (Template)</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text--center margin-top--xl">
                    <h3>Masz podobny projekt?</h3>
                    <Link to="/kontakt" className="button button--primary button--lg">
                        Zapytaj o wycenę
                    </Link>
                </div>
            </main>
        </Layout>
    );
}
