import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { HobbyCategory } from '../types';

interface HobbyFormData {
  name: string;
  category: HobbyCategory | '';
  description: string;
  goal: string;
}

const categoryOptions: { value: HobbyCategory; label: string }[] = [
  { value: 'reading', label: '阅读学习' },
  { value: 'sports', label: '运动健身' },
  { value: 'art', label: '艺术创作' },
  { value: 'music', label: '音乐' },
  { value: 'cooking', label: '烹饪美食' },
  { value: 'travel', label: '旅行探索' },
  { value: 'photography', label: '摄影' },
  { value: 'tech', label: '科技数码' },
  { value: 'gaming', label: '游戏娱乐' },
  { value: 'crafts', label: '手工制作' },
  { value: 'other', label: '其他' },
];

const AddHobby: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<HobbyFormData>({
    name: '',
    category: '',
    description: '',
    goal: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCancel = () => {
    navigate('/');
  };

  const handleSave = () => {
    if (!formData.name || !formData.category) {
      alert('请填写爱好名称和分类');
      return;
    }
    
    // Here you would normally save to a backend or local storage
    console.log('Saving hobby:', formData);
    navigate('/');
  };

  const handleBack = () => {
    navigate('/');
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
          <div className="time">9:41</div>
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
            添加爱好
          </h1>
          <div className="w-8 h-8" />
        </header>

        {/* Main Content */}
        <main className="flex-grow pb-6">
          <div 
            className="mt-6 mx-6 pt-6 pr-6 pb-6 pl-6 rounded-2xl"
            style={{ backgroundColor: 'rgba(249, 249, 245, 1)' }}
          >
            {/* 爱好名称 */}
            <div className="mb-6">
              <label 
                className="text-sm block mb-2 font-medium"
                style={{ color: 'rgba(0, 0, 0, 1)' }}
              >
                爱好名称
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full pt-3 pr-4 pb-3 pl-4 rounded-3xl border-none text-sm"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: 'rgba(0, 0, 0, 1)'
                }}
                placeholder="请输入爱好名称"
              />
            </div>

            {/* 爱好分类 */}
            <div className="mb-6">
              <label 
                className="text-sm block mb-2 font-medium"
                style={{ color: 'rgba(0, 0, 0, 1)' }}
              >
                爱好分类
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full pt-3 pr-4 pb-3 pl-4 rounded-3xl border-none text-sm appearance-none"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: 'rgba(0, 0, 0, 1)'
                }}
              >
                <option value="">请选择分类</option>
                {categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 爱好描述 */}
            <div className="mb-6">
              <label 
                className="text-sm block mb-2 font-medium"
                style={{ color: 'rgba(0, 0, 0, 1)' }}
              >
                爱好描述
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full pt-3 pr-4 pb-3 pl-4 rounded-3xl border-none text-sm resize-none"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: 'rgba(0, 0, 0, 1)'
                }}
                placeholder="描述一下这个爱好的具体内容、你为什么喜欢它等等..."
              />
            </div>

            {/* 初始目标 */}
            <div className="mb-6">
              <label 
                className="text-sm block mb-2 font-medium"
                style={{ color: 'rgba(0, 0, 0, 1)' }}
              >
                初始目标
              </label>
              <input
                type="text"
                name="goal"
                value={formData.goal}
                onChange={handleInputChange}
                className="w-full pt-3 pr-4 pb-3 pl-4 rounded-3xl border-none text-sm"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: 'rgba(0, 0, 0, 1)'
                }}
                placeholder="例如：完成一本《XX》书、达到XX技能等级"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleCancel}
                className="text-sm flex-1 pt-3 pr-6 pb-3 pl-6 rounded-full font-medium"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.901961)',
                  color: 'rgba(128, 128, 128, 1)'
                }}
              >
                取消
              </button>
              <button
                onClick={handleSave}
                className="text-sm flex-1 pt-3 pr-6 pb-3 pl-6 rounded-full font-medium"
                style={{ 
                  backgroundColor: 'rgba(249, 129, 110, 1)',
                  color: 'rgba(255, 255, 255, 1)'
                }}
              >
                保存
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Home Indicator */}
      <div className="flex flex-col">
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

export default AddHobby;