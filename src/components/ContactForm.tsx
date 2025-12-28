import React from 'react';
import styles from './ContactForm.module.css';

// We can add specific styles here or use global custom.css
// For now, let's keep it simple with standard classes

export default function ContactForm(): JSX.Element {
    return (
        <section className="padding-vert--lg">
            <div className="container">
                <div className="row">
                    <div className="col col--6 col--offset-3">
                        <h2>Zapytaj o wycenę</h2>
                        <p>Wypełnij formularz poniżej lub wyślij e-mail.</p>
                        <form
                            name="contact"
                            method="POST"
                            data-netlify="true"
                            action="/success"
                            className="card padding--lg"
                        >
                            <input type="hidden" name="form-name" value="contact" />

                            <div className="margin-bottom--md">
                                <label htmlFor="name" className="display-block margin-bottom--sm">Imię i nazwisko / Firma</label>
                                <input type="text" id="name" name="name" className="button--block padding--sm input-text" required />
                            </div>

                            <div className="margin-bottom--md">
                                <label htmlFor="email" className="display-block margin-bottom--sm">E-mail</label>
                                <input type="email" id="email" name="email" className="button--block padding--sm input-text" required />
                            </div>

                            <div className="margin-bottom--md">
                                <label htmlFor="phone" className="display-block margin-bottom--sm">Telefon</label>
                                <input type="tel" id="phone" name="phone" className="button--block padding--sm input-text" required />
                            </div>

                            <div className="margin-bottom--md">
                                <label htmlFor="location" className="display-block margin-bottom--sm">Lokalizacja obiektu</label>
                                <input type="text" id="location" name="location" className="button--block padding--sm input-text" />
                            </div>

                            <div className="margin-bottom--md">
                                <label htmlFor="message" className="display-block margin-bottom--sm">Szczegóły zlecenia</label>
                                <textarea id="message" name="message" rows={5} className="button--block padding--sm input-text" placeholder="Typ obiektu, powierzchnia, termin..."></textarea>
                            </div>

                            <div className="margin-bottom--md">
                                <label>
                                    <input type="checkbox" name="asbestos" /> Czy możliwy azbest?
                                </label>
                            </div>

                            <div className="margin-bottom--md">
                                <label>
                                    <input type="checkbox" name="consent" required /> Wyrażam zgodę na przetwarzanie danych (RODO).
                                </label>
                            </div>

                            <button type="submit" className="button button--primary button--block uppercase">Wyślij zapytanie</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
