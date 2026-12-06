import { resumeData } from '../data/resumeData';

const Footer = () => {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {resumeData.personalInfo.name}</span>
      <span>Full Stack Developer · Java &amp; MERN · {resumeData.personalInfo.city}</span>
    </footer>
  );
};

export default Footer;
