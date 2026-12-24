import Link from 'next/link';
import { contactHref, pageMetadata, type Inquiry } from '@/lib/site';
import '@/app/programs/page.css';

type ProgramProps = { params: { slug: string } };

const programs: Record<string, { title: string; desc: string; inquiry: Inquiry }> = {
    career: {
        title: 'Career Transformation Programs',
        desc: 'A comprehensive suite of programs designed to bridge the gap between academic knowledge and corporate excellence.',
        inquiry: 'career',
    },
    corporate: {
        title: 'Corporate Skills Excellence',
        desc: 'Targeted interventions for teams and leaders to master the high-stakes skills of modern business.',
        inquiry: 'corporate-skills',
    },
    performance: {
        title: 'Peak Performance & Productivity',
        desc: 'Scientific frameworks and behavioral systems to unlock maximum cognitive output and sustainable growth.',
        inquiry: 'performance',
    },
};

export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(programs).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: ProgramProps) {
    const { title, desc } = programs[params.slug];
    return pageMetadata(`${title} | PLA Academy`, desc, `/programs/${params.slug}`);
}

export default function ProgramDetail({ params }: ProgramProps) {
    const program = programs[params.slug];

    return (
        <div className="program-detail-page">
            <section className="programs-hero">
                <div className="container text-center max-w-md mx-auto">
                    <h1 className="heading-lg mb-2">{program.title}</h1>
                    <p className="hero-subtitle">{program.desc}</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="text-center max-w-md mx-auto">
                        <h2 className="heading-md mb-2">Curriculum Overview</h2>
                        <p>We are currently finalizing the detailed modules for this program. Each curriculum is designed to be highly interactive, practical, and results-oriented.</p>
                        <div className="mt-4">
                            <Link href={contactHref(program.inquiry)} className="btn btn-primary">Enquire for Syllabus</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
