// Central icon registry — data files reference icons by string key so
// they stay framework-agnostic; components resolve the key here.
import { FaJava, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaFileExcel, FaChartPie, FaDocker } from "react-icons/fa";
import { SiPython, SiC, SiJavascript, SiExpress, SiTailwindcss, SiTensorflow, SiSpringboot, SiMongodb, SiMysql, SiPostgresql, SiJupyter, SiGooglecolab } from "react-icons/si";
import { TbSql } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

export const iconMap = {
  FaJava, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaFileExcel, FaChartPie, FaDocker,
  SiPython, SiC, SiJavascript, SiExpress, SiTailwindcss, SiTensorflow, SiSpringboot, SiMongodb, SiMysql, SiPostgresql, SiJupyter, SiGooglecolab,
  TbSql, VscVscode,
};

export function Icon({ name, className }) {
  const Cmp = iconMap[name];
  if (!Cmp) return null;
  return <Cmp className={className} aria-hidden="true" />;
}
