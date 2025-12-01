
export default async function Home() {

  return (
    <main>
      <section className="home section" id="home">
        <div className="container">
          <div className="intro">
            <img
              src="/imgs/arefin.jpg"
              alt="Arefin Profile"
              className="shadow-dark"
            />
            <h1>AREFIN JOARDER</h1>
            <p>AI-Powered Full Stack Developer</p>
            <div className="social-links">
              <a href="https://x.com/ArefinShao4311" target="_blank">
                <i className="fa fa-twitter" />
              </a>
              <a href="https://www.facebook.com/Arefin.shawon.0" target="_blank">
                <i className="fa fa-facebook" />
              </a>
              <a href="https://github.com/ArefinShaon" target="_blank">
                <i className="fa fa-github" />
              </a>
              <a href="https://www.instagram.com/shaon_arefin/" target="_blank">
                <i className="fa fa-instagram" />
              </a>
              <a href="https://www.linkedin.com/in/arefin-shaon/" target="_blank">
                <i className="fa fa-linkedin" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
