import React from 'react';
import Layout from '@theme/Layout';

export default function PrivacyPage(): JSX.Element {
    return (
        <Layout title="Polityka Prywatności">
            <main className="container margin-vert--xl">
                <h1>Polityka Prywatności i Plików Cookies</h1>
                <p>Niniejsza Polityka Prywatności określa zasady przetwarzania i ochrony danych osobowych przekazanych przez Użytkowników w związku z korzystaniem ze serwisu internetowego <strong>terenzero.pl</strong>.</p>

                <h2>1. Administrator Danych</h2>
                <p>Administratorem danych osobowych w rozumieniu rozporządzenia o ochronie danych osobowych (RODO) jest:</p>
                <div className="alert alert--secondary">
                    <p><strong>Agadom Sp. z o.o.</strong><br />
                        ul. Elżbiety Drużbackiej 136<br />
                        30-699 Kraków<br />
                        NIP: 679-328-71-74<br />
                        E-mail: kontakt@agadom.com.pl</p>
                </div>

                <h2>2. Cele przetwarzania danych</h2>
                <p>Przetwarzamy Twoje dane w następujących celach:</p>
                <ul>
                    <li>Udzielenie odpowiedzi na zapytania przesłane przez formularz kontaktowy lub e-mail (podstawa prawna: art. 6 ust. 1 lit. f RODO - prawnie uzasadniony interes administratora).</li>
                    <li>Przygotowanie oferty i realizacja usług na żądanie osoby, której dane dotyczą (podstawa prawna: art. 6 ust. 1 lit. b RODO).</li>
                    <li>Prowadzenie analiz statystycznych w celu poprawy funkcjonalności strony (pliki cookies).</li>
                </ul>

                <h2>3. Odbiorcy danych</h2>
                <p>Twoje dane mogą być przekazywane podmiotom przetwarzającym je na nasze zlecenie, np. dostawcom usług IT, hostingu (Netlify, GitHub) oraz podmiotom uprawnionym do uzyskania danych na podstawie obowiązującego prawa.</p>

                <h2>4. Twoje prawa</h2>
                <p>Masz prawo do:</p>
                <ul>
                    <li>Dostępu do swoich danych, ich sprostowania, usunięcia lub ograniczenia przetwarzania.</li>
                    <li>Wniesienia sprzeciwu wobec przetwarzania danych.</li>
                    <li>Przenoszenia danych.</li>
                    <li>Wniesienia skargi do organu nadzorczego (Prezesa Urzędu Ochrony Danych Osobowych).</li>
                </ul>

                <h2>5. Pliki Cookies</h2>
                <p>Strona wykorzystuje pliki cookies (ciasteczka) w celu zapewnienia prawidłowego działania serwisu oraz w celach statystycznych.</p>
                <p>Możesz w każdej chwili zmienić ustawienia dotyczące cookies w swojej przeglądarce internetowej. Korzystanie z naszego serwisu bez zmiany ustawień dotyczących cookies oznacza, że będą one zamieszczane w Twoim urządzeniu końcowym.</p>
            </main>
        </Layout>
    );
}
