import React from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Translate from '@docusaurus/Translate';
import styles from './styles.module.css';

export default function AboutSection(): React.ReactElement {
  const {siteConfig} = useDocusaurusContext();
  const {titleHeader, about, aboutDescription} = siteConfig.customFields as {
    titleHeader: string;
    about: string;
    aboutDescription: string;
  };

  return (
    <section className={clsx('hero')}>
      <div className="container">
        <h2>
          <Translate id="aboutUs.title">
            {about}
          </Translate>
        </h2>
        {/* <p className = {styles.paragraphFont}>
          <Translate id="aboutUs.subtitle">
            {aboutDescription}
          </Translate>
        </p> */}
        <p className = {styles.paragraphFont}>
            ICT101 Bridge is a grassroots education initiative committed to bridging Cambodia’s digital divide by empowering teachers and students with future-ready digital skills.<br/>
            <br/>We believe that technology, when paired with strong teaching and inclusive resources, can transform classrooms into spaces of creativity, problem-solving, and innovation. That’s why we focus on integrating ICT and Media & Information Literacy (MIL) into everyday teaching—so every student, whether in urban or rural schools, can thrive in the digital age.<br/>
            <br/>Through ICT101 Bridge, we are not just building a platform—we are building a bridge to opportunity, connecting teachers to resources, students to skills, and schools to a brighter, more inclusive digital future.
        </p>
      </div>
    </section>
  );
}
