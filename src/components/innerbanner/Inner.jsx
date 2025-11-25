import React from 'react';
import './Inner.css';
import inban from '../../assets/images/images.jpg';

const Inner = ({title, src}) => {
  return (
    <div>
<div className='inner-banner'>
        <img src={src} alt="" />
        <div className='inner-ban-txt'>
          <h1>{title}</h1>
        </div>
      </div>
    </div>
  )
}

export default Inner   