import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface NavItem {
  path: string;
  icon: string;
  label: string;
}

const navItems: NavItem[] = [
  { path: '/', icon: 'fas fa-heart', label: '爱好' },
  { path: '/stats', icon: 'fas fa-chart-bar', label: '统计' },
  { path: '/profile', icon: 'fas fa-user', label: '我的' },
];

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (path: string) => {
    navigate(path);
  };

  return (
    <nav className="flex justify-around items-center mr-6 mb-3 ml-6 pt-4 pr-1 pb-4 pl-1 rounded-full" 
         style={{ backgroundColor: 'rgba(255, 255, 255, 0.901961)' }}>
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <div
            key={item.path}
            className="flex flex-col grow shrink items-center gap-y-1 gap-x-1 cursor-pointer"
            style={{ flexBasis: '0%' }}
            onClick={() => handleNavClick(item.path)}
          >
            <div className="bg-transparent flex justify-center items-center w-6 h-6">
              <i 
                className={item.icon}
                style={{ color: isActive ? 'rgba(0, 0, 0, 1)' : 'rgba(153, 153, 153, 1)' }}
              />
            </div>
            <span 
              className="text-[10px]"
              style={{ color: isActive ? 'rgba(0, 0, 0, 1)' : 'rgba(153, 153, 153, 1)' }}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </nav>
  );
};

export default BottomNav;