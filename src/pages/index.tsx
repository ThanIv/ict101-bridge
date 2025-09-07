import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
// import HomepageFeatures from '@site/src/components/Course';
import AboutSection from '../components/AboutUs';
import Heading from '@theme/Heading';
import Translate from '@docusaurus/Translate';
import { CardRow } from '../components/CardRow';
import HomepageFeatures from '../components/HomepageFeatures';

import styles from './index.module.css';
import { ResourceList } from '../utils/outline/resources';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        
        <p className="hero__subtitle">
          {siteConfig.tagline}
        </p>
        <div className={styles.buttons}>
          {/* <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            ចូលប្រើធនធាន
          </Link> */}

          <Link
            className="button button--secondary button--lg"
            to="/comming-soon">
            <Translate>Learn more</Translate>
          </Link>

        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const heading = "Our Resources"
  return (
    <Layout
        title={`Hello from ${siteConfig.title}`}
        description="Description will go into a meta tag in <head />">
        <HomepageHeader />
      <main>
        <HomepageFeatures/>
        <CardRow 
          cardContents={ResourceList}
          heading={heading}
        />
        <AboutSection />
      </main>
    </Layout>
  );
}
