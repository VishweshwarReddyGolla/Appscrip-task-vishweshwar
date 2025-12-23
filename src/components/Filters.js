/**
 * Filters sidebar/drawer
 * Props:
 * - filters: string[]
 * - selected: Set<string>
 * - onToggle(filter)
 * - isOpen (for mobile drawer)
 * - onClose()
 */
import { useEffect, useState } from 'react';

export default function Filters({ filters = [], selected = new Set(), onToggle = () => {}, isOpen = false, onClose = () => {}, hidden = false }) {
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);

  useEffect(() => {
    function onResize(){ setIsMobile(window.innerWidth < 768); }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const ariaHidden = isMobile ? !isOpen : false;
  const hiddenClass = (!isMobile && hidden) ? 'hidden' : '';

  function handleToggle(f){
    onToggle(f);
    // on mobile close drawer after selecting a filter so results update and drawer dismisses
    if(isMobile){
      onClose();
    }
  }

  return (
    <aside className={`filters-sidebar ${isOpen ? 'open' : ''} ${hiddenClass}`} aria-hidden={ariaHidden || hidden}>
      <div className="filters-header">
        <h3>Filters</h3>
        <button className="filters-close" onClick={onClose} aria-label="Close filters">×</button>
      </div>

      <ul className="filters-list">
        {filters.map((f) => {
          const active = selected.has(f);
          return (
            <li key={f} className={`filter-item ${active ? 'active' : ''}`}>
              <button onClick={() => handleToggle(f)} aria-pressed={active}>
                {f}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
