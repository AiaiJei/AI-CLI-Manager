import { createPortal } from 'react-dom';
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export type SelectOption = { value: string; label: string };
type SelectProps = { value: string; options: SelectOption[]; onChange: (value: string) => void; ariaLabel: string; className?: string };

export function Select({ value, options, onChange, ariaLabel, className = '' }: SelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() => Math.max(0, options.findIndex(option => option.value === value)));
  const [position, setPosition] = useState({ left: 0, top: 0, width: 0, maxHeight: 280 });
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const selected = options.find(option => option.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const maxHeight = Math.min(280, window.innerHeight - 24);
    const height = Math.min(options.length * 40 + 8, maxHeight);
    const placeBelow = window.innerHeight - rect.bottom >= height || rect.top < height;
    setPosition({ left: Math.max(8, Math.min(rect.left, window.innerWidth - rect.width - 8)), top: placeBelow ? rect.bottom + 5 : rect.top - height - 5, width: rect.width, maxHeight });
    setActiveIndex(Math.max(0, options.findIndex(option => option.value === value)));
  }, [open, options.length, value]);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); triggerRef.current?.focus(); }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => { document.removeEventListener('pointerdown', closeOutside); document.removeEventListener('keydown', closeOnEscape); };
  }, [open]);

  const moveActive = (direction: number) => {
    if (!options.length) return;
    setActiveIndex(index => (index + direction + options.length) % options.length);
  };
  const selectActive = () => {
    const option = options[activeIndex];
    if (!option) return;
    onChange(option.value);
    setOpen(false);
  };
  const handleTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) setOpen(true);
      else moveActive(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (open) selectActive();
      else setOpen(true);
    }
  };

  return <div className={`custom-select ${className}`} ref={rootRef}>
    <button ref={triggerRef} type="button" className="select-trigger" role="combobox" aria-label={ariaLabel} aria-expanded={open} aria-haspopup="listbox" aria-controls={open ? `select-list-${ariaLabel.replace(/[^a-z0-9]/gi, '-')}` : undefined} aria-activedescendant={open ? `select-option-${ariaLabel.replace(/[^a-z0-9]/gi, '-')}-${activeIndex}` : undefined} disabled={options.length === 0} onClick={() => setOpen(current => !current)} onKeyDown={handleTriggerKeyDown}>
      <span>{selected?.label ?? ''}</span><ChevronDown size={16} aria-hidden="true"/>
    </button>
    {open && createPortal(<div id={`select-list-${ariaLabel.replace(/[^a-z0-9]/gi, '-')}`} ref={menuRef} className="select-menu" role="listbox" aria-label={ariaLabel} style={{ left: position.left, top: position.top, width: position.width, maxHeight: position.maxHeight }} onKeyDown={(event: ReactKeyboardEvent<HTMLDivElement>) => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); moveActive(event.key === 'ArrowDown' ? 1 : -1); } else if (event.key === 'Enter') { event.preventDefault(); selectActive(); } }}>
      {options.map((option, index) => <button key={option.value} id={`select-option-${ariaLabel.replace(/[^a-z0-9]/gi, '-')}-${index}`} type="button" role="option" aria-selected={option.value === value} className={`select-option ${index === activeIndex ? 'active' : ''}`} onMouseEnter={() => setActiveIndex(index)} onClick={() => { onChange(option.value); setOpen(false); }}><span>{option.label}</span>{option.value === value && <Check size={15}/>}</button>)}
    </div>, document.body)}
  </div>;
}
