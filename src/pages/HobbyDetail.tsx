import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Hobby, ActivityRecord } from '../types';

// Mock hobby data - in a real app, this would come from props or context
const mockHobby: Hobby = {
  id: '1',
  name: '吉他练习',
  category: 'music',
  description: '学习弹吉他，目标是能弹奏喜欢的歌曲',
  goal: '完成《民谣吉他教程》',
  totalHours: 45,
  progress: 68,
  lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  icon: 'fas fa-guitar'
};

// Mock activity records
const mockActivities: ActivityRecord[] = [
  {
    id: '1',
    hobbyId: '1',
    duration: 60,
    note: '练习了《月亮代表我的心》',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
  },
  {
    id: '2',
    hobbyId: '1',
    duration: 90,
    note: '学习新的和弦进行',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000)
  },
  {
    id: '3',
    hobbyId: '1',
    duration: 45,
    note: '练习指法基础',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
  }
];

const HobbyDetail: React.FC = () => {
  const navigate = useNavigate();
  const [hobby] = useState<Hobby>(mockHobby);
  const [activities] = useState<ActivityRecord[]>(mockActivities);
  const [isTimerActive, setIsTimerActive] = useState(false);

  const handleBack = () => {
    navigate('/');
  };

  const startTimer = () => {
    setIsTimerActive(true);
    console.log('Timer started');
  };

  const stopTimer = () => {
    setIsTimerActive(false);
    console.log('Timer stopped');
  };

  const addManualTime = () => {
    const minutes = prompt('请输入投入时间（分钟）:');
    if (minutes && parseInt(minutes) > 0) {
      console.log('Added manual time:', minutes, 'minutes');
    }
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 24) {
      return `${diffHours}小时前`;
    } else if (diffDays === 1) {
      return '昨天';
    } else {
      return `${diffDays}天前`;
    }
  };

  return (
    <div 
      className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] flex flex-col w-full min-h-screen"
      style={{ backgroundColor: 'rgba(231, 231, 219, 1)', lineHeight: '1.4' }}
    >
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
        className="flex justify-between items-center h-14 pr-4 pl-4"
        style={{ backgroundColor: 'rgba(231, 231, 219, 1)' }}
      >
        <div 
          className="flex justify-center items-center w-8 h-8 cursor-pointer"
          onClick={handleBack}
        >
          <i 
            className="fas fa-arrow-left text-lg"
            style={{ color: 'rgba(0, 0, 0, 1)' }}
          />
        </div>
        <h1 
          className="text-xl font-medium"
          style={{ color: 'rgba(0, 0, 0, 1)' }}
        >
          {hobby.name}
        </h1>
        <div 
          className="flex justify-center items-center w-8 h-8 cursor-pointer"
        >
          <i 
            className="fas fa-ellipsis-v"
            style={{ color: 'rgba(0, 0, 0, 1)' }}
          />
        </div>
      </header>

      <div className="flex-grow pr-6 pl-6 pb-6">
        {/* Hobby Overview Card */}
        <div 
          className="mb-4 pt-5 pr-5 pb-5 pl-5 rounded-2xl"
          style={{ backgroundColor: 'rgba(249, 249, 245, 1)' }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div 
              className="flex justify-center items-center w-16 h-16 rounded-xl"
              style={{ backgroundColor: 'rgba(249, 129, 110, 1)' }}
            >
              <i 
                className={`${hobby.icon} text-2xl`}
                style={{ color: 'rgba(255, 255, 255, 1)' }}
              />
            </div>
            <div className="flex-1">
              <h2 
                className="text-lg font-medium mb-1"
                style={{ color: 'rgba(0, 0, 0, 1)' }}
              >
                {hobby.name}
              </h2>
              <p 
                className="text-sm mb-2"
                style={{ color: 'rgba(128, 128, 128, 1)' }}
              >
                总计 {hobby.totalHours}小时 • {hobby.progress}% 完成
              </p>
              <div 
                className="h-2 rounded-full"
                style={{ backgroundColor: 'rgba(214, 214, 194, 1)' }}
              >
                <div 
                  className="h-2 rounded-full"
                  style={{ 
                    backgroundColor: 'rgba(249, 129, 110, 1)',
                    width: `${hobby.progress}%`
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Goal Section */}
        {hobby.goal && (
          <div 
            className="mb-4 pt-4 pr-4 pb-4 pl-4 rounded-2xl"
            style={{ backgroundColor: 'rgba(249, 249, 245, 1)' }}
          >
            <h3 
              className="text-sm font-medium mb-2"
              style={{ color: 'rgba(0, 0, 0, 1)' }}
            >
              目标
            </h3>
            <p 
              className="text-sm"
              style={{ color: 'rgba(128, 128, 128, 1)' }}
            >
              {hobby.goal}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 mb-4">
          <button
            onClick={isTimerActive ? stopTimer : startTimer}
            className="flex-1 pt-3 pr-4 pb-3 pl-4 rounded-3xl font-medium text-sm"
            style={{ 
              backgroundColor: isTimerActive ? 'rgba(255, 99, 99, 1)' : 'rgba(249, 129, 110, 1)',
              color: 'rgba(255, 255, 255, 1)'
            }}
          >
            {isTimerActive ? '⏹ 停止计时' : '▶️ 开始计时'}
          </button>
          <button
            onClick={addManualTime}
            className="flex-1 pt-3 pr-4 pb-3 pl-4 rounded-3xl font-medium text-sm"
            style={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.901961)',
              color: 'rgba(128, 128, 128, 1)'
            }}
          >
            手动记录
          </button>
        </div>

        {/* Activity Records */}
        <div>
          <h3 
            className="text-lg font-medium mb-3"
            style={{ color: 'rgba(0, 0, 0, 1)' }}
          >
            活动记录
          </h3>
          {activities.map((activity) => (
            <div 
              key={activity.id}
              className="mb-2 pt-4 pr-4 pb-4 pl-4 rounded-3xl"
              style={{ backgroundColor: 'rgba(249, 249, 245, 1)' }}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span 
                      className="text-sm font-medium"
                      style={{ color: 'rgba(0, 0, 0, 1)' }}
                    >
                      {formatDuration(activity.duration)}
                    </span>
                    <span 
                      className="text-xs"
                      style={{ color: 'rgba(128, 128, 128, 1)' }}
                    >
                      {formatTimestamp(activity.timestamp)}
                    </span>
                  </div>
                  {activity.note && (
                    <p 
                      className="text-sm"
                      style={{ color: 'rgba(128, 128, 128, 1)' }}
                    >
                      {activity.note}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Home Indicator */}
      <div className="flex justify-center items-center h-[34px]">
        <div 
          className="w-[134px] h-[5px] rounded-full"
          style={{ backgroundColor: 'rgba(102, 102, 95, 1)' }}
        />
      </div>
    </div>
  );
};

export default HobbyDetail;