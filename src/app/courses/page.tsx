import Link from 'next/link';
import { contactHref, pageMetadata, type Inquiry } from '@/lib/site';
import './page.css';

export const metadata = pageMetadata(
    'Online Courses Waitlist | PLA Academy',
    'Join the waitlist for online courses in communication, interview preparation and career growth from Performance and Learning Academy.',
    '/courses',
);

const courses: { title: string; description: string; inquiry: Inquiry }[] = [
    {
        title: 'Communication',
        description: 'Speak and write clearly at work, in meetings, emails and everyday conversations.',
        inquiry: 'waitlist-communication',
    },
    {
        title: 'Interview Preparation',
        description: 'Explain your value, handle tough questions and prepare for the role you want.',
        inquiry: 'waitlist-interview',
    },
    {
        title: 'Career Growth',
        description: 'Plan your next step, whether that is a promotion, a new role or a new skill.',
        inquiry: 'waitlist-career',
    },
];

export default function Courses() {
    return (
        <>
            <section className="courses-hero">
                <div className="container text-center max-w-md mx-auto">
                    <h1 className="heading-lg mb-2">Online Courses</h1>
                    <p className="hero-subtitle">
                        Courses in communication, interview preparation and career growth are being prepared. Join a waitlist to hear when one opens.
                    </p>
                </div>
            </section>

            <section className="section bg-surface">
                <div className="container">
                    <div className="grid grid-3">
                        {courses.map((course) => (
                            <div key={course.inquiry} className="course-card">
                                <h2 className="course-title">{course.title}</h2>
                                <p className="course-desc">{course.description}</p>
                                <Link href={contactHref(course.inquiry)} className="btn btn-primary w-full">Join the waitlist</Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
