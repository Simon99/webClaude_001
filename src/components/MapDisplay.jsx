import { useEffect, useState } from 'react';
import './MapDisplay.css';

function MapDisplay({ period }) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 600);
    return () => clearTimeout(timer);
  }, [period.id]);

  // 为不同政权创建视觉区域
  const getTerritoryStyle = (index, total) => {
    const territory = period.territories[index];

    // 根据政权数量和索引计算位置
    if (total === 1) {
      // 统一时期，占据整个地图
      return {
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        background: `linear-gradient(135deg, ${territory.color}dd, ${territory.color}99)`,
      };
    } else if (total === 2) {
      // 南北分裂
      return {
        width: '100%',
        height: '50%',
        top: index === 0 ? 0 : '50%',
        left: 0,
        background: `linear-gradient(135deg, ${territory.color}dd, ${territory.color}99)`,
      };
    } else if (total === 3) {
      // 三国鼎立
      const positions = [
        { width: '100%', height: '45%', top: 0, left: 0 }, // 北方
        { width: '50%', height: '55%', top: '45%', left: 0 }, // 西南
        { width: '50%', height: '55%', top: '45%', left: '50%' }, // 东南
      ];
      return {
        ...positions[index],
        background: `linear-gradient(135deg, ${territory.color}dd, ${territory.color}99)`,
      };
    } else {
      // 多个政权，简化显示
      const height = 100 / total;
      return {
        width: '100%',
        height: `${height}%`,
        top: `${index * height}%`,
        left: 0,
        background: `linear-gradient(135deg, ${territory.color}dd, ${territory.color}99)`,
      };
    }
  };

  return (
    <div className={`map-display ${isAnimating ? 'animating' : ''}`}>
      <div className="map-container">
        {/* 地图背景 */}
        <div className="map-background">
          {/* 简化的中国地图轮廓效果 */}
          <div className="map-border"></div>

          {/* 渲染各个政权的区域 */}
          {period.territories.map((territory, index) => (
            <div
              key={index}
              className="territory-area"
              style={getTerritoryStyle(index, period.territories.length)}
            >
              <div className="territory-overlay">
                <div className="territory-name">{territory.name}</div>
                <div className="territory-region">{territory.regions}</div>
              </div>
            </div>
          ))}

          {/* 地图装饰线 */}
          <div className="map-decorations">
            {/* 长江 */}
            <div className="river yangtze" title="长江"></div>
            {/* 黄河 */}
            <div className="river yellow" title="黄河"></div>
          </div>
        </div>

        {/* 图例 */}
        <div className="map-legend">
          <h4>政权分布</h4>
          {period.territories.map((territory, index) => (
            <div key={index} className="legend-item">
              <span
                className="legend-color"
                style={{ backgroundColor: territory.color }}
              ></span>
              <span className="legend-name">{territory.name}</span>
            </div>
          ))}
        </div>

        {/* 指南针 */}
        <div className="compass">
          <div className="compass-arrow">↑</div>
          <div className="compass-label">北</div>
        </div>
      </div>
    </div>
  );
}

export default MapDisplay;
