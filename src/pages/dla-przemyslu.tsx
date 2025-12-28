import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function ForIndustry(): JSX.Element {
    return (
        <Layout
            title="Dla Przemysłu - Rozbiórki Przemysłowe"
            description="Wyburzenia i rozbiórki na terenie czynnych zakładów przemysłowych. BHP, PPOŻ, odzysk surowców.">
            <div className="hero hero--primary hero-custom" style={{
                background: 'linear-gradient(rgba(44, 62, 80, 0.85), rgba(76, 161, 175, 0.9)), url("/img/service-mechanical.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: 'white',
                padding: '6rem 2rem',
                clipPath: 'polygon(0 0, 100% 0, 100% 90%, 0 100%)'
            }}>
                <div className="container">
                    <h1>Oferta dla Przemysłu</h1>
                    <p className="hero__subtitle">Bezpieczne rozbiórki w czynnych zakładach</p>
                </div>
            </div>
            <main className="container margin-vert--xl">
                <div className="row">
                    <div className="col col--8">
                        <h2>Wyzwania w przemyśle</h2>
                        <p>Praca na terenie funkcjonującego zakładu wymaga szczególnych środków ostrożności, planowania logistyki i rygorystycznego przestrzegania BHP.</p>

                        <h3>Nasze specjalizacje</h3>
                        <ul>
                            <li>Demontaż hal stalowych i żelbetowych.</li>
                            <li>Rozbiórka kominów, silosów i estakad.</li>
                            <li>Demontaż linii technologicznych.</li>
                            <li>Kruszenie betonu i recykling na miejscu.</li>
                        </ul>

                        <h3>Odzysk materiałów</h3>
                        <p>Maksymalizujemy zysk Inwestora poprzez selekcję złomu stalowego i kolorowego oraz kruszenie gruzu do ponownego wykorzystania.</p>

                        <div className="alert alert--success">
                            <strong>Value Engineering:</strong> Często wartość odzyskanego złomu pokrywa znaczną część kosztów rozbiórki.
                        </div>

                        <h3 className="margin-top--lg">Standardy BHP</h3>
                        <p>Nasi pracownicy posiadają niezbędne uprawnienia (UDT, wysokościowe, gazowe). Opracowujemy IBWR i scisłe strefy bezpieczeństwa.</p>
                    </div>
                    <div className="col col--4">
                        <div className="card padding--lg item-shadow--lw sticky-top" style={{ top: '100px' }}>
                            <h3>Przetargi i zlecenia</h3>
                            <p>Skontaktuj się w sprawie wizji lokalnej.</p>
                            <Link to="/kontakt" className="button button--primary button--block">
                                Umów spotkanie
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
