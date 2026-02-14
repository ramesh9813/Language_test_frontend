// src/pages/HomeContent.jsx
import React from 'react';
import Middle from '../../component/Middle';
import MiddleDescription from '../../component/MiddleDescription';
import Right from '../../component/Right';
import '../../style/home-content.css';

const HomeContent = () => {
  return (
    <>
      {/* This component renders the content that was originally in the middle/right columns of Apps */}
      <div className="home-content-layout">
        {/* Middle Column - Text Input */}
        <div className="home-content-main">
          <div className="home-content-main-inner">
            <h5 className="home-content-title">Submit Text for Evaluation</h5>
            <Middle />
            <div className="home-content-description">
              <MiddleDescription />
            </div>
          </div>
        </div>

        {/* Right Column - Evaluation Results */}
        <div className="home-content-results">
          <h5 className="home-content-results-title">Evaluation Results</h5>
          <Right />
        </div>
      </div>
    </>
  );
};

export default HomeContent;
