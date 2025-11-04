import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <div className="bg-black text-[#757575] px-5 py-10">
      <div className="max-w-[1000px] mx-auto text-sm">

        {/* Social Icons */}
        <div className="flex gap-5 mb-8">
          <a href="#" className="text-white text-xl hover:text-[#b3b3b3] hover:scale-110 transition duration-300">
            <FontAwesomeIcon icon={faFacebookF} />
          </a>
          <a href="#" className="text-white text-xl hover:text-[#b3b3b3] hover:scale-110 transition duration-300">
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a href="#" className="text-white text-xl hover:text-[#b3b3b3] hover:scale-110 transition duration-300">
            <FontAwesomeIcon icon={faTwitter} />
          </a>
          <a href="#" className="text-white text-xl hover:text-[#b3b3b3] hover:scale-110 transition duration-300">
            <FontAwesomeIcon icon={faYoutube} />
          </a>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 mb-8">
          <ul>
            <li><a href="#" className="block mb-3 hover:text-white transition">FAQ</a></li>
            <li><a href="#" className="block mb-3 hover:text-white transition">Investor Relations</a></li>
            <li><a href="#" className="block mb-3 hover:text-white transition">Privacy</a></li>
            <li><a href="#" className="block mb-3 hover:text-white transition">Speed Test</a></li>
          </ul>
          <ul>
            <li><a href="#" className="block mb-3 hover:text-white transition">Help Centre</a></li>
            <li><a href="#" className="block mb-3 hover:text-white transition">Jobs</a></li>
            <li><a href="#" className="block mb-3 hover:text-white transition">Cookie Preferences</a></li>
            <li><a href="#" className="block mb-3 hover:text-white transition">Legal Notices</a></li>
          </ul>
          <ul>
            <li><a href="#" className="block mb-3 hover:text-white transition">Account</a></li>
            <li><a href="#" className="block mb-3 hover:text-white transition">Ways to Watch</a></li>
            <li><a href="#" className="block mb-3 hover:text-white transition">Corporate Information</a></li>
            <li><a href="#" className="block mb-3 hover:text-white transition">Only on Netflix</a></li>
          </ul>
          <ul>
            <li><a href="#" className="block mb-3 hover:text-white transition">Media Centre</a></li>
            <li><a href="#" className="block mb-3 hover:text-white transition">Terms of Use</a></li>
            <li><a href="#" className="block mb-3 hover:text-white transition">Contact Us</a></li>
          </ul>
        </div>

        {/* Language Button */}
        <div className="mb-5">
          <button className="border border-[#757575] text-[#757575] px-4 py-2 rounded-sm flex items-center gap-2 hover:text-white hover:border-white transition">
            🌐 English ▾
          </button>
        </div>

        {/* Footer Note */}
        <p className="text-xs">Netflix India</p>
      </div>
    </div>
  );
};

export default Footer;
