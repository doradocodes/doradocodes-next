import Subnav from "@/components/Subnav/Subnav";
import {workExperience} from "@/data/cv";

export default function CVPage() {
    return <div className="page white-background flex flex-col gap-20">
        {/*<Subnav*/}
        {/*    items={[*/}
        {/*        {id: 'work-experience', name: 'Work Experience'},*/}
        {/*        {id: 'education', name: 'Education'},*/}
        {/*        {id: 'awards', name: 'Awards & Grants'},*/}
        {/*    ]}*/}
        {/*/>*/}
        <section className="content grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-10">
            <h3 id="work-experience" className="font-bold">Work Experience</h3>
            <div className="flex flex-col gap-8">
                {workExperience.map((job, i) =>
                    <div key={i} className="flex flex-col gap-1">
                        <p className="uppercase font-semibold text-[0.8em] tracking-[0.05rem]">{job.startYear} - {job.endYear}</p>
                        <p className="font-semibold">{job.title}<span className="mx-2">|</span>{job.company}</p>
                        <p>{job.location}</p>
                        <p>{job.description}</p>
                        <ul>
                            {job.responsibilities.map((responsibility, i) =>
                                <li key={i}>{responsibility}</li>
                            )}
                        </ul>
                    </div>
                )}
            </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-10">
            <h3 id="education" className="font-bold">Education</h3>
            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-1">
                    <p className="uppercase font-semibold text-[0.8em] tracking-[0.05rem]">2022 - 2023</p>
                    <p className="font-semibold">M.A. Interactive Media Arts<span className="mx-2">|</span> New York University</p>
                    <p>New York, NY</p>
                </div>
                <div className="flex flex-col gap-1">
                    <p className="uppercase font-semibold text-[0.8em] tracking-[0.05rem]">2011 - 2015</p>
                    <p className="font-semibold">B.S. Computer Science<span className="mx-2">|</span> San Jose State University</p>
                    <p>San Jose, CA</p>
                </div>
            </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-10">
            <h3 id="grants" className="font-bold">Grants &amp; Residencies</h3>
            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-1">
                    <p className="uppercase font-semibold text-[0.8em] tracking-[0.05rem]">2024</p>
                    <p className="font-semibold">pr05 Grant<span className="mx-2">|</span> Processing Foundation</p>
                    <p>Prototyping a Collaborative Code Editor For Processing</p>
                    <p>New York, NY</p>
                </div>

                <div className="flex flex-col gap-1">
                    <p className="uppercase font-semibold text-[0.8em] tracking-[0.05rem]">2023 - 2024</p>
                    <p className="font-semibold">Research Resident<span className="mx-2">|</span> New York University</p>
                    <p>New York, NY</p>
                </div>
            </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-10">
            <h3 id="teaching" className="font-bold">Teaching</h3>
            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-1">
                    <p className="uppercase font-semibold text-[0.8em] tracking-[0.05rem]">2024 - Current</p>
                    <p className="font-semibold">MEDP 33100 Web Production 2<span className="mx-2">|</span> Hunter College</p>
                    <p>New York, NY</p>
                </div>

                <div className="flex flex-col gap-1">
                    <p className="uppercase font-semibold text-[0.8em] tracking-[0.05rem]">2024</p>
                    <p className="font-semibold">Interactive Web: Intro to HTML, CSS, and JavaScript<span className="mx-2">|</span> School of Visual Arts</p>
                    <p>New York, NY</p>
                </div>

                <div className="flex flex-col gap-1">
                    <p className="uppercase font-semibold text-[0.8em] tracking-[0.05rem]">2023 - 2024</p>
                    <p className="font-semibold">Teaching Assistant<span className="mx-2">|</span> New York University</p>
                    <p>New York, NY</p>
                </div>
            </div>
        </section>
    </div>
}
