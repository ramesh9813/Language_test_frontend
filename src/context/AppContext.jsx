// AppContext.jsx
import React, { createContext, useState, useContext, useEffect } from "react";

// Default data - initial empty state with separate criteria
const writingEvaluationCriteria = {
  GrammaticalScore: 0,
  ContextAwarenessScore: 0,
  CoherenceScore: 0,
  CohesionScore: 0,
  ClarityScore: 0,
  ConcisenessScore: 0,
  StyleScore: 0,
  ToneScore: 0,
  SpellingScore: 0,
  PunctuationScore: 0,
  VocabularyScore: 0,
  WordChoiceScore: 0,
  ReadabilityScore: 0,
  FlowScore: 0,
  FormattingScore: 0,
  StructureScore: 0,
  ConsistencyScore: 0,
  AccuracyScore: 0,
  OverallScore: 0,
  feedback: "",
  strengths: [],
  improvements: [],
  improvedVersion: "",
  rewrittenVersion: "",
};

// Create the context
export const AppContext = createContext();

// Create the provider component
export const AppProvider = ({ children }) => {
  const [submittedText, setSubmittedText] = useState("");
  const [evaluationData, setEvaluationData] = useState(
    writingEvaluationCriteria,
  );
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const normalizeUser = (rawUser = {}) => ({
    ...rawUser,
    picture:
      rawUser.picture ||
      rawUser.profile_picture ||
      rawUser.profilePicture ||
      rawUser.google_picture ||
      rawUser.googlePicture ||
      "",
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      const normalizedUser = normalizeUser(parsedUser);
      setUser(normalizedUser);
      setIsLoggedIn(true);

      // Migrate older sessions that don't have picture into localStorage.
      if (!parsedUser.picture && normalizedUser.picture) {
        localStorage.setItem("user", JSON.stringify(normalizedUser));
      }

      // If still missing picture, rehydrate from backend user profile.
      if (
        !normalizedUser.picture &&
        normalizedUser.user_id &&
        import.meta.env.VITE_BASE_URL
      ) {
        fetch(
          `${import.meta.env.VITE_BASE_URL}/api/users/${normalizedUser.user_id}`,
        )
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            const backendUser = data?.user;
            if (!backendUser) {
              return;
            }

            const mergedUser = normalizeUser({
              ...normalizedUser,
              ...backendUser,
            });

            if (mergedUser.picture) {
              setUser(mergedUser);
              localStorage.setItem("user", JSON.stringify(mergedUser));
            }
          })
          .catch((error) => {
            console.error("Failed to rehydrate user profile picture:", error);
          })
          .finally(() => {
            setIsAuthLoading(false);
          });
      } else {
        setIsAuthLoading(false);
      }
    } else {
      setIsAuthLoading(false);
    }
  }, []);

  const login = (userData) => {
    const normalizedUser = normalizeUser(userData);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
    setUser(normalizedUser);
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setIsLoggedIn(false);
  };

  // Helper function to get grouped scores for display
  const getGroupedScores = () => {
    return {
      grammar: {
        label: "Grammar",
        score: evaluationData.GrammaticalScore,
        color: "#ef4444",
      },
      contextAwareness: {
        label: "Context Awareness",
        score: evaluationData.ContextAwarenessScore,
        color: "#f97316",
      },
      coherence: {
        label: "Coherence",
        score: evaluationData.CoherenceScore,
        color: "#eab308",
      },
      cohesion: {
        label: "Cohesion",
        score: evaluationData.CohesionScore,
        color: "#84cc16",
      },
      clarity: {
        label: "Clarity",
        score: evaluationData.ClarityScore,
        color: "#22c55e",
      },
      conciseness: {
        label: "Conciseness",
        score: evaluationData.ConcisenessScore,
        color: "#10b981",
      },
      style: {
        label: "Style",
        score: evaluationData.StyleScore,
        color: "#06b6d4",
      },
      tone: {
        label: "Tone",
        score: evaluationData.ToneScore,
        color: "#0ea5e9",
      },
      spelling: {
        label: "Spelling",
        score: evaluationData.SpellingScore,
        color: "#3b82f6",
      },
      punctuation: {
        label: "Punctuation",
        score: evaluationData.PunctuationScore,
        color: "#6366f1",
      },
      vocabulary: {
        label: "Vocabulary",
        score: evaluationData.VocabularyScore,
        color: "#8b5cf6",
      },
      wordChoice: {
        label: "Word Choice",
        score: evaluationData.WordChoiceScore,
        color: "#a855f7",
      },
      readability: {
        label: "Readability",
        score: evaluationData.ReadabilityScore,
        color: "#d946ef",
      },
      flow: {
        label: "Flow",
        score: evaluationData.FlowScore,
        color: "#ec4899",
      },
      formatting: {
        label: "Formatting",
        score: evaluationData.FormattingScore,
        color: "#f43f5e",
      },
      structure: {
        label: "Structure",
        score: evaluationData.StructureScore,
        color: "#ef4444",
      },
      consistency: {
        label: "Consistency",
        score: evaluationData.ConsistencyScore,
        color: "#f97316",
      },
      accuracy: {
        label: "Accuracy",
        score: evaluationData.AccuracyScore,
        color: "#eab308",
      },
    };
  };

  // Helper function to get category averages (for backward compatibility)
  // Helper function to get all scores separately (no averaging)
  const getCategoryAverages = () => {
    return {
      Grammar: evaluationData.GrammaticalScore,
      "Context Awareness": evaluationData.ContextAwarenessScore,
      Coherence: evaluationData.CoherenceScore,
      Cohesion: evaluationData.CohesionScore,
      Clarity: evaluationData.ClarityScore,
      Conciseness: evaluationData.ConcisenessScore,
      Style: evaluationData.StyleScore,
      Tone: evaluationData.ToneScore,
      Spelling: evaluationData.SpellingScore,
      Punctuation: evaluationData.PunctuationScore,
      Vocabulary: evaluationData.VocabularyScore,
      "Word Choice": evaluationData.WordChoiceScore,
      Readability: evaluationData.ReadabilityScore,
      Flow: evaluationData.FlowScore,
      Formatting: evaluationData.FormattingScore,
      Structure: evaluationData.StructureScore,
      Consistency: evaluationData.ConsistencyScore,
      Accuracy: evaluationData.AccuracyScore,
    };
  };

  // Helper function to reset evaluation data
  const resetEvaluationData = () => {
    setEvaluationData(writingEvaluationCriteria);
  };

  // Helper function to check if evaluation has data
  const hasEvaluationData = () => {
    return evaluationData.OverallScore > 0;
  };

  return (
    <AppContext.Provider
      value={{
        submittedText,
        setSubmittedText,
        evaluationData,
        setEvaluationData,
        loading,
        setLoading,
        getGroupedScores,
        getCategoryAverages,
        resetEvaluationData,
        hasEvaluationData,
        user,
        isLoggedIn,
        isAuthLoading,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};
