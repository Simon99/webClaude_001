import { useState } from 'react';
import { historyPeriods, getYearRange, getPeriodByYear } from './data/historyData';
import Timeline from './components/Timeline';
import MapDisplay from './components/MapDisplay';
import './App.css';

function App() {
  const yearRange = getYearRange();
  const [currentYear, setCurrentYear] = useState(yearRange.min);
  const currentPeriod = getPeriodByYear(currentYear);

  return (
    <div className="app">
      <header className="app-header">
        <h1>中国历史版图变化</h1>
        <h2>东汉末年至唐朝（184年 - 750年）</h2>
      </header>

      <main className="app-main">
        <MapDisplay period={currentPeriod} />

        <div className="info-section">
          <div className="period-info">
            <div className="period-header">
              <span className="period-badge">{currentPeriod.period}</span>
              <span className="year-display">{currentPeriod.year}年</span>
            </div>
            <h3>{currentPeriod.title}</h3>
            <p className="description">{currentPeriod.description}</p>

            <div className="territories">
              <h4>主要政权：</h4>
              <div className="territory-list">
                {currentPeriod.territories.map((territory, index) => (
                  <div key={index} className="territory-item">
                    <span
                      className="territory-color"
                      style={{ backgroundColor: territory.color }}
                    ></span>
                    <div className="territory-details">
                      <strong>{territory.name}</strong>
                      <span className="territory-regions">{territory.regions}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="major-events">
              <h4>重大事件：</h4>
              <p>{currentPeriod.majorEvents}</p>
            </div>
          </div>
        </div>

        <Timeline
          yearRange={yearRange}
          currentYear={currentYear}
          onYearChange={setCurrentYear}
          periods={historyPeriods}
        />
      </main>
    </div>
  );
}

export default App;
