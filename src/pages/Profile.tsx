import React from 'react';
import BottomNav from '../components/BottomNav';

interface MenuItemProps {
  icon: string;
  title: string;
  subtitle?: string;
  onClick?: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon, title, subtitle, onClick }) => (
  <div 
    className="flex justify-between items-center mb-3 pt-4 pr-4 pb-4 pl-4 rounded-2xl cursor-pointer hover:opacity-90 transition-opacity"
    style={{ backgroundColor: 'rgba(249, 249, 245, 1)' }}
    onClick={onClick}
  >
    <div className="flex items-center gap-3">
      <i 
        className={`${icon} text-lg`}
        style={{ color: 'rgba(249, 129, 110, 1)' }}
      />
      <div>
        <h4 
          className="text-sm font-medium"
          style={{ color: 'rgba(0, 0, 0, 1)' }}
        >
          {title}
        </h4>
        {subtitle && (
          <p 
            className="text-xs"
            style={{ color: 'rgba(128, 128, 128, 1)' }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
    <i 
      className="fas fa-chevron-right"
      style={{ color: 'rgba(128, 128, 128, 1)' }}
    />
  </div>
);

const Profile: React.FC = () => {
  const handleMenuClick = (item: string) => {
    console.log('Menu item clicked:', item);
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
            个人中心
          </h1>
        </header>

        {/* Main Content */}
        <main className="flex-grow pr-6 pl-6">
          {/* User Profile Section */}
          <div 
            className="mb-6 pt-5 pr-5 pb-5 pl-5 rounded-2xl"
            style={{ backgroundColor: 'rgba(249, 249, 245, 1)' }}
          >
            <div className="flex items-center gap-4">
              <div 
                className="flex justify-center items-center w-16 h-16 rounded-full"
                style={{ backgroundColor: 'rgba(249, 129, 110, 1)' }}
              >
                <i 
                  className="fas fa-user text-2xl"
                  style={{ color: 'rgba(255, 255, 255, 1)' }}
                />
              </div>
              <div className="flex-1">
                <h2 
                  className="text-lg font-medium mb-1"
                  style={{ color: 'rgba(0, 0, 0, 1)' }}
                >
                  爱好达人
                </h2>
                <p 
                  className="text-sm mb-1"
                  style={{ color: 'rgba(128, 128, 128, 1)' }}
                >
                  已坚持 128 天 • 累计 246 小时
                </p>
                <div className="flex items-center gap-2">
                  <i 
                    className="fas fa-trophy text-xs"
                    style={{ color: 'rgba(249, 129, 110, 1)' }}
                  />
                  <span 
                    className="text-xs"
                    style={{ color: 'rgba(249, 129, 110, 1)' }}
                  >
                    Lv.5 专注大师
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div>
            <MenuItem
              icon="fas fa-cog"
              title="设置"
              subtitle="通知、隐私、账户设置"
              onClick={() => handleMenuClick('settings')}
            />
            
            <MenuItem
              icon="fas fa-calendar-alt"
              title="提醒管理"
              subtitle="设置爱好提醒时间"
              onClick={() => handleMenuClick('reminders')}
            />
            
            <MenuItem
              icon="fas fa-download"
              title="数据导出"
              subtitle="导出个人爱好数据"
              onClick={() => handleMenuClick('export')}
            />
            
            <MenuItem
              icon="fas fa-share-alt"
              title="分享应用"
              subtitle="推荐给朋友"
              onClick={() => handleMenuClick('share')}
            />
            
            <MenuItem
              icon="fas fa-star"
              title="评价应用"
              subtitle="在应用商店评分"
              onClick={() => handleMenuClick('rate')}
            />
            
            <MenuItem
              icon="fas fa-question-circle"
              title="帮助与反馈"
              subtitle="使用指南、意见建议"
              onClick={() => handleMenuClick('help')}
            />
            
            <MenuItem
              icon="fas fa-info-circle"
              title="关于"
              subtitle="版本 1.0.0"
              onClick={() => handleMenuClick('about')}
            />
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

export default Profile;