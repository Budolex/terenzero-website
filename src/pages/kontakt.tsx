import React from 'react';
import Layout from '@theme/Layout';
import ContactForm from '@site/src/components/ContactForm';

export default function ContactPage(): JSX.Element {
    return (
        <Layout
            title="Kontakt - TerenZero"
            description="Skontaktuj się z nami. Darmowa wycena wyburzeń i robót ziemnych w Krakowie.">
            <main>
                <div className="hero hero--dark">
                    <div className="container text--center">
                        <h1>Kontakt</h1>
                        <p className="hero__subtitle">Jesteśmy do Twojej dyspozycji</p>
                    </div>
                </div>

                <div className="container margin-vert--xl">
                    <div className="row">
                        <div className="col col--4">
                            <h2>Dane firmy</h2>
                            <p><strong>Marka:</strong> TerenZero</p>
                            <p><strong>Operator:</strong> Agadom Sp. z o.o.</p>
                            <p>Adres: ul. Elżbiety Drużbackiej 136, 30-699 Kraków</p>
                            <p>NIP: 679-328-71-74</p>
                            <p>KRS: 0001078988</p>

                            <h3 className="margin-top--lg">Szybki kontakt</h3>
                            <p>📞 +48 502 235 874</p>
                            <p>📧 kontakt@agadom.com.pl</p>
                        </div>
                        <div className="col col--8">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
