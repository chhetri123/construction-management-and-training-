import React, { useState, useRef } from "react";
import {
  Menu,
  MenuItem,
  MenuList,
  Paper,
  Popper,
  ClickAwayListener,
  Grow,
  ListItemIcon,
  ListItemText,
  Divider,
  SxProps,
  Theme,
  Typography,
} from "@mui/material";
import { usePathname } from "next/navigation";
import Link from "next/link";

export interface SubMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  divider?: boolean;
  children?: SubMenuItem[];
}

interface SubMenuProps {
  items: SubMenuItem[];
  anchorEl?: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  placement?:
    | "bottom-start"
    | "bottom-end"
    | "top-start"
    | "top-end"
    | "right-start"
    | "left-start";
  sx?: SxProps<Theme>;
  minWidth?: number;
}

export default function SubMenu({
  items,
  anchorEl,
  open,
  onClose,
  placement = "bottom-start",
  sx = {},
  minWidth = 200,
}: SubMenuProps) {
  const pathname = usePathname();

  const handleItemClick = (item: SubMenuItem) => {
    if (item.onClick) {
      item.onClick();
    }
    if (!item.children) {
      onClose();
    }
  };

  const renderMenuItem = (item: SubMenuItem) => {
    const isActive = item.href && pathname === item.href;

    if (item.divider) {
      return <Divider key={`divider-${item.id}`} />;
    }

    const menuItem = (
      <MenuItem
        key={item.id}
        onClick={() => handleItemClick(item)}
        disabled={item.disabled}
        sx={{
          minHeight: 40,
          bgcolor: isActive ? "action.selected" : "transparent",
          "&:hover": {
            bgcolor: "action.hover",
          },
          ...sx,
        }}
      >
        {item.icon && (
          <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>
        )}
        <ListItemText
          primary={item.label}
          primaryTypographyProps={{
            fontSize: 14,
            fontWeight: isActive ? 600 : 400,
          }}
        />
      </MenuItem>
    );

    if (item.href) {
      return (
        <Link
          key={item.id}
          href={item.href}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          {menuItem}
        </Link>
      );
    }

    return menuItem;
  };

  if (anchorEl) {
    // Popper-based menu (for custom positioning)
    return (
      <Popper
        open={open}
        anchorEl={anchorEl}
        placement={placement}
        transition
        disablePortal
        sx={{ zIndex: 1300 }}
      >
        {({ TransitionProps }) => (
          <Grow {...TransitionProps} timeout={150}>
            <Paper
              elevation={8}
              sx={{
                minWidth,
                maxWidth: 320,
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                ...sx,
              }}
            >
              <ClickAwayListener onClickAway={onClose}>
                <MenuList dense sx={{ py: 1 }}>
                  {items.map(renderMenuItem)}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    );
  }

  // Standard Material-UI Menu
  return (
    <Menu
      open={open}
      onClose={onClose}
      anchorEl={anchorEl}
      transformOrigin={{ horizontal: "left", vertical: "top" }}
      anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
      PaperProps={{
        elevation: 8,
        sx: {
          minWidth,
          maxWidth: 320,
          borderRadius: 2,
          border: "1px solid",
          borderColor: "divider",
          ...sx,
        },
      }}
      MenuListProps={{
        dense: true,
        sx: { py: 1 },
      }}
    >
      {items.map(renderMenuItem)}
    </Menu>
  );
}

// Hook for managing submenu state
export function useSubMenu() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return {
    anchorEl,
    open,
    handleOpen,
    handleClose,
  };
}

// Dropdown button component that integrates with SubMenu
interface DropdownButtonProps {
  children: React.ReactNode;
  items: SubMenuItem[];
  variant?: "primary" | "secondary" | "text" | "outlined";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  className?: string;
}

export function DropdownButton({
  children,
  items,
  variant = "outlined",
  size = "medium",
  disabled = false,
  className = "",
}: DropdownButtonProps) {
  const { anchorEl, open, handleOpen, handleClose } = useSubMenu();

  return (
    <>
      <button
        onClick={handleOpen}
        disabled={disabled}
        className={className}
        style={{
          border: "1px solid #e0e0e0",
          borderRadius: "8px",
          padding: "8px 16px",
          background: "white",
          cursor: disabled ? "not-allowed" : "pointer",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        {children}
      </button>
      <SubMenu
        items={items}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      />
    </>
  );
}
