import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface HeaderProps {
  isLoggedIn: boolean;
  onProfileClick: () => void;
  onLogoClick: () => void;
  onLoginClick: () => void;
  onRegisterClick: () => void;
  onSignOut: () => void;
}

export function Header({ 
  isLoggedIn, 
  onProfileClick, 
  onLogoClick, 
  onLoginClick, 
  onRegisterClick,
  onSignOut 
}: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button onClick={onLogoClick} className="flex items-center">
            <div className="text-teal-600 text-2xl font-bold">Virtual Lab</div>
          </button>

          {/* Right Side - Auth State */}
          <div className="flex items-center gap-3">
            {!isLoggedIn ? (
              // State A: Logged Out
              <>
                <button
                  onClick={onLoginClick}
                  className="px-4 py-2 text-gray-700 hover:text-teal-600 transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={onRegisterClick}
                  className="px-6 py-2 bg-teal-600 text-white rounded hover:bg-teal-700 transition-colors"
                >
                  Register
                </button>
              </>
            ) : (
              // State B: Logged In
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-white">
                    VJ
                  </div>
                  <span className="hidden sm:block text-gray-900">Valereo Jibril</span>
                  <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        onProfileClick();
                      }}
                      className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      Edit Profile
                    </button>
                    <hr className="my-2 border-gray-200" />
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        onSignOut();
                      }}
                      className="w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
