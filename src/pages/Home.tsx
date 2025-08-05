import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Hobby } from '../types';
import HobbyCard from '../components/HobbyCard';
import BottomNav from '../components/BottomNav';

// Mock data for development
const mockHobbies: Hobby[] = [
  {
    id: '1',
    name: '吉他练习',
    category: 'music',
    description: '学习弹吉他，目标是能弹奏喜欢的歌曲',
    goal: '完成《民谣吉他教程》',
    totalHours: 45,
    progress: 68,
    lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    icon: 'fas fa-guitar'
  },
  {
    id: '2',
    name: '阅读计划',
    category: 'reading',
    description: '每天阅读30分钟，拓宽知识面',
    goal: '今年读完24本书',
    totalHours: 28,
    progress: 42,
    lastActive: new Date(Date.now() - 24 * 60 * 60 * 1000), // yesterday
    icon: 'fas fa-book'
  },
  {
    id: '3',
    name: '晨跑习惯',
    category: 'sports',
    description: '每天早上跑步锻炼身体',
    goal: '连续跑步100天',
    totalHours: 72,
    progress: 85,
    lastActive: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    icon: 'fas fa-running'
  },
  {
    id: '4',
    name: '绘画创作',
    category: 'art',
    description: '学习绘画技巧，创作自己的作品',
    goal: '完成20幅画作',
    totalHours: 15,
    progress: 25,
    lastActive: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    icon: 'fas fa-paintbrush'
  },
  {
    id: '5',
    name: '烘焙学习',
    category: 'cooking',
    description: '学习制作各种糕点和面包',
    goal: '掌握10种糕点制作',
    totalHours: 86,
    progress: 93,
    lastActive: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
    icon: 'fas fa-utensils'
  }
];

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [hobbies] = useState<Hobby[]>(mockHobbies);

  const handleHobbyClick = (hobby: Hobby) => {
    navigate(`/hobby/${hobby.id}`);
  };

  const handleAddHobby = () => {
    navigate('/add-hobby');
  };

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
            <div className="bg-transparent flex justify-center items-center w-4 h-4">
              <i className="fas fa-signal-perfect" />
            </div>
            <div className="bg-transparent flex justify-center items-center w-4 h-4">
              <i className="fas fa-wifi-strong" />
            </div>
            <div className="bg-transparent flex justify-center items-center w-4 h-4">
              <i className="fas fa-battery-three-quarters" />
            </div>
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
            我的爱好
          </h1>
          <div className="flex items-center gap-4">
            <div className="bg-transparent flex justify-center items-center w-6 h-6 cursor-pointer">
              <i 
                className="fas fa-search"
                style={{ color: 'rgba(128, 128, 128, 1)' }}
              />
            </div>
            <div className="bg-transparent flex justify-center items-center w-6 h-6 cursor-pointer">
              <i 
                className="fas fa-filter"
                style={{ color: 'rgba(128, 128, 128, 1)' }}
              />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow pr-6 pl-6">
          {hobbies.map((hobby) => (
            <HobbyCard
              key={hobby.id}
              hobby={hobby}
              onClick={() => handleHobbyClick(hobby)}
            />
          ))}
        </main>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col mt-6">
        {/* Add Button */}
        <div className="flex flex-col items-end gap-3 pr-6 pb-2 pl-6" style={{ zIndex: 10 }}>
          <button 
            className="flex justify-center items-center w-14 h-14 rounded-full"
            style={{ backgroundColor: 'rgba(249, 129, 110, 1)' }}
            onClick={handleAddHobby}
          >
            <div className="bg-transparent flex justify-center items-center w-6 h-6">
              <i 
                className="fas fa-plus text-xl"
                style={{ color: 'rgba(255, 255, 255, 1)' }}
              />
            </div>
          </button>
        </div>

        {/* Bottom Navigation */}
        <BottomNav />

        {/* Home Indicator */}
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

export default Home;