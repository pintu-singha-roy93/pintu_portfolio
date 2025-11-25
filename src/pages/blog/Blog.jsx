import React from 'react';
import './Blog.css';
import Header from '../../components/header/Header';
import Footer from '../../components/footer/Footer';
import Inner from '../../components/innerbanner/Inner';
import inban from '../../assets/images/images4.jpg';
import Blogs from '../../components/blogs/Blogs';

const Blog = () => {
  return (
    <div id='blog-inn'>
      <Header />
      <Inner title={'Blog'} src={inban}/>
      <Blogs />
      <Footer />
      </div>
  )
}

export default Blog