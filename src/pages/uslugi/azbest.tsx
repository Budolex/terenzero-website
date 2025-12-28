import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function ServicePage(): JSX.Element {
    return (
        <Layout
            title="Demontaż i Utylizacja Azbestu"
            description="Bezpieczne usuwanie azbestu (eternitu). Zgłoszenia, demontaż, transport ADR i utylizacja. Kraków i Małopolska.">
            <main className="container margin-vert--xl">
                <div className="row">
                    <div className="col col--8">
                        <h1>Demontaż Azbestu (Eternitu)</h1>
                        <p className="lead">Specjalistyczne usuwanie wyrobów zawierających azbest zgodnie z rygorystycznymi normami prawnymi.</p>

                        <div className="alert alert--danger margin-bottom--lg">
                            <strong>Uwaga!</strong> Samodzielne usuwanie azbestu jest nielegalne i grozi wysokimi karami oraz utratą zdrowia.
                        </div>

                        <h2>Procedura usuwania azbestu</h2>
                        <ol>
                            <li><strong>Zgłoszenie:</strong> Informujemy Inspekcję Pracy i Nadzór Budowlany o planowanych pracach (z 7-dniowym wyprzedzeniem).</li>
                            <li><strong>Zabezpieczenie:</strong> Wyznaczamy strefę niebezpieczną, oznaczamy teren.</li>
                            <li><strong>Demontaż:</strong> Prace na mokro, przy użyciu środków wiążących włókna. Pracownicy w pełnych kombinezonach ochronnych.</li>
                            <li><strong>Pakowanie:</strong> Szczelne pakowanie płyt w folię i oznaczanie ostrzeżeniami.</li>
                            <li><strong>Transport i Utylizacja:</strong> Przewóz na składowisko odpadów niebezpiecznych.</li>
                        </ol>

                        <h2>Wymagane dokumenty</h2>
                        <p>Po zakończeniu prac otrzymasz <strong>Oświadczenie Wykonawcy</strong> o prawidłowym wykonaniu prac oraz usuwaniu wyrobów, niezbędne do wykreślenia azbestu z ewidencji gminy.</p>
                    </div>
                    <div className="col col--4">
                        <div className="card padding--lg item-shadow--lw sticky-top" style={{ top: '100px' }}>
                            <h3>Masz azbest?</h3>
                            <p>Zleć to profesjonalistom.</p>
                            <Link to="/kontakt" className="button button--primary button--block">
                                Wycena demontażu
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
