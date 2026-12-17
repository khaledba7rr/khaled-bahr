import "./header.scss";

function Header() {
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
                <a href="#contact">CONTACT</a>
              </li>
            </ul>
          </nav>

          <a href="mailto:khaledbahr213@gmail.com" className="header__btn">
            Email Us
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
