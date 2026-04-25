import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FiChevronDown, FiPlus, FiLoader } from 'react-icons/fi';

export default function OpenErpSelect({
  label,
  options,
  value,
  onChange,
  onCreateNew,
  placeholder = 'Select...',
  isLoading = false,
  allowNull = false,
  nullLabel = '-- None --',
  className = '',
  triggerClassName = '',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [dropdownCoords, setDropdownCoords] = useState({});

  const containerRef = useRef(null);
  const dropdownRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value);
  const listOptions = allowNull ? options.filter((o) => o.value != null) : options;

  const toggleDropdown = () => {
    if (!isOpen && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setDropdownCoords({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width,
      });
    }
    setIsOpen(!isOpen);
  };

  // ĐÃ SỬA: Chỉ giữ lại logic Click Outside, xóa bỏ hoàn toàn handleScroll
  useEffect(() => {
    function handleClickOutside(e) {
      if (
        containerRef.current && !containerRef.current.contains(e.target) &&
        dropdownRef.current && !dropdownRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  const handleCreateClick = async () => {
    const newName = prompt('Enter a name:');
    if (!newName?.trim()) return;

    setIsCreating(true);
    try {
      const newItem = await onCreateNew(newName.trim());
      if (newItem) {
        onChange(newItem.value);
        setIsOpen(false);
      }
    } finally {
      setIsCreating(false);
    }
  };

  const dropdownMenu = isOpen ? (
    <div
      ref={dropdownRef}
      style={{
        position: 'absolute',
        top: `${dropdownCoords.top}px`,
        left: `${dropdownCoords.left}px`,
        width: `${dropdownCoords.width}px`,
        zIndex: 999999,
      }}
      className="mt-1 bg-[#18181b] border border-white/10 rounded-lg shadow-2xl animate-in fade-in zoom-in-95 duration-100"
    >
      <div className="max-h-48 overflow-y-auto custom-scrollbar">
        {allowNull && (
          <button
            type="button"
            onClick={() => handleSelect(null)}
            className={`w-full text-left px-4 py-2 text-sm hover:bg-white/5 transition-colors ${
              value === null ? 'bg-pink-500/20 text-pink-300' : 'text-zinc-400'
            }`}
          >
            {nullLabel}
          </button>
        )}

        {listOptions.length > 0 ? (
          listOptions.map((opt) => (
            <button
              type="button"
              key={String(opt.value)}
              onClick={() => handleSelect(opt.value)}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-white/5 transition-colors ${
                value === opt.value ? 'bg-pink-500/20 text-pink-300' : 'text-zinc-300'
              }`}
            >
              {opt.label}
            </button>
          ))
        ) : (
          <div className="px-4 py-3 text-center text-xs text-zinc-500">No options</div>
        )}
      </div>

      {onCreateNew && (
        <button
          type="button"
          onClick={handleCreateClick}
          disabled={isCreating || isLoading}
          className="w-full px-4 py-2.5 border-t border-white/5 hover:bg-white/5 transition-colors flex items-center justify-center gap-2 text-sm text-pink-400 hover:text-pink-300"
        >
          {isCreating || isLoading ? (
            <>
              <FiLoader className="animate-spin" /> Creating...
            </>
          ) : (
            <>
              <FiPlus /> Create new
            </>
          )}
        </button>
      )}
    </div>
  ) : null;

  return (
    <div ref={containerRef} className={`relative w-full ${className}`.trim()}>
      {label && (
        <label className="block text-sm font-medium text-zinc-300 mb-2">{label}</label>
      )}

      <button
        type="button"
        onClick={toggleDropdown}
        className={`w-full h-10 px-3 bg-[#09090b] border border-white/10 rounded-lg text-left flex items-center justify-between gap-2 hover:border-white/20 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all text-sm text-zinc-300 min-w-0 ${triggerClassName}`.trim()}
      >
        <span className={`truncate min-w-0 ${selectedOption ? 'text-white' : 'text-zinc-500'}`}>
          {selectedOption?.label || placeholder}
        </span>
        <FiChevronDown className={`shrink-0 transition-transform text-zinc-400 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {createPortal(dropdownMenu, document.body)}
    </div>
  );
}