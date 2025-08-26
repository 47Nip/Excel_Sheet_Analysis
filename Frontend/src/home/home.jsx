import React from 'react';
import Navbar from '../Components/navbar';
import Banner from '../Components/banner';
import Footer from '../Components/footer';
import { Toaster } from 'react-hot-toast';

function Home() {
  return (
    <>
      <Toaster />
      <Navbar />
      <Banner />
      <Footer />
    </>
  );
}

export default Home;
