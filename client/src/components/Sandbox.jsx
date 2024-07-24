import React from "react";
import styles from "../module/sandbox.module.css";
import images from "../assets/images";
import { Link } from "react-router-dom";
import Button from "./Button";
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
    image: images.ngl,
    link: "",
  },
];

const Sandbox = () => {
  return (
    <div className={styles.container}>
      <div className="teamTitle">
        <span className="visibility">SandBox</span>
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
                className={styles.image}
              />
            </div>
            <div className={styles.textContainer}>
              <h2>{platform.title}</h2>
              <p>{platform.description}</p>
              {index === 2 ? (
                <Button> Coming Soon...</Button>
              ) : (
                <Link to={platform.link} target="_blank">
                  <Button>Explore</Button>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sandbox;
