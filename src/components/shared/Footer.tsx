import { Instagram, Facebook, Twitter, Youtube } from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full bg-[#141414] text-[#808080] py-10 md:py-16 px-4 md:px-16 mt-20 font-light">
            <div className="max-w-5xl mx-auto">
                <div className="flex gap-6 mb-8 text-white">
                    <Facebook className="w-6 h-6 cursor-pointer hover:text-gray-400" />
                    <Instagram className="w-6 h-6 cursor-pointer hover:text-gray-400" />
                    <Twitter className="w-6 h-6 cursor-pointer hover:text-gray-400" />
                    <Youtube className="w-6 h-6 cursor-pointer hover:text-gray-400" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-8">
                    <ul className="flex flex-col gap-3">
                        <li className="hover:underline cursor-pointer">Audio and Subtitles</li>
                        <li className="hover:underline cursor-pointer">Media Center</li>
                        <li className="hover:underline cursor-pointer">Privacy</li>
                        <li className="hover:underline cursor-pointer">Contact Us</li>
                    </ul>
                    <ul className="flex flex-col gap-3">
                        <li className="hover:underline cursor-pointer">Audio Description</li>
                        <li className="hover:underline cursor-pointer">Investor Relations</li>
                        <li className="hover:underline cursor-pointer">Legal Notices</li>
                    </ul>
                    <ul className="flex flex-col gap-3">
                        <li className="hover:underline cursor-pointer">Help Center</li>
                        <li className="hover:underline cursor-pointer">Jobs</li>
                        <li className="hover:underline cursor-pointer">Cookie Preferences</li>
                    </ul>
                    <ul className="flex flex-col gap-3">
                        <li className="hover:underline cursor-pointer">Gift Cards</li>
                        <li className="hover:underline cursor-pointer">Terms of Use</li>
                        <li className="hover:underline cursor-pointer">Corporate Information</li>
                    </ul>
                </div>

                <button className="border border-[#808080] hover:text-white px-4 py-1 text-sm transition">
                    Service Code
                </button>

                <div className="mt-4 text-xs">
                    © 2024 Chillflix, Inc.
                </div>
            </div>
        </footer>
    );
}
