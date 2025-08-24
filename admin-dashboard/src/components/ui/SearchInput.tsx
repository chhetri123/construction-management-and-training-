import React, { useRef, useEffect, useState } from "react";
import { styled, InputBase, Box, CircularProgress } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { IconButton } from "@mui/material";

// Styled components from the existing Search.tsx
const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  "&:hover": {
    backgroundColor: "none",
  },
  marginLeft: 0,
  padding: "3px 10px",
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  top: "50",
  left: 5,
  transform: "translate(10px, 12px)",
  color: theme.palette.text.primary,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  padding: theme.spacing(1, 1, 1, 0),
  paddingLeft: `calc(1em + ${theme.spacing(4)})`,
  paddingRight: theme.spacing(4),
}));

interface SearchInputProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onSearch?: (value: string) => void;
  isLoading?: boolean;
  debounceMs?: number;
  className?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  placeholder = "Search...",
  value,
  onChange,
  onSearch,
  isLoading = false,
  debounceMs = 300,
  className,
}) => {
  const [localValue, setLocalValue] = useState(value);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const onSearchRef = useRef(onSearch);

  // Keep the ref updated without causing re-renders
  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  // Sync local value with prop value when it changes externally
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Debounced search effect
  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      if (onSearchRef.current && localValue !== value) {
        onSearchRef.current(localValue);
      }
    }, debounceMs);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [localValue, debounceMs, value]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    setLocalValue(newValue);
    onChange(newValue);
  };

  const handleClear = () => {
    setLocalValue("");
    onChange("");
    if (onSearchRef.current) {
      onSearchRef.current("");
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && onSearchRef.current) {
      // Clear any pending debounce and search immediately
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      onSearchRef.current(localValue);
    }
  };

  return (
    <Search className={className}>
      <SearchIconWrapper>
        <SearchIcon />
      </SearchIconWrapper>
      <StyledInputBase
        placeholder={placeholder}
        value={localValue}
        onChange={handleChange}
        onKeyPress={handleKeyPress}
        inputProps={{ "aria-label": "search" }}
      />
      <Box
        sx={{
          position: "absolute",
          right: 8,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          alignItems: "center",
        }}
      >
        {isLoading ? (
          <CircularProgress size={20} />
        ) : localValue ? (
          <IconButton size="small" onClick={handleClear} sx={{ padding: 0.5 }}>
            <ClearIcon
              fontSize="small"
              sx={{
                color: "#818181",
              }}
            />
          </IconButton>
        ) : null}
      </Box>
    </Search>
  );
};

export default SearchInput;
