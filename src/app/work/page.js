'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import Link from "next/link";

function getImageUrl(project) {
    const files = project.properties?.imageUrl?.files;
    if (!files?.length) return null;
    const f = files[0];
    return f.type === 'external' ? f.external.url : f.file?.url ?? null;
}

function getName(project) {
    return project.properties?.Name?.title?.[0]?.plain_text ?? 'Untitled';
}

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('/api/work')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch projects');
                return res.json();
            })
            .then(data => {
                setProjects(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="page"><p>Loading...</p></div>;
    if (error) return <div className="page"><p>Error: {error}</p></div>;

    return <div className="page">
        <div className={styles.grid}>
            {projects.map((project, i) => {
                const imageUrl = getImageUrl(project);
                const name = getName(project);
                const slug = project.properties?.slug?.rich_text?.[0]?.plain_text ?? project.id;
                return <Link key={project.id ?? i} className={styles.project} href={`/project/${slug}`}>
                    {imageUrl && <img loading="lazy" className={styles.projectImage} src={imageUrl} alt={name} />}
                    <span className={styles.projectName}>{name}</span>
                </Link>;
            })}
        </div>
    </div>;
}
