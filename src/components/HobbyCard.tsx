import React from 'react';
import type { Hobby } from '../types';

interface HobbyCardProps {
  hobby: Hobby;
  onClick?: () => void;
}

const HobbyCard: React.FC<HobbyCardProps> = ({ hobby, onClick }) => {
  const formatLastActive = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) {
      const diffMinutes = Math.floor(diffMs / (1000 * 60));
      return `${diffMinutes}分钟前活跃`;
    } else if (diffHours < 24) {
      return `${diffHours}小时前活跃`;
    } else if (diffDays === 1) {
      return '昨天活跃';
    } else {
      return `${diffDays}天前活跃`;
    }
  };

  return (
    <div 
      className="mb-3 pt-4 pr-4 pb-4 pl-4 rounded-2xl cursor-pointer hover:opacity-90 transition-opacity"
      style={{ backgroundColor: 'rgba(249, 249, 245, 1)' }}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div 
            className="flex justify-center items-center w-12 h-12 rounded-xl"
            style={{ backgroundColor: 'rgba(249, 129, 110, 1)' }}
          >
            <div className="bg-transparent flex justify-center items-center w-6 h-6">
              <i 
                className={`${hobby.icon} text-lg`}
                style={{ color: 'rgba(255, 255, 255, 1)' }}
              />
            </div>
          </div>
          <div>
            <h3 
              className="text-sm font-medium"
              style={{ color: 'rgba(0, 0, 0, 1)' }}
            >
              {hobby.name}
            </h3>
            <p 
              className="text-xs"
              style={{ color: 'rgba(128, 128, 128, 1)' }}
            >
              {formatLastActive(hobby.lastActive)}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p 
            className="text-xs"
            style={{ color: 'rgba(0, 0, 0, 1)' }}
          >
            {hobby.progress}%
          </p>
          <p 
            className="text-[10px]"
            style={{ color: 'rgba(153, 153, 153, 1)' }}
          >
            总计 {hobby.totalHours}小时
          </p>
        </div>
      </div>
      <div 
        className="h-1.5 rounded-full"
        style={{ backgroundColor: 'rgba(214, 214, 194, 1)' }}
      >
        <div 
          className="h-1.5 rounded-full"
          style={{ 
            backgroundColor: 'rgba(249, 129, 110, 1)',
            width: `${hobby.progress}%`
          }}
        />
      </div>
    </div>
  );
};

export default HobbyCard;