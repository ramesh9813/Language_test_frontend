import React, { useEffect, useRef } from 'react';
import '../style/left.css';

const Left = () => {
  const today = new Date();

  // Generate 40 past dates
  const pastDates = Array.from({ length: 40 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (40 - i));
    return date;
  });

  // Today
  const todayDate = [today];

  // Generate 20 future dates
  const futureDates = Array.from({ length: 20 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i + 1);
    return date;
  });

  const allDates = [...pastDates, ...todayDate, ...futureDates];

  const formatDate = (date) => {
    return date.toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    }).replace(/ /g, '-');
  };

  const todayRef = useRef(null);

  useEffect(() => {
    if (todayRef.current) {
      todayRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  return (
    <div className="date-list">
      {allDates.map((date, idx) => {
        const isToday = date.toDateString() === today.toDateString();
        const isFuture = date > today;
        const buttonClassName = isToday
          ? 'date-button date-button-today'
          : isFuture
            ? 'date-button date-button-future'
            : 'date-button date-button-default';

        return (
          <button
            key={idx}
            ref={isToday ? todayRef : null}
            className={buttonClassName}
            disabled={isFuture}
          >
            {formatDate(date)}
          </button>
        );
      })}
    </div>
  );
};

export default Left;
