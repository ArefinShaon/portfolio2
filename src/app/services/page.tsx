import type { NextPage } from "next";

const Service: NextPage = () => {
  return (
    <>
        <section className="service section" id="services">
  <div className="container">
    <div className="row">
      <div className="section-title padd-15">
        <h2> Services</h2>
      </div>
    </div>
    <div className="row">
      {/* Service Item 1: Logo Design */}
      <div className="service-item padd-15">
        <div className="service-item-inner">
          <div className="icon"><i className="fa fa-paint-brush" /></div>
          <h4>Professional Logo Design</h4>
          <p>Elevate your brand with a unique and memorable logo. Our expert designers will create a distinctive
            logo
            that reflects your business identity and leaves a lasting impression on your audience.</p>
        </div>
      </div>
      {/* Service Item 1 End */}
      {/* Service Item 2: Web Design */}
      <div className="service-item padd-15">
        <div className="service-item-inner">
          <div className="icon"><i className="fa fa-laptop" /></div>
          <h4>Custom Web Design</h4>
          <p>Create a stunning online presence with our custom web design services. We will tailor a website that
            not only
            looks impressive but also delivers a seamless user experience, helping you achieve your online goals.
          </p>
        </div>
      </div>
      {/* Service Item 2 End */}
      {/* Service Item 3: WordPress */}
      <div className="service-item padd-15">
  <div className="service-item-inner">
    <div className="icon"><i className="fa fa-microchip" /></div>
    <h4>Embedded Systems</h4>
    <p>Design and develop intelligent embedded systems for real-time applications. Our solutions integrate hardware and software seamlessly to deliver high performance, reliability, and efficiency for IoT, automation, and smart devices.</p>
  </div>
</div>

      {/* Service Item 3 End */}
      {/* Service Item 4: Web Development */}
      <div className="service-item padd-15">
        <div className="service-item-inner">
          <div className="icon"><i className="fa fa-code" /></div>
          <h4>Web Development</h4>
          <p>Turn your digital ideas into reality with our web development solutions. We specialize in crafting
            robust
            and dynamic websites that are tailored to meet your specific business needs and objectives.</p>
        </div>
      </div>
      {/* Service Item 4 End */}
      {/* Service Item 5: Video Editing */}
      <div className="service-item padd-15">
  <div className="service-item-inner">
    <div className="icon"><i className="fa fa-cogs" /></div>
    <h4>AI & Machine Learning</h4>
    <p>Implement AI and ML solutions for image classification, predictive analytics, and automation. Expertise includes TensorFlow, CNNs, attention mechanisms, and real-world application integration with web and embedded platforms.</p>
  </div>
</div>
      {/* Service Item 5 End */}
      {/* Service Item 6: SEO Optimization */}
      
      {/* Service Item 6 End */}
    </div>
  </div>
</section>


    </>
  );
};

export default Service;
