import React, { useState, useRef, useEffect } from 'react';

interface FilterDropdownProps {
  title: string;
  options: string[];
  selectedItems: string[];
  onToggle: (item: string) => void;
  placeholder?: string;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  title,
  options,
  selectedItems,
  onToggle,
  placeholder = 'Выберите этапы'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className='flex flex-col items-start gap-5 relative'>
      <span className='text-black font-bold text-xl leading-[1.5] tracking-[-0.01em]'>
        {title}
      </span>
      <div ref={dropdownRef} className="relative w-full">
        <div className="border-2 border-dream-primary overflow-y-auto transition-all duration-300 ease-in-out rounded-[25px]">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className='flex items-center justify-between w-full py-1 px-4'
          >
            <span className={`flex-1 text-left truncate transition-colors duration-300 ${isOpen ? 'text-gray-500' : selectedItems.length > 0 ? '' : 'text-dream-primary'}`}>
              {isOpen 
                ? placeholder
                : selectedItems.length > 0 
                  ? selectedItems.join(', ')
                  : options.join(', ')
              }
            </span>
            <svg 
              width="36" 
              height="36" 
              viewBox="0 0 36 36" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className={`transition-transform duration-300 ease-in-out flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
            >
              <path d="M18.0009 19.757L25.4259 12.332L27.5469 14.453L18.0009 23.999L8.45488 14.453L10.5759 12.332L18.0009 19.757Z" fill="#169600"/>
            </svg>
          </button>
          <div className={`overflow-y-auto transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`} style={{ transition: 'max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}>
            <div className="pb-2">
              {options.map((option, index) => {
                const isChecked = selectedItems.includes(option);
                return (
                  <label
                    key={option}
                    className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 cursor-pointer transition-all duration-200 ease-in-out hover:scale-[1.02] active:scale-95"
                    style={{
                      animationDelay: isOpen ? `${index * 30}ms` : '0ms',
                      opacity: isOpen ? 1 : 0,
                      transform: isOpen ? 'translateX(0)' : 'translateX(-10px)',
                      transition: 'opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggle(option)}
                      className="sr-only"
                    />
                    <div>
                      <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ease-in-out ${
                        isChecked
                          ? 'bg-dream-primary border-dream-primary scale-110'
                          : 'bg-white border-dream-primary scale-100'
                      }`}>
                        {isChecked && (
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <span className='text-dream-primary'>{option}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterDropdown;

