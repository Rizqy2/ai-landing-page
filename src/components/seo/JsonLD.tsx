```typescript
// components/SchemaOrganization.tsx
import { JsonLd } from 'json-ld-types';

interface OrganizationProps {
  name: string;
  url: string;
  logo: string;
  sameAs: string[];
}

const Organization: React.FC<OrganizationProps> = ({ name, url, logo, sameAs }) => {
  const schema: JsonLd.Organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url,
    logo,
    sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
};

export default Organization;

// components/SchemaWebSite.tsx
import { JsonLd } from 'json-ld-types';

interface WebSiteProps {
  name: string;
  url: string;
  potentialAction: JsonLd.PotentialAction;
}

const WebSite: React.FC<WebSiteProps> = ({ name, url, potentialAction }) => {
  const schema: JsonLd.WebSite = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url,
    potentialAction,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
};

export default WebSite;

// components/SchemaBreadcrumbList.tsx
import { JsonLd } from 'json-ld-types';

interface BreadcrumbListProps {
  itemListElement: JsonLd.ListItem[];
}

const BreadcrumbList: React.FC<BreadcrumbListProps> = ({ itemListElement }) => {
  const schema: JsonLd.BreadcrumbList = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
};

export default BreadcrumbList;

// pages/_app.tsx
import type { AppProps } from 'next/app';
import Head from 'next/head';
import Organization from '../components/SchemaOrganization';
import WebSite from '../components/SchemaWebSite';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>AI Landing Page</title>
      </Head>
      <Organization
        name="AI Startup"
        url="https://example.com"
        logo="https://example.com/logo.png"
        sameAs={['https://twitter.com/aistartup', 'https://facebook.com/aistartup']}
      />
      <WebSite
        name="AI Landing Page"
        url="https://example.com"
        potentialAction={{
          '@type': 'SearchAction',
          target: 'https://example.com/search?q={search_term_string}',
          queryInput: 'required name=search_term_string',
        }}
      />
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;

// pages/index.tsx
import type { NextPage } from 'next';
import Head from 'next/head';
import BreadcrumbList from '../components/SchemaBreadcrumbList';

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>Home - AI Landing Page</title>
      </Head>
      <BreadcrumbList
        itemListElement={[
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://example.com',
          },
        ]}
      />
      <h1>Welcome to AI Landing Page</h1>
    </>
  );
};

export default Home;
```