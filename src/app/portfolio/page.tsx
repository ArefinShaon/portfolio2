import type { NextPage } from "next";

const Portfolio: NextPage = () => {
  return (
    <div>
      <section className="portfolio section" id="portfolio">
        <div className="container">
          <div className="row">
            <div className="section-title padd-15">
              <h2>Portfolio</h2>
            </div>
          </div>
          <div className="row">
            <div className="portfolio-filter padd-15">
              <button type="button" className="active" data-filter="all">
                Projects
              </button>
            </div>
          </div>
          <div className="row">
            {/* Writely */}
            <div className="portfolio-item padd-15" data-category="web-dev">
              <div className="portfolio-item-inner shadow-dark">
                <div className="portfolio-img">
                  <img src="/imgs/portfolio/writely.png" alt="Writely" />
                </div>
                <div className="portfolio-info">
                  <h4>Writely (Next.js Blog)</h4>
                  <p>
                    Responsive blogging platform using Next.js, MongoDB, Tailwind CSS, and Firebase. Users can create, manage, and delete blogs seamlessly.
                  </p>
                  <p className="mt-2">
                    <a href="https://writely-hazel.vercel.app/" target="_blank" rel="noopener noreferrer" className="portfolio-link">Live Demo</a>{" | "}
                    <a href="https://github.com/ArefinShaon/writely-next-app" target="_blank" rel="noopener noreferrer" className="portfolio-link"> <i className="fa fa-github" /> View GitHub</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Alzheimer’s Detection */}
            <div className="portfolio-item padd-15" data-category="ai-ml">
              <div className="portfolio-item-inner shadow-dark">
                <div className="portfolio-img">
                  <img src="/imgs/portfolio/alzheimer.png" alt="Alzheimer Detection" />
                </div>
                <div className="portfolio-info">
                  <h4>Alzheimer’s Detection</h4>
                  <p>
                    Deep learning model using CNN with CBAM to classify Alzheimer’s stages with high accuracy.
                  </p>
                  <p className="mt-2">
                    <a href="https://github.com/ArefinShaon/alzhimer_detection" target="_blank" rel="noopener noreferrer" className="portfolio-link"><i className="fa fa-github" /> View GitHub</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Systems */}
            <div className="portfolio-item padd-15" data-category="embedded-systems">
              <div className="portfolio-item-inner shadow-dark">
                <div className="portfolio-img">
                  <img src="/imgs/portfolio/embedded.png" alt="Embedded Systems" />
                </div>
                <div className="portfolio-info">
                  <h4>AI & Embedded Systems </h4>
                  <p>
                    IoT devices with sensor interfacing, real-time data collection, and automation solutions.
                  </p>
                  <p className="mt-2">
              
                    <a href="https://github.com/ArefinShaon/Servailane_System" target="_blank" rel="noopener noreferrer" className="portfolio-link"> <i className="fa fa-github" /> View GitHub</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Getaway */}
            <div className="portfolio-item padd-15" data-category="web-dev">
              <div className="portfolio-item-inner shadow-dark">
                <div className="portfolio-img">
                  <img src="/imgs/portfolio/gateway.png" alt="Getaway" />
                </div>
                <div className="portfolio-info">
                  <h4>Getaway (Online Course Platform)</h4>
                  <p>
                    Platform for summer-camp students with personal dashboards to add or delete content.
                  </p>
                  <p className="mt-2">
                    <a href="https://summer-camp-client-ee2a3.web.app/" target="_blank" rel="noopener noreferrer" className="portfolio-link">Live Demo</a>{" | "}
                    <a href="https://github.com/ArefinShaon/getaway-summer-camp-client" target="_blank" rel="noopener noreferrer" className="portfolio-link">Front-End</a>{" | "}
                    <a href="https://github.com/ArefinShaon/getaway-summer-camp-server" target="_blank" rel="noopener noreferrer" className="portfolio-link">Back-End</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Toy Man */}
            <div className="portfolio-item padd-15" data-category="web-dev">
              <div className="portfolio-item-inner shadow-dark">
                <div className="portfolio-img">
                  <img src="/imgs/portfolio/toyman.png" alt="Toy Man" />
                </div>
                <div className="portfolio-info">
                  <h4>Toy Man (Marketplace)</h4>
                  <p>
                    Website for buying and selling toys with secure authentication and seller product posts.
                  </p>
                  <p className="mt-2">
                    <a href="https://toy-client-ddaaf.web.app/" target="_blank" rel="noopener noreferrer" className="portfolio-link">Live Demo</a>{" | "}
                    <a href="https://github.com/ArefinShaon/toy-marketplace-client" target="_blank" rel="noopener noreferrer" className="portfolio-link">Front-End</a>{" | "}
                    <a href="https://github.com/ArefinShaon/toy-marketplace-server" target="_blank" rel="noopener noreferrer" className="portfolio-link">Back-End</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Bd Chefs */}
            <div className="portfolio-item padd-15" data-category="web-dev">
              <div className="portfolio-item-inner shadow-dark">
                <div className="portfolio-img">
                  <img src="/imgs/portfolio/bdchef.png" alt="Bd Chefs" />
                </div>
                <div className="portfolio-info">
                  <h4>Bd Chefs (Blogging Platform)</h4>
                  <p>
                    Online blogging platform showing various chefs’ recipes. Users can explore recipes and follow their favorite chefs.
                  </p>
                  <p className="mt-2">
                    <a href="https://bd-chef-clien-site.web.app/" target="_blank" rel="noopener noreferrer" className="portfolio-link">Live Demo</a>{" | "}
                    <a href="https://github.com/ArefinShaon/chef-client-side" target="_blank" rel="noopener noreferrer" className="portfolio-link">Front-End</a>{" | "}
                    <a href="https://github.com/ArefinShaon/chef-sereve-side" target="_blank" rel="noopener noreferrer" className="portfolio-link">Back-End</a>
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
