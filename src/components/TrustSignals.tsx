import React from 'react';
import clsx from 'clsx';

const TrustList = [
    {
        title: 'BHP i Nadzór',
        description: 'Bezpieczeństwo przede wszystkim.',
    },
    {
        title: 'Pełna Dokumentacja',
        description: 'Karty przekazania odpadów (BDO).',
    },
    {
        title: 'Ubezpieczenie OC',
        description: 'Polisa na roboty wyburzeniowe.',
    },
    {
        title: 'Doświadczenie',
        description: 'Specjalizacja w trudnych warunkach.',
    },
];

export default function TrustSignals(): JSX.Element {
    return (
        <section className="trust-signals">
            <div className="container">
                <div className="row">
                    {TrustList.map((props, idx) => (
                        <div key={idx} className="col col--3">
                            <div className="text--center">
                                <h4 style={{ marginBottom: '0.2rem' }}>{props.title}</h4>
                                <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>{props.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
