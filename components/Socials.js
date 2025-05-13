import Link from "next/link";
import { RiFacebookLine, RiInstagramLine, RiLinkedinLine, RiGithubLine, RiTwitterXLine } from "react-icons/ri";
import { SiBuymeacoffee } from "react-icons/si";

const Socials = () => {
  return <div className="flex items-center gap-x-5 text-lg">
    <Link href={''} className="hover:text-yellow-500 transition-all duration-300"><RiGithubLine/></Link>
    <Link href={''} className="hover:text-yellow-500 transition-all duration-300"><RiLinkedinLine/></Link>
    <Link href={''} className="hover:text-yellow-500 transition-all duration-300"><RiFacebookLine/></Link>
    <Link href={''} className="hover:text-yellow-500 transition-all duration-300"><RiInstagramLine/></Link>
    <Link href={''} className="hover:text-yellow-500 transition-all duration-300"><RiTwitterXLine/></Link>
    <Link href={''} className="hover:text-yellow-500 transition-all duration-300"><SiBuymeacoffee/></Link>
  </div>;
};

export default Socials;
