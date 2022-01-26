import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import SectionMenu from '../../../components/layouts/menus/sectionMenu';
import ImageMenu from '../../../components/layouts/menus/imageMenu';
import Head from 'next/head';

function FileSection() {
  return (
    <>
      <Head>
        <title>Admin. Imágenes</title>
        <meta name="description" content="Admin" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <ImageMenu />
    </>
  );
}

FileSection.key=2;
FileSection.layout = MainMenu;

export default FileSection;
