import profileImg from '../assets/oladejo-kehinde.jpg';

export default function About({ id = "about" }) {
    return (
        <section
            id={id}
            className="relative overflow-hidden bg-body px-6 py-20 text-base-text transition-colors duration-300 md:px-16"
        >
            <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

                {/* LEFT: Image with subtle frame */}
                <div className="relative mx-auto w-full max-w-sm">
                    <div
                        aria-hidden="true"
                        className="absolute -bottom-8 -left-8 h-44 w-44 rounded-full bg-gray-medium/10 blur-3xl"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute -top-8 -right-8 h-44 w-44 rounded-full bg-gray-medium/10 blur-3xl"
                    />

                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-gray-medium/20 bg-card shadow-sm">
                        <img
                            src={profileImg}
                            alt="Oladejo Kehinde"
                            className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
                        />
                    </div>
                </div>

                {/* RIGHT: Text */}
                <div className="flex w-full flex-col items-start justify-center gap-4">
                    <div className="inline-flex flex-col items-start">
                        <span className="text-xs font-semibold uppercase tracking-widest text-muted-text">
                            ABOUT ME
                        </span>
                        <h2 className="mt-1.5 text-xl font-bold tracking-tight text-base-text sm:text-2xl">
                            CREATING SOLUTIONS, NOT JUST AUTOMATIONS.
                        </h2>
                        <span
                            aria-hidden="true"
                            className="mt-1.5 h-0.5 w-10 rounded-full bg-primary"
                        />
                    </div>

                    <div className="space-y-4 break-words text-[15px] leading-7 text-muted-text sm:space-y-5 sm:text-base sm:leading-8 md:text-[17px]">
                        <p>
                            My work focuses on assisting individuals, businesses, and teams by simplifying daily operations through workflow automation, data management, and practical digital solutions.
                        </p>
                        <p>
                            From client onboarding and inquiry management to organizing information and streamlining email communication, I create systems that reduce repetitive tasks and make work more efficient.
                        </p>
                        <p>
                            Beyond my technical work, I'm actively involved in tech communities, contributing to program planning, member growth, and community engagement.
                        </p>
                        <p>
                            Working collaboratively with these teams has strengthened my communication, teamwork, and problem-solving skills, enabling me to contribute effectively toward shared goals.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}