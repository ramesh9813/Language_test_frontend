import React from 'react';
import { useAppContext } from '../context/AppContext';
import '../style/right.css';

const SCORE_MIN = 0;
const SCORE_MAX = 9;
const LEGACY_SCORE_MAX = 100;

const usesLegacyScale = (values = []) => {
  return values.some((value) => {
    const numeric = Number(value);
    return Number.isFinite(numeric) && numeric > SCORE_MAX + 1;
  });
};

const normalizeScore = (value, legacyScale = false) => {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return null;
  }

  const scaled = legacyScale ? (numeric / LEGACY_SCORE_MAX) * SCORE_MAX : numeric;
  const bounded = Math.min(SCORE_MAX, Math.max(SCORE_MIN, scaled));
  return Number(bounded.toFixed(2));
};

const formatScore = (value) => {
  if (value === null || value === undefined) {
    return '0';
  }

  return Number(value.toFixed(2)).toString();
};

const Right = () => {
  const { evaluationData, loading } = useAppContext();

  console.log('Right component data:', evaluationData);

  // Extract evaluation from the nested structure
  const evaluation = evaluationData.evaluation || {};
  const useLegacyScale = usesLegacyScale(Object.values(evaluation));
  
  // Get all numeric scores except overallScore
  const scoreEntries = Object.entries(evaluation)
    .filter(([key]) => key !== 'overallScore' && key !== 'Overall')
    .map(([key, value]) => [key, normalizeScore(value, useLegacyScale)])
    .filter(([, value]) => value !== null);

  const overallScore = normalizeScore(evaluation.overallScore ?? evaluation.Overall, useLegacyScale);

  const totalScore = scoreEntries.reduce((sum, [, value]) => sum + value, 0);
  const averageScore = scoreEntries.length > 0 ? totalScore / scoreEntries.length : null;
  const displayOverallScore = overallScore ?? averageScore;

  const hasScores = evaluation && Object.keys(evaluation).length > 0 && 
                   ((overallScore ?? 0) > 0 || scoreEntries.length > 0);

  if (loading) {
    return (
      <div className="right-loading">
        <h3 className="right-loading-title">Evaluating...</h3>
        <div className="right-loading-text">Please wait while we process your submission.</div>
        <div className="custom-spinner" role="status">
          <span className="sr-only">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      {!hasScores ? (
        <p className="right-empty">No evaluation results yet. Submit some text to get started!</p>
      ) : (
        <div>
          {/* Overall Score */}
          <div className="right-overall-score-card">
            <h4>
              Overall Score: {displayOverallScore !== null ? `${formatScore(displayOverallScore)}/9` : 'N/A'}
            </h4>
          </div>

          {/* Detailed Scores */}
          <div className="right-score-section">
            <h6>Detailed Scores:</h6>
            {scoreEntries.map(([criterion, score]) => (
              <div key={criterion} className="right-score-row">
                <span>{criterion}:</span>
                <span className="right-score-badge">{formatScore(score)}/9</span>
              </div>
            ))}
          </div>

          {/* Additional Information */}
          {evaluationData.message && (
            <div className="right-info-alert">
              <strong>Status:</strong> {evaluationData.message}
            </div>
          )}

          {evaluationData.model && (
            <div className="right-meta right-meta-spacing">
              <strong>Model:</strong> {evaluationData.model}
            </div>
          )}

          {evaluationData.timestamp && (
            <div className="right-meta right-meta-tight">
              <strong>Evaluated at:</strong> {new Date(evaluationData.timestamp).toLocaleString()}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Right;
