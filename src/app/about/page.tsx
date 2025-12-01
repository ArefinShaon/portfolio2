import type { NextPage } from "next";

const About: NextPage = () => {
  return (
    <main>
      <section className="about section" id="about">
        <div className="container">
          <div className="row">
            <div className="section-title padd-15">
              <h2>About Me</h2>
            </div>
          </div>
          <div className="row">
            <div className="about-content padd-15">
              <div className="row">
                <div className="about-text padd-15">
                  <h2>
                    I am Arefin Joarder, an AI-Powered Full Stack Developer.
                  </h2>
                  <p>
                    Hi! My name is Arefin Joarder. I am an AI-Powered Full Stack
                    Developer and a recent graduate in Electronics and
                    Communication Engineering. I am very passionate and
                    dedicated to my work, with practical experience across the
                    MERN stack, Machine Learning, and embedded systems. I have
                    acquired the skills and knowledge necessary to make your
                    project a success, including proficiency in YOLOv8, React,
                    Next.js, and Node.js. I enjoy every step of the development
                    process, from problem-solving and system design to team
                    collaboration.
                  </p>
                </div>
              </div>
              <div className="row">
                <div className="personal-info padd-15">
                  <div className="row">
                    <div className="info-item padd-15">
                      <p>
                        Website : <span>https://arefindev.vercel.app/</span>
                      </p>
                    </div>
                    <div className="info-item padd-15">
                      <p>
                        Email : <span>arefinshaon99@gmail.com</span>
                      </p>
                    </div>
                    <div className="info-item padd-15">
                      <p>
                        Degree : <span>BSc Engineering in ECE</span>
                      </p>
                    </div>
                    <div className="info-item padd-15">
                      <p>
                        Phone : <span>+8801324219004</span>
                      </p>
                    </div>
                    <div className="info-item padd-15">
                      <p>
                        City : <span>Dhaka</span>
                      </p>
                    </div>
                    <div className="info-item padd-15">
                      <p>
                        Freelance : <span>Available</span>
                      </p>
                    </div>
                  </div>
                  <div className="row">
                    <div className="buttons padd-15">
                      <a
                        href="/docs/arefin_resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        download
                      >
                        Download CV
                      </a>

                      <a
                        href="#contact"
                        data-section-index={0}
                        className="btn hire-me"
                      >
                        Hire Me
                      </a>
                    </div>
                  </div>
                </div>
                {/* <div className="skills padd-15">
                  <div className="row">
                    <div className="skill-item padd-15">
                      <h5>Html5</h5>
                      <div className="progress">
                        <div className="progress-in" style={{ width: "80%" }} />
                        <div className="skill-percent">80%</div>
                      </div>
                    </div>
                    <div className="skill-item padd-15">
                      <h5>Css3</h5>
                      <div className="progress">
                        <div className="progress-in" style={{ width: "75%" }} />
                        <div className="skill-percent">75%</div>
                      </div>
                    </div>
                    <div className="skill-item padd-15">
                      <h5>Javascript</h5>
                      <div className="progress">
                        <div className="progress-in" style={{ width: "80%" }} />
                        <div className="skill-percent">80%</div>
                      </div>
                    </div>
                    <div className="skill-item padd-15">
                      <h5>React</h5>
                      <div className="progress">
                        <div className="progress-in" style={{ width: "70%" }} />
                        <div className="skill-percent">70%</div>
                      </div>
                    </div>
                  </div>
                </div> */}
                <div className="skills padd-15">
                  <div className="row">
                    <div className="skill-item padd-15">
                      <h5>Html5</h5>
                      <div className="progress">
                        <div className="progress-in" style={{ width: "80%" }} />
                        <div className="skill-percent">80%</div>
                      </div>
                    </div>

                    <div className="skill-item padd-15">
                      <h5>Css3</h5>
                      <div className="progress">
                        <div className="progress-in" style={{ width: "75%" }} />
                        <div className="skill-percent">75%</div>
                      </div>
                    </div>

                    <div className="skill-item padd-15">
                      <h5>Javascript</h5>
                      <div className="progress">
                        <div className="progress-in" style={{ width: "80%" }} />
                        <div className="skill-percent">80%</div>
                      </div>
                    </div>

                    <div className="skill-item padd-15">
                      <h5>React & Next.Js</h5>
                      <div className="progress">
                        <div className="progress-in" style={{ width: "70%" }} />
                        <div className="skill-percent">70%</div>
                      </div>
                    </div>

                    <div className="skill-item padd-15">
                      <h5>MySQL</h5>
                      <div className="progress">
                        <div className="progress-in" style={{ width: "65%" }} />
                        <div className="skill-percent">65%</div>
                      </div>
                    </div>

                    <div className="skill-item padd-15">
                      <h5>Python</h5>
                      <div className="progress">
                        <div className="progress-in" style={{ width: "70%" }} />
                        <div className="skill-percent">70%</div>
                      </div>
                    </div>

                    <div className="skill-item padd-15">
                      <h5>Machine Learning</h5>
                      <div className="progress">
                        <div className="progress-in" style={{ width: "70%" }} />
                        <div className="skill-percent">70%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="education padd-15">
                  <h3 className="title">Education</h3>
                  <div className="row">
                    <div className="timeline-box padd-15">
                      <div className="timeline shadow-dark">
                        {/* Timeline Item */}
                        <div className="timeline-item">
                          <div className="circle-dot" />
                          <h6 className="timeline-date">
                            <i className="fa fa-calendar" /> 2020 to 2025
                          </h6>
                          <h4 className="timeline-title">
                            B.Sc in Electronics and Communication Engineering
                            (ECE)
                          </h4>
                          <p className="timeline-text">
                            🎓 Hajee Mohammad Danesh Science & Technology
                            University CGPA: 3.496 / 4.00. Focus on Embedded
                            Systems, Telecom, and DSP.
                          </p>
                        </div>
                        {/* Timeline Item end */}
                        {/* Timeline Item */}
                        <div className="timeline-item">
                          <div className="circle-dot" />
                          <h6 className="timeline-date">
                            <i className="fa fa-calendar" /> 2018
                          </h6>
                          <h4 className="timeline-title">
                            Higher Secondary Certificate (HSC)
                          </h4>
                          <p className="timeline-text">
                            🏫 Mia Jinnah Alam Degree College Science Group.
                            GPA: 4.33 / 5.00.
                          </p>
                        </div>
                        {/* Timeline Item end */}
                        {/* Timeline Item */}
                        <div className="timeline-item">
                          <div className="circle-dot" />
                          <h6 className="timeline-date">
                            <i className="fa fa-calendar" /> 2016
                          </h6>
                          <h4 className="timeline-title">
                            Secondary School Certificate (SSC)
                          </h4>
                          <p className="timeline-text">
                            🏫 Garagonj High School Science Group. GPA: 5.00 /
                            5.00.
                          </p>
                        </div>
                        {/* Timeline Item end */}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="experience padd-15">
                  <h3 className="title">Experience</h3>
                  <div className="row">
                    <div className="timeline-box padd-15">
                      <div className="timeline shadow-dark">
                        {/* Timeline Item */}
                        <div className="timeline-item">
                          <div className="circle-dot" />
                          <h6 className="timeline-date">
                            <i className="fa fa-calendar" /> Aug - Sept 2025
                          </h6>
                          <h4 className="timeline-title">
                            Internship (Telecommunications)
                          </h4>
                          <p className="timeline-text">
                            💼 Bangladesh Telecommunications Company Limited
                            (BTCL) Worked with switching systems, MDF/DDF, BTS,
                            cabling, and GSM network operations. Observed power
                            plant and ADSL systems.
                          </p>
                        </div>
                        {/* Timeline Item end */}
                        {/* Timeline Item */}
                        <div className="timeline-item">
                          <div className="circle-dot" />
                          <h6 className="timeline-date">
                            <i className="fa fa-calendar" /> 2022 - 2024
                          </h6>
                          <h4 className="timeline-title">
                            Database & Web Development
                          </h4>
                          <p className="timeline-text">
                            📜 BCC (ICT Division) & Programming Hero Certified
                            in MySQL/Oracle/SQL Server and Full Stack Web
                            Development (MERN).
                          </p>
                        </div>
                        {/* Timeline Item end */}
                        {/* Timeline Item */}

                        {/* Timeline Item end */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
