
import { FaFacebookF, FaWhatsapp, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-10">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

                {/* Social Media */}
                <div>
                    <h3 className="text-lg font-semibold mb-3"></h3>
                    <div className="flex space-x-4 text-gray-300">
                        <a href="https://wa.me/6287774273627" target="_blank" className="hover:text-white"><FaWhatsapp /></a>
                        <a href="https://www.linkedin.com/in/christian-maximillian-20ba05207/" target="_blank" className="hover:text-white"><FaLinkedinIn /></a>
                    </div>
                </div>

            </div>

            <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} Christian. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
