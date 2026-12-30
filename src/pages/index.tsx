import { JSX } from 'react';

import Head from 'next/head';

import ScrollStory from '@/components/ScrollStory';

export default function Home(): JSX.Element {
  return (
    <>
      <Head>
        <title>Deejay Geroso</title>
      </Head>
      <ScrollStory />
    </>
  );
}
