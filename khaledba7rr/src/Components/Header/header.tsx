import "./header.scss";
import { FaDownload } from "react-icons/fa6";

function Header() {
  const resumeUrl = `${import.meta.env.BASE_URL}Khaled_Bahr_Full-Stack_Developer_CV.pdf`;

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#" className="header__logo">
          <span className="header__logo--first">Khaled Bahr</span>
        </a>

        <div className="header__right">
          <nav className="header__nav">
            <ul>
              <li>
                <a href="#about">ABOUT ME</a>
              </li>
              <li>
                <a href="#works">WORKS</a>
              </li>
              <li>
                <a href="#footer">CONTACT</a>
              </li>
            </ul>
          </nav>

          <a
            href={resumeUrl}
            download="Khaled_Bahr_Full-Stack_Developer_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="header__btn resume-btn"
          >
            Resume
            <FaDownload />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
