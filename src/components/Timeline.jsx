import { useState } from 'react';
import './Timeline.css';

function Timeline({ yearRange, currentYear, onYearChange, periods }) {
  const [isDragging, setIsDragging] = useState(false);

  const getPercentage = (year) => {
    return ((year - yearRange.min) / (yearRange.max - yearRange.min)) * 100;
  };

  const getYearFromPercentage = (percentage) => {
    const year = yearRange.min + (percentage / 100) * (yearRange.max - yearRange.min);
    return Math.round(year);
  };

  const handleSliderChange = (e) => {
    const percentage = parseFloat(e.target.value);
    const year = getYearFromPercentage(percentage);
    onYearChange(year);
  };

  const handleTrackClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percentage = ((e.clientX - rect.left) / rect.width) * 100;
    const year = getYearFromPercentage(percentage);
    onYearChange(year);
  };

  const handlePeriodClick = (year) => {
    onYearChange(year);
  };

  const currentPercentage = getPercentage(currentYear);

  return (
    <div className="timeline-container">
      <h3 className="timeline-title">历史时间轴</h3>

      <div className="timeline-wrapper">
        <div className="timeline-track" onClick={handleTrackClick}>
          {/* 进度条 */}
          <div
            className="timeline-progress"
            style={{ width: `${currentPercentage}%` }}
          ></div>

          {/* 历史时期标记点 */}
          {periods.map((period) => {
            const position = getPercentage(period.year);
            const isActive = period.year === currentYear;

            return (
              <div
                key={period.id}
                className={`period-marker ${isActive ? 'active' : ''}`}
                style={{ left: `${position}%` }}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePeriodClick(period.year);
                }}
                title={`${period.year}年 - ${period.title}`}
              >
                <div className="marker-dot"></div>
                <div className="marker-label">
                  <span className="marker-year">{period.year}</span>
                  <span className="marker-title">{period.title}</span>
                </div>
              </div>
            );
          })}

          {/* 滑块 */}
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={currentPercentage}
            onChange={handleSliderChange}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
            className="timeline-slider"
          />
        </div>

        {/* 年份范围显示 */}
        <div className="timeline-labels">
          <span className="timeline-label">{yearRange.min}年</span>
          <span className="timeline-label current">{currentYear}年</span>
          <span className="timeline-label">{yearRange.max}年</span>
        </div>
      </div>

      {/* 快速导航按钮 */}
      <div className="quick-navigation">
        <h4>快速跳转：</h4>
        <div className="quick-nav-buttons">
          {periods.filter((_, index) => index % 2 === 0).map((period) => (
            <button
              key={period.id}
              className={`nav-button ${period.year === currentYear ? 'active' : ''}`}
              onClick={() => handlePeriodClick(period.year)}
            >
              {period.period}
              <br />
              <small>{period.year}年</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Timeline;
