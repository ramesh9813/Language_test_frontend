import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import '../style/middle-description.css';

const MiddleDescription = () => {
  const { evaluationData } = useAppContext();
  const [copiedImproved, setCopiedImproved] = useState(false);
  const [copiedRewritten, setCopiedRewritten] = useState(false);

  console.log('MiddleDescription component data:', evaluationData);

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'improved') {
        setCopiedImproved(true);
        setTimeout(() => setCopiedImproved(false), 2000);
      } else if (type === 'rewritten') {
        setCopiedRewritten(true);
        setTimeout(() => setCopiedRewritten(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const evaluation = evaluationData?.evaluation || evaluationData || {};
  const hasData = evaluation && Object.keys(evaluation).length > 0;

  const hasContent = hasData && (
    evaluation.feedback ||
    (evaluation.strengths && evaluation.strengths.length > 0) ||
    (evaluation.improvements && evaluation.improvements.length > 0) ||
    evaluation.improvedVersion ||
    evaluation.rewrittenVersion
  );

  return (
    <div className="middle-description">
      {hasContent ? (
        <>
          {evaluation.feedback && (
            <div className="middle-description-block">
              <h6>Feedback:</h6>
              <p className="middle-description-feedback">{evaluation.feedback}</p>
            </div>
          )}

          {(evaluation.strengths?.length > 0 || evaluation.improvements?.length > 0) && (
            <div className="middle-description-block">
              <div className="middle-description-grid">
                {evaluation.strengths?.length > 0 && (
                  <div className="middle-description-column">
                    <h6 className="middle-description-title middle-description-title-success">Strengths</h6>
                    <ul className="middle-description-list">
                      {evaluation.strengths.map((strength, index) => (
                        <li key={index} className="middle-description-item middle-description-item-success">
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {evaluation.improvements?.length > 0 && (
                  <div className="middle-description-column">
                    <h6 className="middle-description-title middle-description-title-warning">Areas of Improvement</h6>
                    <ul className="middle-description-list">
                      {evaluation.improvements.map((improvement, index) => (
                        <li key={index} className="middle-description-item middle-description-item-warning">
                          {improvement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {evaluation.improvedVersion && (
            <div className="middle-description-block">
              <div className="middle-description-copy-row">
                <h6>Improved Version:</h6>
                <button
                  className="middle-description-copy-btn"
                  onClick={() => copyToClipboard(evaluation.improvedVersion, 'improved')}
                  title="Copy improved version"
                >
                  {copiedImproved ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="middle-description-output">{evaluation.improvedVersion}</div>
            </div>
          )}

          {evaluation.rewrittenVersion && (
            <div className="middle-description-block">
              <div className="middle-description-copy-row">
                <h6>Rewritten Version:</h6>
                <button
                  className="middle-description-copy-btn"
                  onClick={() => copyToClipboard(evaluation.rewrittenVersion, 'rewritten')}
                  title="Copy rewritten version"
                >
                  {copiedRewritten ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="middle-description-output">{evaluation.rewrittenVersion}</div>
            </div>
          )}
        </>
      ) : (
        <div className="middle-description-empty">
          No detailed evaluation results available yet. Submit text for a full analysis!
        </div>
      )}
    </div>
  );
};

export default MiddleDescription;
