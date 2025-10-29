import ProfileSection from "../subComponents/ProfileSection";
import SummarySection from "../subComponents/SummarySection";
import Skills from "../subComponents/SkillsSection";
import ProjectSection from "../subComponents/ProjectSection";

export default function Home() {

    return (
        <>
            <header className="relative overflow-hidden text-center py-10 mb-4 bg-gradient-to-r from-violet-200 via-blue-100 to-pink-100 shadow-lg">
                {/* Animated gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-violet-300 via-blue-200 to-pink-200 opacity-30 animate-gradient-x"></div>

                <div className="relative z-10">
                    <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 drop-shadow-md animate-float">
                        My Portfolio
                    </h1>
                    <p className="text-lg mt-4 text-gray-700 italic animate-fadeIn">
                        “Where syntax meets madness and beauty emerges.”
                    </p>
                </div>
            </header>

            <div className="max-w-5xl mx-auto px-4 space-y-8">

                <ProfileSection />

                <SummarySection />
                <Skills />
                <ProjectSection />
            </div>
            <footer className="text-center py-6 text-gray-600">
                <p>Made with ❤️ by Pushyanth | © {new Date().getFullYear()}</p>
            </footer>



        </>
    )
}