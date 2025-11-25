import React from 'react';
import './CmnTitle.css';

const CmnTitle = ({title, subTitle, number}) => {
  return (
    <div>
        <div class="section-tittle">
                <span class="subTittleTxt">{title}
                    <hr /><span>{number}</span>
                </span>
                <h2 class="htwo">{subTitle}</h2>
            </div>
    </div>
  )
}

export default CmnTitle