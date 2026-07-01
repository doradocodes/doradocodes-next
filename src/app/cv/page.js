import Subnav from "@/components/Subnav/Subnav";
import {workExperience} from "@/data/cv";
import CanvasAnimation from "@/components/CanvasAnimation/CanvasAnimation";
import {NavArrowRight} from "iconoir-react";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";

const FRAMES = Array.from({ length: 35 }, (_, i) =>
    `/assets/folder_animation/folder_animation_${String(i + 2).padStart(5, '0')}.png`
);

export default function CVPage() {
    return <div className="page">
        <Breadcrumb items={[
            { label: 'Dora Do', href: '/', icon: true },
            { label: 'CV', href: '/cv', icon: true },
        ]} />

        <div className="flex flex-col gap-20 max-w-[1200px]">
            <section className="content grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-10">
                <h3 id="work-experience" className="font-bold redaction35 text-2xl md:justify-self-end">Work Experience</h3>
                <div className="flex flex-col gap-8 max-w-[800px]">
                    {workExperience.map((job, i) =>
                        <div key={i} className="mb-3">
                            <p className="uppercase font-medium text-[0.8em] tracking-[0.05rem] text-gray-500 mb-2">{job.startYear}—{job.endYear}</p>
                            <div className="flex flex-col md:flex-row justify-between md:items-center gap-1 mb-2">
                                <p className="font-medium mb-2">{job.title}<span className="mx-2">—</span>{job.company}</p>
                                <p className="italic mb-2 text-sm">{job.location}</p>
                            </div>
                            <p className="mb-3">{job.description}</p>
                            <ul className="list-disc">
                                {job.responsibilities.map((responsibility, i) =>
                                    <li key={i}>{responsibility}</li>
                                )}
                            </ul>
                        </div>
                    )}
                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-10">
                <h3 id="education" className="font-bold redaction35 text-2xl md:justify-self-end">Education</h3>
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col gap-1">
                        <p className="uppercase font-medium text-[0.8em] tracking-[0.05rem] text-gray-500">2022—2023</p>
                        <p className="font-medium">M.A. Interactive Media Arts<span className="mx-2">—</span> New York University</p>
                        <p>New York, NY</p>
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="uppercase font-medium text-[0.8em] tracking-[0.05rem] text-gray-500">2011—2015</p>
                        <p className="font-medium">B.S. Computer Science<span className="mx-2">—</span> San Jose State University</p>
                        <p>San Jose, CA</p>
                    </div>
                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-10">
                <h3 id="grants" className="font-bold redaction35 text-2xl md:justify-self-end">Grants &amp; Residencies</h3>
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col gap-1">
                        <p className="uppercase font-medium text-[0.8em] tracking-[0.05rem] text-gray-500">2024</p>
                        <p className="font-medium">pr05 Grant<span className="mx-2">—</span> Processing Foundation</p>
                        <p>Prototyping a Collaborative Code Editor For Processing</p>
                        <p>New York, NY</p>
                    </div>

                    <div className="flex flex-col gap-1">
                        <p className="uppercase font-medium text-[0.8em] tracking-[0.05rem] text-gray-500">2023—2024</p>
                        <p className="font-medium">Research Resident<span className="mx-2">—</span> New York University</p>
                        <p>New York, NY</p>
                    </div>
                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-10">
                <h3 id="teaching" className="font-bold redaction35 text-2xl md:justify-self-end">Teaching</h3>
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col gap-1">
                        <p className="uppercase font-medium text-[0.8em] tracking-[0.05rem] text-gray-500">2024—Current</p>
                        <p className="font-medium">MEDP 33100 Web Production 2<span className="mx-2">—</span> Hunter College</p>
                        <p>New York, NY</p>
                    </div>

                    <div className="flex flex-col gap-1">
                        <p className="uppercase font-medium text-[0.8em] tracking-[0.05rem] text-gray-500">2024</p>
                        <p className="font-medium">Interactive Web: Intro to HTML, CSS, and JavaScript<span className="mx-2">—</span> School of Visual Arts</p>
                        <p>New York, NY</p>
                    </div>

                    <div className="flex flex-col gap-1">
                        <p className="uppercase font-medium text-[0.8em] tracking-[0.05rem] text-gray-500">2023—2024</p>
                        <p className="font-medium">Teaching Assistant<span className="mx-2">—</span> New York University</p>
                        <p>New York, NY</p>
                    </div>
                </div>
            </section>
        </div>
    </div>
}
