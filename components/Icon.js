// Icons that can be picked in the admin panel. The database stores the name, so
// don't rename or remove one that is in use. To offer more icons, add them here.
import {
  FaAndroid, FaAngular, FaAws, FaBootstrap, FaBrain, FaBullhorn, FaCamera,
  FaCloud, FaCode, FaCss3Alt, FaDatabase, FaDocker, FaFigma, FaGitAlt,
  FaGithub, FaHtml5, FaJava, FaLaptopCode, FaLaravel, FaLinux, FaMobileAlt,
  FaNode, FaPalette, FaPhp, FaProjectDiagram, FaPython, FaReact, FaRobot,
  FaSearch, FaServer, FaShoppingCart, FaVideo, FaVuejs, FaWordpress,
} from "react-icons/fa";
import { MdOutlineDesignServices, MdOutlineManageAccounts } from "react-icons/md";
import { RiTeamFill } from "react-icons/ri";
import {
  SiAdobephotoshop, SiArduino, SiCanva, SiCsharp, SiDjango, SiExpress,
  SiFastapi, SiFirebase, SiFlask, SiFlutter, SiGo, SiGraphql, SiJavascript,
  SiKotlin, SiKubernetes, SiMongodb, SiMysql, SiNestjs, SiNextdotjs,
  SiPostgresql, SiPostman, SiPrisma, SiPytorch, SiRedis, SiRedux, SiSpringboot,
  SiSupabase, SiTailwindcss, SiTensorflow, SiTypescript, SiVercel, SiWebflow,
} from "react-icons/si";
import { TbBrandCpp } from "react-icons/tb";

export const icons = {
  // Languages and frameworks
  FaHtml5, FaCss3Alt, SiJavascript, SiTypescript, FaReact, SiNextdotjs, FaVuejs,
  FaAngular, SiRedux, SiTailwindcss, FaBootstrap, FaNode, SiExpress, SiNestjs,
  FaPython, SiDjango, SiFlask, SiFastapi, FaJava, SiSpringboot, TbBrandCpp,
  SiCsharp, SiGo, FaPhp, FaLaravel, SiKotlin, SiFlutter, FaAndroid, SiArduino,
  SiTensorflow, SiPytorch,
  // Data, cloud and tools
  SiMongodb, SiMysql, SiPostgresql, SiRedis, SiFirebase, SiSupabase, SiPrisma,
  SiGraphql, FaAws, SiVercel, FaDocker, SiKubernetes, FaLinux, FaGitAlt,
  FaGithub, SiPostman, FaWordpress, SiWebflow, FaFigma, SiCanva,
  SiAdobephotoshop,
  // General
  FaLaptopCode, FaCode, FaServer, FaDatabase, FaCloud, FaMobileAlt, FaBrain,
  FaRobot, MdOutlineDesignServices, FaPalette, FaCamera, FaVideo, FaBullhorn,
  FaSearch, FaShoppingCart, MdOutlineManageAccounts, FaProjectDiagram, RiTeamFill,
};

const Icon = ({ name }) => {
  const Component = icons[name];
  return Component ? <Component /> : null;
};

export default Icon;
