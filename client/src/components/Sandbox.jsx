import React from "react";
import styles from "../module/sandbox.module.css";
import images from "../assets/images";
import { Link } from "react-router-dom";
import Button from "./Button";
import { Helmet } from 'react-helmet-async';

const platforms = [
  {
    title: "Data Glyphics",
    description: `A no-code website designed for data visualization and cleaning. It empowers users to explore and prepare their data without any programming knowledge. Users can generate and download detailed data reports, ensuring a thorough understanding of their datasets. The platform also provides the ability to create and export code for visualizations, facilitating reproducibility and sharing. Additionally, users can download the cleaned dataset for seamless integration into further analysis or modeling processes.`,
    image: images.glyphics,
    link: "https://data-glyphics.streamlit.app/",
  },
  {
    title: "Instant ML",
    description: `A no-code website that allows users to build powerful machine learning models for both classification and regression tasks. This playground simplifies the model-building process, enabling users to create, train, and evaluate models without coding. It offers the option to download the model code and pickle file, ensuring ease of deployment and customization. Users can also generate and download comprehensive model reports, providing insights into model performance and characteristics. Instant ML is ideal for quickly turning data into actionable predictive models.`,
    image: images.instantML,
    link: "https://instant-ml.streamlit.app/",
  },
  {
    title: "Next Gen Neuron (NGN)",
    description: `A no-code website that facilitates the creation of neural networks and deep learning models. Designed for users with varying levels of expertise, NGN allows for the construction, training, and evaluation of sophisticated neural networks without any coding requirements. Users can download the generated model code and trained model, enabling further experimentation and deployment. The platform also provides downloadable model reports, including visualizations of the neural network's architecture and training process, enhancing understanding and transparency. NGN brings advanced deep learning capabilities to a broader audience.`,
    image: images.ngn,
    link: "",
  },
  {
    title: "ResearchMate",
    description: `An AI-powered platform designed to assist in creating high-quality research papers. With tools for topic generation, literature review, advanced writing assistance, and structured templates, ResearchMate simplifies every step of the research process. Enhance your academic writing with AI-driven grammar checks, plagiarism detection, and citation management. Empower your research journey with ResearchMate, where innovation meets academic excellence.`,
    image: images.researchMate,
    link: "",
  },
];

const Sandbox = () => {
  return (
    <div className={styles.container}>
      <Helmet>
        <title>SandBox</title>
        <meta name="description" content="Explore Sandbox of Neuralize with no-code tools and websites to support your AI/ML projects and research."></meta>
        <meta name="keywords" content="sandbox, sandbox neuralize, neuralize sandbox, neuralize resources, resources neuralize, data glyphics, instant ml, ngn, next gen neuron, research mate, research mate neuralize"></meta>
        <meta property="og:title" content="SandBox"></meta>
        <meta property="og:description" content="Neuralize club is dedicated to empowering students with Python and AI/ML skills. We offer learning resources and innovative tools to master cutting-edge technologies."/>
        <meta property="og:url" content="https://neuralize.in/resources/sandbox"></meta>
        <script type="application/ld+json">
        {`
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://neuralize.in/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "sandbox",
              "item": "https://neuralize.in/resources/sandbox"
            }
          ]
        }
        `}
      </script>
        <link rel="canonical" href="/resources/sandbox"></link>
      </Helmet>
      <div className="teamTitle">
        <span className="visibility">SandBox</span>
      </div>
      <div className={styles.descriptionContainer}>
        <img
          src={images.ngl}
          alt="Sandbox Description"
          loading="lazy"
          className={styles.descriptionImage}
        />
        <p className={styles.descriptionText}>
          Sandbox is a collection of innovative products made by Neuralize. It
          provides powerful, no-code playgrounds for data enthusiasts and
          machine learning practitioners. Users can visualize, clean, and
          analyze data, build machine learning models, design deep learning
          neural networks, and create high-quality research papers. Each
          playground streamlines different stages of the data science and
          research workflow. Sandbox streamlines the entire data journey, from
          preparation and analysis to model deployment and academic writing,
          making advanced capabilities accessible to everyone.
        </p>
      </div>
      <div className={styles.wrapper}>
        {platforms.map((platform, index) => (
          <div
            key={index}
            className={`${styles.platform} ${
              index % 2 === 0 ? styles.even : styles.odd
            }`}
          >
            <div className={styles.imageContainer}>
              <img
                src={platform.image}
                alt={platform.title}
                loading="lazy"
                className={styles.image}
              />
            </div>
            <div className={styles.textContainer}>
              <h2>{platform.title}</h2>
              <p>{platform.description}</p>
              {index >= 2 ? (
                <Button> Coming Soon...</Button>
              ) : (
                <div>
                  <Link
                    to={platform.link}
                    style={{ display: "flex", width: "100px" }}
                    target="_blank"
                  >
                    <Button>Explore</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sandbox;
