import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import "../style/middle.css";

const NEW_TEST_TAB_ID = "new-test";

const formatTabLabel = (timestamp, index, mode = "full") => {
  if (mode === "minimal") {
    return `${index + 1}`;
  }

  if (mode === "short") {
    return `Test ${index + 1}`;
  }

  if (!timestamp) {
    return `Test ${index + 1}`;
  }

  const time = new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return `Test ${index + 1}_${time}`;
};

const Middle = () => {
  const {
    submittedText,
    setSubmittedText,
    setEvaluationData,
    loading,
    setLoading,
    user,
    resetEvaluationData,
  } = useAppContext();

  const baseUrl = import.meta.env.VITE_BASE_URL;
  const [message, setMessage] = useState("");
  const [tabs, setTabs] = useState([]);
  const [activeTabId, setActiveTabId] = useState(NEW_TEST_TAB_ID);
  const [historyLoading, setHistoryLoading] = useState(false);

  const openNewTestTab = () => {
    setActiveTabId(NEW_TEST_TAB_ID);
    setMessage("");
    setSubmittedText("");
    resetEvaluationData();
  };

  const openHistoryTab = (tab) => {
    setActiveTabId(tab.id);
    setMessage(tab.originalText || "");
    setSubmittedText(tab.originalText || "");
    setEvaluationData(tab.payload);
  };

  useEffect(() => {
    if (!user?.user_id || !baseUrl) {
      return;
    }

    const fetchTodayHistory = async () => {
      setHistoryLoading(true);
      try {
        const response = await fetch(
          `${baseUrl}/api/data/today/${user.user_id}`,
        );
        if (!response.ok) {
          const errorText = await response.text();
          console.error(
            "Failed to fetch today history:",
            response.status,
            errorText,
          );
          return;
        }

        const payload = await response.json();
        const evaluations = Array.isArray(payload.evaluations)
          ? payload.evaluations
          : [];

        const mappedTabs = evaluations.map((item, index) => ({
          id: item.id || `history-${index + 1}`,
          // Store timestamp for dynamic label formatting
          timestamp: item.timestamp,
          originalText: item.originalText || "",
          payload: {
            message: "Loaded from today's saved tests",
            evaluation: item.evaluation || {},
            originalText: item.originalText || "",
            model: item.model || "unknown",
            service: item.service || "OpenRouter",
            timestamp: item.timestamp || new Date().toISOString(),
          },
        }));

        setTabs(mappedTabs);

        if (mappedTabs.length > 0) {
          openHistoryTab(mappedTabs[mappedTabs.length - 1]);
        } else {
          openNewTestTab();
        }
      } catch (error) {
        console.error("Failed to load today tests:", error);
      } finally {
        setHistoryLoading(false);
      }
    };

    fetchTodayHistory();
  }, [user?.user_id, baseUrl]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (activeTabId !== NEW_TEST_TAB_ID) {
      alert("Select the New Test tab to create a new evaluation.");
      return;
    }

    if (!message.trim()) {
      alert("Please enter some text to evaluate");
      return;
    }

    setLoading(true);
    const trimmedMessage = message.trim();
    setSubmittedText(trimmedMessage);

    try {
      const response = await fetch(`${baseUrl}/api/data`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: trimmedMessage, userId: user.user_id }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = "Server error: Unable to process your request";

        try {
          const parsed = JSON.parse(errorText);
          errorMessage =
            parsed.details || parsed.error || parsed.message || errorMessage;
        } catch {
          if (errorText) {
            errorMessage = errorText;
          }
        }

        console.error("Server error:", response.status, errorText);
        alert(`Server error (${response.status}): ${errorMessage}`);
        return;
      }

      const newData = await response.json();
      setEvaluationData(newData);

      const newTab = {
        id: newData.evaluationId || `new-${Date.now()}`,
        timestamp: newData.timestamp, // Store timestamp
        originalText: trimmedMessage,
        payload: newData,
      };

      setTabs((prev) => [...prev, newTab]);
      setActiveTabId(newTab.id);
    } catch (error) {
      console.error("Network error:", error);
      alert("Network error: Please check your connection and try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="middle-tabs">
          <ul className="middle-tabs-list">
            {tabs.map((tab, index) => {
              let mode = "full";
              if (tabs.length > 8) {
                mode = "minimal";
              } else if (tabs.length > 4) {
                mode = "short";
              }

              const label = formatTabLabel(tab.timestamp, index, mode);
              return (
                <li
                  key={tab.id}
                  className={`middle-tabs-item ${
                    activeTabId === tab.id ? "active" : ""
                  }`}
                  onClick={() => openHistoryTab(tab)}
                  role="button"
                  aria-label={`Open ${label}`}
                >
                  {label}
                </li>
              );
            })}
            <li
              className={`middle-tabs-item middle-tabs-new-test ${
                activeTabId === NEW_TEST_TAB_ID ? "active" : ""
              }`}
              onClick={openNewTestTab}
              role="button"
              aria-label="Create new test"
            >
              +
            </li>
          </ul>
          {historyLoading && (
            <div className="middle-history-loading">
              Loading today's tests...
            </div>
          )}
        </div>
        <div className="input-field">
          <textarea
            name="message"
            className="middle-textarea"
            placeholder={
              activeTabId === NEW_TEST_TAB_ID
                ? "Write your answer for a new test..."
                : "Select New Test tab to start a new evaluation..."
            }
            rows="20"
            value={message}
            readOnly={activeTabId !== NEW_TEST_TAB_ID}
            onChange={(e) => setMessage(e.target.value)}
          />
          <br />
          <button
            type="submit"
            className="middle-submit-btn"
            disabled={loading || activeTabId !== NEW_TEST_TAB_ID}
          >
            {loading ? "Submitting..." : "Submit New Test"}
          </button>
        </div>
      </form>

      {submittedText && (
        <div className="middle-last-submitted">
          Last submitted: {submittedText.substring(0, 50)}...
        </div>
      )}
    </>
  );
};

export default Middle;
