import { ReactNode, useId, useState } from 'react';
import Icon, { IconName } from '@/assets/icons';

// region Interfaces
export interface AXAccordionProps {
  propsHeader: ReactNode;
  propsHeaderActions?: ReactNode;
  propsBody: ReactNode;
  propsFooter?: ReactNode;
  propsDefaultOpen?: boolean;
  propsOpen?: boolean;
  propsOnToggle?: (isOpen: boolean) => void;
  propsIconPosition?: 'left' | 'right' | 'both';
  propsExpandIcon?: IconName;
  propsCollapseIcon?: IconName;
  propsRotateIcon?: boolean;
  propsSize?: 'sm' | 'md' | 'lg';
  propsUnmountOnCollapse?: boolean;
  propsDisabled?: boolean;
  propsClassName?: string;
  propsHeaderClassName?: string;
  propsBodyClassName?: string;
  propsFooterClassName?: string;
}

// region Main Component
export function AXAccordion({
  propsHeader,
  propsHeaderActions,
  propsBody,
  propsFooter,
  propsDefaultOpen = false,
  propsOpen,
  propsOnToggle,
  propsIconPosition = 'right',
  propsExpandIcon = 'chevron-down',
  propsCollapseIcon,
  propsRotateIcon = true,
  propsSize = 'md',
  propsUnmountOnCollapse = false,
  propsDisabled = false,
  propsClassName = '',
  propsHeaderClassName = '',
  propsBodyClassName = '',
  propsFooterClassName = '',
}: AXAccordionProps) {
  const id = useId();
  const headerId = `${id}-header`;
  const panelId = `${id}-panel`;

  const [internalOpen, setInternalOpen] = useState<boolean>(propsDefaultOpen);
  const isControlled = propsOpen !== undefined;
  const isOpen = isControlled ? propsOpen : internalOpen;

  function handleToggle() {
    if (propsDisabled) return;
    const nextOpen = !isOpen;
    if (!isControlled) setInternalOpen(nextOpen);
    propsOnToggle?.(nextOpen);
  }

  const iconName = isOpen && propsCollapseIcon ? propsCollapseIcon : propsExpandIcon;
  const shouldRotate = propsRotateIcon && !propsCollapseIcon && isOpen;
  const showLeftIcon = propsIconPosition === 'left' || propsIconPosition === 'both';
  const showRightIcon = propsIconPosition === 'right' || propsIconPosition === 'both';

  function renderIconButton(side: 'left' | 'right') {
    return (
      <button
        type="button"
        className={`ax-accordion-icon-btn ax-accordion-icon-btn-${side}`}
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? 'Collapse section' : 'Expand section'}
        disabled={propsDisabled}
        onClick={handleToggle}
      >
        <span className={`ax-accordion-icon ${shouldRotate ? 'ax-accordion-icon-rotated' : ''}`.trim()}>
          <Icon name={iconName} size={propsSize === 'sm' ? 14 : 16} />
        </span>
      </button>
    );
  }

  const rootClasses = [
    'ax-accordion',
    `ax-accordion-${propsSize}`,
    isOpen ? 'ax-accordion-open' : '',
    propsClassName,
  ]
    .filter(Boolean)
    .join(' ');

  const headerClasses = [
    'ax-accordion-header',
    propsHeaderActions ? 'ax-accordion-header-with-actions' : '',
    propsHeaderClassName,
  ]
    .filter(Boolean)
    .join(' ');

  const shouldRenderContent = !propsUnmountOnCollapse || isOpen;

  return (
    <div className={rootClasses}>
      <div className={headerClasses}>
        {showLeftIcon && renderIconButton('left')}

        <button
          type="button"
          id={headerId}
          className="ax-accordion-trigger"
          aria-expanded={isOpen}
          aria-controls={panelId}
          disabled={propsDisabled}
          onClick={handleToggle}
        >
          <div className="ax-accordion-header-content">{propsHeader}</div>
        </button>

        {propsHeaderActions && (
          <div className="ax-accordion-header-actions" onClick={(e) => e.stopPropagation()}>
            {propsHeaderActions}
          </div>
        )}

        {showRightIcon && renderIconButton('right')}
      </div>

      {shouldRenderContent && (
        <div
          className={`ax-accordion-collapse ${!propsUnmountOnCollapse && !isOpen ? 'ax-accordion-collapse-closed' : ''}`.trim()}
          aria-hidden={!propsUnmountOnCollapse && !isOpen}
        >
          <div className="ax-accordion-collapse-inner">
            <div id={panelId} role="region" aria-labelledby={headerId} className={`ax-accordion-body ${propsBodyClassName}`.trim()}>
              {propsBody}
            </div>
            {propsFooter && (
              <div className={`ax-accordion-footer ${propsFooterClassName}`.trim()}>{propsFooter}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AXAccordion;
