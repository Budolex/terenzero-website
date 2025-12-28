import React from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';

export interface ServiceCardProps {
    title: string;
    description: string;
    link: string;
    icon?: React.ReactNode; // Or styling class
    className?: string;
}

export default function ServiceCard({ title, description, link, icon, className }: ServiceCardProps): JSX.Element {
    return (
        <div className={clsx('feature-card', className)}>
            {icon && <div className="text--center margin-bottom--md">{icon}</div>}
            <h3 className="text--center">{title}</h3>
            <p className="text--center">{description}</p>
            <div className="text--center margin-top--md">
                <Link className="button button--secondary button--outline" to={link}>
                    Więcej
                </Link>
            </div>
        </div>
    );
}
