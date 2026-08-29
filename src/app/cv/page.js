import { client, urlFor } from '@/lib/sanity';

export const metadata = {
    title: "CV",
    description: "Curriculum vitae of Dora Do — work experience, education, grants, residencies, teaching, and community involvement.",
    openGraph: {
        title: "CV | Dora Do",
        description: "Work experience, education, grants, residencies, and community involvement.",
    },
};
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import SanityBlocks from "@/components/SanityBlocks/SanityBlocks";

async function getCV() {
    return client.fetch(`*[_type == "cv"][0] {
        about, profileImage, workExperience, education, grantsAndResidencies, teachingAndCommunity
    }`);
}

function CvEntry({ entry }) {
    const endLabel = entry.current ? 'Current' : entry.endYear;
    const dateRange = entry.startYear
        ? `${entry.startYear}${endLabel ? `—${endLabel}` : ''}`
        : (endLabel ?? '');

    return (
        <div>
            {dateRange && <p className="uppercase font-medium text-[0.8em] tracking-[0.05rem] text-gray-500 mb-2">{dateRange}</p>}
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-1 mb-2">
                <p className="font-medium mb-2">
                    {entry.title}
                    {entry.organization && <><span className="mx-2">—</span>{entry.organization}</>}
                </p>
                {entry.location && <p className="italic mb-2 text-sm">{entry.location}</p>}
            </div>
            {entry.description?.length > 0 && <SanityBlocks content={entry.description} />}
        </div>
    );
}

function CvSection({ id, title, entries }) {
    if (!entries?.length) return null;
    return (
        <section className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-10">
            <h3 id={id} className="font-bold redaction35 text-2xl md:justify-self-end">{title}</h3>
            <div className="flex flex-col gap-8 max-w-[800px]">
                {entries.map((entry, i) => <CvEntry key={i} entry={entry} />)}
            </div>
        </section>
    );
}

export default async function CVPage() {
    const cv = await getCV();

    return <div className="page">
        <Breadcrumb items={[
            { label: 'Dora Do', href: '/', icon: true },
            { label: 'CV', href: '/cv', icon: true },
        ]} />

        <div className="flex flex-col gap-20 max-w-[1200px]">
            <section className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-10">
                <h3 id="about" className="font-bold redaction35 text-2xl md:justify-self-end hidden md:block">About</h3>
                <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-8 max-w-[800px]">
                    {cv?.about && <SanityBlocks content={cv.about} />}

                    {cv?.profileImage &&
                        <img
                            className="w-full max-w-36 rounded-full block"
                            src={urlFor(cv.profileImage).width(1200).url()}
                            alt="Dora Do profile picture"
                            loading="lazy"
                            decoding="async"
                        />
                    }

                </div>
            </section>
            <CvSection id="work-experience" title="Work Experience" entries={cv?.workExperience} />
            <CvSection id="education" title="Education" entries={cv?.education} />
            <CvSection id="grants" title="Grants & Residencies" entries={cv?.grantsAndResidencies} />
            <CvSection id="teaching" title="Teaching & Community" entries={cv?.teachingAndCommunity} />
        </div>
    </div>;
}
