import { useRef } from 'react';
import { HashLink } from 'react-router-hash-link';

export default function SectionNav({ path, sections }) {
  const disclosureRef = useRef(null);

  function navigate(section) {
    if (section.expandId) {
      const disclosure = document.getElementById(section.expandId);
      if (disclosure) disclosure.open = true;
    }
    if (disclosureRef.current) disclosureRef.current.open = false;
  }

  function renderLinks(items, parentExpandId) {
    return items.map(section => {
      const expandId = section.expandId || parentExpandId;
      return (
        <li className={section.children ? `t-section-nav-group${section.wideChildren ? ' t-section-nav-group-wide' : ''}` : undefined} key={section.id}>
          <HashLink to={`${path}#${section.id}`} onClick={() => navigate({...section, expandId})}>
            {section.title}
          </HashLink>
          {section.children && <ul className="t-section-nav-nested">{renderLinks(section.children, expandId)}</ul>}
        </li>
      );
    });
  }

  function renderColumns(items, key) {
    const midpoint = Math.ceil(items.length / 2);
    const columns = [items.slice(0, midpoint), items.slice(midpoint)];
    return (
      <div className="t-section-nav-columns" key={key}>
        {columns.map((column, index) => (
          <ul className="t-section-nav-links" key={`${key}-${index}`}>{renderLinks(column)}</ul>
        ))}
      </div>
    );
  }

  function renderSectionColumns(items) {
    const wideIndex = items.findIndex(section => section.wideChildren);
    if (wideIndex === -1) return renderColumns(items, 'sections');

    const before = items.slice(0, wideIndex);
    const wideGroup = items[wideIndex];
    const after = items.slice(wideIndex + 1);
    return (
      <>
        {before.length > 0 && renderColumns(before, 'before-wide-group')}
        <ul className="t-section-nav-wide-group">{renderLinks([wideGroup])}</ul>
        {after.length > 0 && renderColumns(after, 'after-wide-group')}
      </>
    );
  }

  return (
    <nav className="t-section-nav" aria-label="On this page">
      <details ref={disclosureRef}>
        <summary>
          <span>On this page</span>
          <span className="t-section-nav-hint">Jump to a section</span>
        </summary>
        {renderSectionColumns(sections)}
      </details>
    </nav>
  );
}
