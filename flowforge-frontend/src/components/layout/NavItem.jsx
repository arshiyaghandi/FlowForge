import React from 'react';
import { NavLink } from 'react-router-dom';

/**
 * Reusable navigation item component with accessibility enhancements.
 * - Provides proper ARIA role and label.
 * - Handles focus-visible styling for keyboard users.
 * - Shows tooltip when sidebar is collapsed.
 */
export default function NavItem({ to, Icon, label, isActive, collapsed }) {
  return (
    <div className="tooltip-wrap">
      <NavLink
        to={to}
        className={`nav-item ${isActive ? 'active' : ''}`}
        aria-current={isActive ? 'page' : undefined}
        tabIndex={0}
      >
        <Icon size={17} aria-hidden="true" />
        {!collapsed && <span>{label}</span>}
        {isActive && <div className="nav-active-bar" />}
      </NavLink>
      {collapsed && <span className="tooltip" role="tooltip">{label}</span>}
    </div>
  );
}
