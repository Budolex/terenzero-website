import React from 'react';
import Layout from '@theme/Layout';

export default function CookiesPage(): JSX.Element {
    return (
        <Layout title="Polityka Cookies">
            <main className="container margin-vert--xl">
                <h1>Polityka Plików Cookies</h1>
                <p>Niniejsza Polityka Cookies stanowi uzupełnienie Polityki Prywatności i wyjaśnia szczegółowo, jak i dlaczego używamy plików cookies.</p>

                <h2>1. Czym są pliki cookies?</h2>
                <p>Pliki cookies (tzw. "ciasteczka") stanowią dane informatyczne, w szczególności pliki tekstowe, które przechowywane są w urządzeniu końcowym Użytkownika Serwisu i przeznaczone są do korzystania ze stron internetowych Serwisu.</p>

                <h2>2. Rodzaje wykorzystywanych cookies</h2>
                <ul>
                    <li><strong>Cookies niezbędne (techniczne):</strong> Umożliwiające korzystanie z usług dostępnych w ramach Serwisu, np. uwierzytelniające pliki cookies wykorzystywane do usług wymagających uwierzytelniania w ramach Serwisu.</li>
                    <li><strong>Cookies wydajnościowe/analityczne:</strong> Umożliwiające zbieranie informacji o sposobie korzystania ze stron internetowych Serwisu (np. Google Analytics), co pomaga nam ulepszać jego strukturę i zawartość.</li>
                </ul>

                <h2>3. Zarządzanie plikami cookies</h2>
                <p>W wielu przypadkach oprogramowanie służące do przeglądania stron internetowych (przeglądarka internetowa) domyślnie dopuszcza przechowywanie plików cookies w urządzeniu końcowym Użytkownika. Użytkownicy Serwisu mogą dokonać w każdym czasie zmiany ustawień dotyczących plików cookies.</p>

                <div className="alert alert--info">
                    <p>Szczegółowe informacje o możliwości i sposobach obsługi plików cookies dostępne są w ustawieniach oprogramowania (przeglądarki internetowej).</p>
                </div>
            </main>
        </Layout>
    );
}
