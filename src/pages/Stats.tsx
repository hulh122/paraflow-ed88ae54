import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';

interface TimeRangeOption {
  value: string;
  label: string;
}

const timeRanges: TimeRangeOption[] = [
  { value: 'week', label: '本周' },
  { value: 'month', label: '本月' },
  { value: 'year', label: '今年' },
];

const mockStats = {
  totalHours: 246,
  activeHobbies: 5,
  achievements: [
    { icon: 'fas fa-trophy', title: '坚持达人', description: '连续7天进行爱好活动' },
    { icon: 'fas fa-star', title: '时间管理高手', description: '单月投入100+小时' },
    { icon: 'fas fa-medal', title: '多元发展', description: '同时培养5个不同爱好' }
  ],
  categoryDistribution: [
    { category: '音乐', hours: 72, percentage: 29, color: 'rgba(249, 129, 110, 1)' },
    { category: '运动', hours: 68, percentage: 28, color: 'rgba(110, 182, 249, 1)' },
    { category: '阅读', hours: 45, percentage: 18, color: 'rgba(249, 182, 110, 1)' },
    { category: '艺术', hours: 35, percentage: 14, color: 'rgba(182, 110, 249, 1)' },
    { category: '烹饪', hours: 26, percentage: 11, color: 'rgba(110, 249, 182, 1)' }
  ]
};

const Stats: React.FC = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('month');

  return (
    <div 
      className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] flex flex-col justify-between w-full min-h-screen"
      style={{ backgroundColor: 'rgba(231, 231, 219, 1)', lineHeight: '1.4' }}
    >
      <div>
        {/* Status Bar */}
        <div 
          className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-normal"
          style={{ backgroundColor: 'rgba(231, 231, 219, 1)', color: 'rgba(0, 0, 0, 1)' }}
        >
          <div>9:41</div>
          <div className="text-xs flex gap-1.5">
            <i className="fas fa-signal-perfect" />
            <i className="fas fa-wifi-strong" />
            <i className="fas fa-battery-three-quarters" />
          </div>
        </div>

        {/* Header */}
        <header 
          className="flex justify-between items-center h-14 pr-6 pl-6"
          style={{ backgroundColor: 'rgba(231, 231, 219, 1)' }}
        >
          <h1 
            className="text-[20px] font-medium"
            style={{ color: 'rgba(0, 0, 0, 1)' }}
          >
            统计分析
          </h1>
        </header>

        {/* Main Content */}
        <main className="flex-grow pr-6 pl-6">
          {/* Time Range Selector */}
          <div className="flex justify-center mb-4">
            {timeRanges.map((range) => (
              <button
                key={range.value}
                onClick={() => setSelectedTimeRange(range.value)}
                className="mx-1 pt-2 pr-4 pb-2 pl-4 rounded-full text-xs"
                style={{ 
                  backgroundColor: selectedTimeRange === range.value 
                    ? 'rgba(249, 129, 110, 1)' 
                    : 'rgba(255, 255, 255, 0.901961)',
                  color: selectedTimeRange === range.value 
                    ? 'rgba(255, 255, 255, 1)' 
                    : 'rgba(128, 128, 128, 1)'
                }}
              >
                {range.label}
              </button>
            ))}
          </div>

          {/* Overall Stats */}
          <div 
            className="mb-4 pt-5 pr-5 pb-5 pl-5 rounded-2xl"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.901961)' }}
          >
            <h3 
              className="text-sm font-medium mb-3"
              style={{ color: 'rgba(0, 0, 0, 1)' }}
            >
              整体统计
            </h3>
            <div className="flex justify-around">
              <div className="text-center">
                <div 
                  className="text-2xl font-bold mb-1"
                  style={{ color: 'rgba(249, 129, 110, 1)' }}
                >
                  {mockStats.totalHours}
                </div>
                <div 
                  className="text-xs"
                  style={{ color: 'rgba(128, 128, 128, 1)' }}
                >
                  总投入时间(h)
                </div>
              </div>
              <div className="text-center">
                <div 
                  className="text-2xl font-bold mb-1"
                  style={{ color: 'rgba(249, 129, 110, 1)' }}
                >
                  {mockStats.activeHobbies}
                </div>
                <div 
                  className="text-xs"
                  style={{ color: 'rgba(128, 128, 128, 1)' }}
                >
                  活跃爱好数量
                </div>
              </div>
            </div>
          </div>

          {/* Time Distribution Chart */}
          <div 
            className="mb-4 pt-5 pr-5 pb-5 pl-5 rounded-2xl"
            style={{ backgroundColor: 'rgba(249, 249, 245, 1)' }}
          >
            <h3 
              className="text-sm font-medium mb-4"
              style={{ color: 'rgba(0, 0, 0, 1)' }}
            >
              时间分布
            </h3>
            {mockStats.categoryDistribution.map((item) => (
              <div key={item.category} className="mb-3">
                <div className="flex justify-between items-center mb-1">
                  <span 
                    className="text-xs"
                    style={{ color: 'rgba(0, 0, 0, 1)' }}
                  >
                    {item.category}
                  </span>
                  <span 
                    className="text-xs"
                    style={{ color: 'rgba(128, 128, 128, 1)' }}
                  >
                    {item.hours}h ({item.percentage}%)
                  </span>
                </div>
                <div 
                  className="h-2 rounded-full"
                  style={{ backgroundColor: 'rgba(214, 214, 194, 1)' }}
                >
                  <div 
                    className="h-2 rounded-full"
                    style={{ 
                      backgroundColor: item.color,
                      width: `${item.percentage}%`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div>
            <h3 
              className="text-sm font-medium mb-3"
              style={{ color: 'rgba(0, 0, 0, 1)' }}
            >
              成就与里程碑
            </h3>
            {mockStats.achievements.map((achievement, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 mb-2 pt-3 pr-4 pb-3 pl-4 rounded-3xl"
                style={{ backgroundColor: 'rgba(249, 249, 245, 1)' }}
              >
                <div 
                  className="flex justify-center items-center w-10 h-10 rounded-full"
                  style={{ backgroundColor: 'rgba(249, 129, 110, 1)' }}
                >
                  <i 
                    className={`${achievement.icon} text-sm`}
                    style={{ color: 'rgba(255, 255, 255, 1)' }}
                  />
                </div>
                <div className="flex-1">
                  <h4 
                    className="text-sm font-medium"
                    style={{ color: 'rgba(0, 0, 0, 1)' }}
                  >
                    {achievement.title}
                  </h4>
                  <p 
                    className="text-xs"
                    style={{ color: 'rgba(128, 128, 128, 1)' }}
                  >
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col mt-6">
        <BottomNav />
        <div className="flex justify-center items-center h-[34px]">
          <div 
            className="w-[134px] h-[5px] rounded-full"
            style={{ backgroundColor: 'rgba(102, 102, 95, 1)' }}
          />
        </div>
      </div>
    </div>
  );
};

export default Stats;