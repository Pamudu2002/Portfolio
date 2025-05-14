import Link from "next/link";
import {
  RiFacebookLine,
  RiInstagramLine,
  RiLinkedinLine,
  RiTwitterXLine,
} from "react-icons/ri";
import { SiBuymeacoffee } from "react-icons/si";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { FaSquareFacebook } from "react-icons/fa6";

const Socials = () => {
  return (
    <div className="flex items-center gap-x-5 text-lg">
      <Link
        href={"https://github.com/Pamudu2002"}
        className="hover:text-yellow-500 transition-all duration-300"
      >
        <FaGithub />
      </Link>
      <Link
        href={"https://www.linkedin.com/in/pamudu-chandeepa?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"}
        className="hover:text-yellow-500 transition-all duration-300"
      >
        <FaLinkedin />
      </Link>
      <Link
        href={"https://www.facebook.com/share/1JJcP3BUPw/"}
        className="hover:text-yellow-500 transition-all duration-300"
      >
        <FaSquareFacebook />
      </Link>
      <Link
        href={"https://www.instagram.com/pamudu_chandeepa?igsh=OTcyaWo2Mmd2N2w4"}
        className="hover:text-yellow-500 transition-all duration-300"
      >
        <RiInstagramLine />
      </Link>
      <Link
        href={"https://x.com/PamuduChandeepa?t=94t7skmJCK_P3lGniU5abg&s=09"}
        className="hover:text-yellow-500 transition-all duration-300"
      >
        <RiTwitterXLine />
      </Link>
      <Link
        href={"https://buymeacoffee.com/pamudu_chandeepa"}
        className="hover:text-yellow-500 transition-all duration-300"
      >
        <SiBuymeacoffee />
      </Link>
    </div>
  );
};

export default Socials;
