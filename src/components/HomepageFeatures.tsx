import React from 'react';
import clsx from 'clsx';
import ServiceCard from './ServiceCard';

const FeatureList = [
    {
        title: 'Wyburzenia Mechaniczne',
        description: 'Kompleksowe wyburzenia hal, budynków i infrastruktury przemysłowej ciężkim sprzętem.',
        link: '/uslugi/wyburzenia-mechaniczne',
    },
    {
        title: 'Rozbiórki Selektywne',
        description: 'Precyzyjny demontaż ręczny i mechaniczny w zwartej zabudowie lub czynnych zakładach.',
        link: '/uslugi/rozbiorki-selektywne',
    },
    {
        title: 'Transport i Utylizacja',
        description: 'Wywóz gruzu i odpadów z pełną ewidencją w BDO. Własna flota transportowa.',
        link: '/uslugi/transport-i-utylizacja',
    },
    {
        title: 'Recykling i Kruszenie',
        description: 'Przetwarzanie gruzu na kruszywo budowlane. Oszczędność i ekologia.',
        link: '/uslugi/recykling-i-kruszenie',
    },
    {
        title: 'Demontaż Azbestu',
        description: 'Bezpieczne usuwanie i utylizacja materiałów niebezpiecznych zgodnie z przepisami.',
        link: '/uslugi/azbest',
    },
    {
        title: 'Niwelacja Terenu',
        description: 'Przygotowanie działki pod nową inwestycję. Wykopy i porządkowanie.',
        link: '/uslugi/niwelacja-i-przygotowanie-terenu',
    },
];

export default function HomepageFeatures(): JSX.Element {
    return (
        <section className="features-section">
            <div className="container">
                <h2 className="text--center margin-bottom--lg">Nasze Usługi</h2>
                <div className="feature-grid">
                    {FeatureList.map((props, idx) => (
                        <ServiceCard key={idx} {...props} />
                    ))}
                </div>
            </div>
        </section>
    );
}
