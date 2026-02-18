import { FC, HTMLAttributes, useState, useRef, useEffect, ReactNode } from 'react';
import { cn } from './utils';

type DropdownMenuProps = {
  children: ReactNode;
};

type DropdownMenuContextType = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
};

const DropdownMenuContext = {
  isOpen: false,
  setIsOpen: () => {},
  triggerRef: { current: null },
} as DropdownMenuContextType;

export const DropdownMenu: FC<DropdownMenuProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={menuRef}>
      <DropdownMenuContextProvider
        value={{ isOpen, setIsOpen, triggerRef }}
      >
        {children}
      </DropdownMenuContextProvider>
    </div>
  );
};

const DropdownMenuContextProvider: FC<{
  value: DropdownMenuContextType;
  children: ReactNode;
}> = ({ value, children }) => {
  return (
    <DropdownMenuInternalContext.Provider value={value}>
      {children}
    </DropdownMenuInternalContext.Provider>
  );
};

import { createContext, useContext } from 'react';

const DropdownMenuInternalContext = createContext<DropdownMenuContextType>(
  DropdownMenuContext
);

const useDropdownMenu = () => useContext(DropdownMenuInternalContext);

type DropdownMenuTriggerProps = HTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
};

export const DropdownMenuTrigger: FC<DropdownMenuTriggerProps> = ({
  children,
  asChild,
  ...props
}) => {
  const { isOpen, setIsOpen, triggerRef } = useDropdownMenu();

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  if (asChild && children) {
    return (
      <span onClick={handleClick} ref={triggerRef as React.RefObject<HTMLSpanElement>}>
        {children}
      </span>
    );
  }

  return (
    <button ref={triggerRef} onClick={handleClick} {...props}>
      {children}
    </button>
  );
};

type DropdownMenuContentProps = HTMLAttributes<HTMLDivElement> & {
  align?: 'start' | 'center' | 'end';
};

export const DropdownMenuContent: FC<DropdownMenuContentProps> = ({
  className,
  align = 'center',
  children,
  ...props
}) => {
  const { isOpen } = useDropdownMenu();

  if (!isOpen) return null;

  const alignmentStyles = {
    start: 'left-0',
    center: 'left-1/2 -translate-x-1/2',
    end: 'right-0',
  };

  return (
    <div
      className={cn(
        'absolute z-50 min-w-[8rem] overflow-hidden rounded-md border bg-white p-1 shadow-md',
        'animate-in fade-in-0 zoom-in-95',
        alignmentStyles[align],
        'top-full mt-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

type DropdownMenuItemProps = HTMLAttributes<HTMLDivElement>;

export const DropdownMenuItem: FC<DropdownMenuItemProps> = ({
  className,
  ...props
}) => {
  const { setIsOpen } = useDropdownMenu();

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    props.onClick?.(e);
    setIsOpen(false);
  };

  return (
    <div
      className={cn(
        'relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5',
        'text-sm outline-none transition-colors hover:bg-gray-100 focus:bg-gray-100',
        className
      )}
      onClick={handleClick}
      {...props}
    />
  );
};
