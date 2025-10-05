import React from "react";
import {
  Typography,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Box
} from "@mui/material";
import { styled } from "@mui/material/styles";

// 🎨 Styled Slider
const StyledSlider = styled(Slider)(({ theme }) => ({
  color: "#6366f1",
  height: 6,
  "& .MuiSlider-thumb": {
    height: 20,
    width: 20,
    backgroundColor: "#fff",
    border: "3px solid currentColor",
    "&:hover": {
      boxShadow: "0 0 0 8px rgba(99, 102, 241, 0.16)",
    },
  },
  "& .MuiSlider-valueLabel": {
    backgroundColor: "#6366f1",
    borderRadius: "12px",
    padding: "4px 12px",
    fontWeight: 600,
    "&:before": {
      display: "none",
    },
  },
  "& .MuiSlider-track": {
    height: 6,
  },
  "& .MuiSlider-rail": {
    height: 6,
    opacity: 0.3,
    backgroundColor: "#d1d5db",
  },
}));

// 🎨 Styled FormControl
const StyledFormControl = styled(FormControl)(({ theme }) => ({
  marginBottom: "24px",
  "& .MuiInputLabel-root": {
    color: "#6b7280",
    fontWeight: 500,
    transition: "all 0.2s ease",
    "&.Mui-focused": {
      color: "#6366f1",
    },
    "&.MuiInputLabel-shrink": {
      transform: "translate(14px, -9px) scale(0.85)",
      backgroundColor: "#ffffff",
      padding: "0 4px",
      marginLeft: "-4px",
    },
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#f9fafb",
    transition: "all 0.3s ease",
    "& fieldset": {
      borderColor: "#e5e7eb",
      borderWidth: 2,
    },
    "&:hover fieldset": {
      borderColor: "#6366f1",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#6366f1",
      boxShadow: "0 0 0 2px rgba(99, 102, 241, 0.2)",
    },
  },
  "& .MuiSelect-select": {
    padding: "14px 16px",
    fontWeight: 500,
    color: "#111827",
    backgroundColor: "#f9fafb",
  },
}));

// 🎨 Styled MenuItem
const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
  padding: "10px 16px",
  "&:hover": {
    backgroundColor: "#f3f4f6",
  },
  "&.Mui-selected": {
    backgroundColor: "#eef2ff !important",
    color: "#6366f1",
    fontWeight: 600,
  },
}));

// 🚗 Filter Sidebar Component
const FilterSidebar = ({ filters, availableModels, availableBrands, handleFilterChange, handleSliderChange }) => {
  return (
    <Box
      sx={{
        width: "220px",
        p: 3,
        borderRight: "1px solid #e5e7eb",
        position: "sticky",
        top: 0,
        height: "100vh",
        overflowY: "auto",
        bgcolor: "#ffffff",
        boxShadow: "4px 0 15px -5px rgba(0,0,0,0.05)",
      }}
    >
      <Typography
        variant="h5"
        sx={{
          color: "#111827",
          fontWeight: 700,
          mb: 2,
          letterSpacing: "-0.5px",
          display: "flex",
          alignItems: "center",
          "&:before": {
            content: '""',
            display: "inline-block",
            width: "4px",
            height: "24px",
            backgroundColor: "#6366f1",
            borderRadius: "2px",
            marginRight: "12px",
          }
        }}
      >
        Filter Cars
      </Typography>

      <Divider sx={{ mb: 3, borderColor: "#e5e7eb" }} />

      {/* Price Slider */}
      <Typography
        variant="subtitle2"
        sx={{
          color: "#374151",
          fontWeight: 600,
          mb: 1.5,
          fontSize: "0.875rem",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        Price Range (₹)
      </Typography>
      <StyledSlider
        value={filters.price}
        onChange={(e, val) => handleSliderChange("price", val)}
        min={50000}
        max={10000000}
        step={50000}
        valueLabelDisplay="auto"
        sx={{ mb: 4 }}
      />

      {/* Model */}
      <StyledFormControl fullWidth>
        <InputLabel>Model</InputLabel>
        <Select name="model" value={filters.model} onChange={handleFilterChange}>
          <StyledMenuItem value="">Any Model</StyledMenuItem>
          {availableModels.map((model) => (
            <StyledMenuItem key={model} value={model}>{model}</StyledMenuItem>
          ))}
        </Select>
      </StyledFormControl>

      {/* Brand */}
      <StyledFormControl fullWidth>
        <InputLabel>Brand</InputLabel>
        <Select name="brand" value={filters.brand} onChange={handleFilterChange}>
          <StyledMenuItem value="">Any Brand</StyledMenuItem>
          {availableBrands.map((brand) => (
            <StyledMenuItem key={brand} value={brand}>
              {brand}
            </StyledMenuItem>
          ))}
        </Select>
      </StyledFormControl>

      {/* Year */}
      <StyledFormControl fullWidth>
        <InputLabel>Year</InputLabel>
        <Select name="year" value={filters.year} onChange={handleFilterChange}>
          <StyledMenuItem value="">Any Year</StyledMenuItem>
          {Array.from({ length: 18 }, (_, i) => {
            const year = new Date().getFullYear() - 17 + i;
            return (
              <StyledMenuItem key={year} value={year}>
                {year} and above
              </StyledMenuItem>
            );
          })}
        </Select>
      </StyledFormControl>

      {/* Transmission */}
      <StyledFormControl fullWidth>
        <InputLabel>Transmission</InputLabel>
        <Select name="transmission" value={filters.transmission} onChange={handleFilterChange}>
          <StyledMenuItem value="">Any Transmission</StyledMenuItem>
          <StyledMenuItem value="Manual">Manual</StyledMenuItem>
          <StyledMenuItem value="Automatic">Automatic</StyledMenuItem>
        </Select>
      </StyledFormControl>

      {/* Fuel */}
      <StyledFormControl fullWidth>
        <InputLabel>Fuel Type</InputLabel>
        <Select name="fuel" value={filters.fuel} onChange={handleFilterChange}>
          <StyledMenuItem value="">Any Fuel Type</StyledMenuItem>
          <StyledMenuItem value="Petrol">Petrol</StyledMenuItem>
          <StyledMenuItem value="Diesel">Diesel</StyledMenuItem>
          <StyledMenuItem value="Electric">Electric</StyledMenuItem>
          <StyledMenuItem value="CNG">CNG</StyledMenuItem>
        </Select>
      </StyledFormControl>

      {/* Ownership */}
      <StyledFormControl fullWidth>
        <InputLabel>Ownership</InputLabel>
        <Select name="ownership" value={filters.ownership} onChange={handleFilterChange}>
          <StyledMenuItem value="">Any Ownership</StyledMenuItem>
          <StyledMenuItem value="First">First</StyledMenuItem>
          <StyledMenuItem value="Second">Second</StyledMenuItem>
          <StyledMenuItem value="Third">Third</StyledMenuItem>
          <StyledMenuItem value="Fourth">Fourth</StyledMenuItem>
        </Select>
      </StyledFormControl>

      {/* Kilometers */}
      <Typography
        variant="subtitle2"
        sx={{
          color: "#374151",
          fontWeight: 600,
          mb: 1.5,
          fontSize: "0.875rem",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        Kilometers Driven
      </Typography>
      <StyledSlider
        value={filters.kilometers}

        onChange={(e, val) => handleSliderChange("kilometers", val)}
        min={0}
        max={400000}
        step={5000}
        valueLabelDisplay="auto"
        sx={{ mb: 2 }}
      />
    </Box>
  );
};

export default FilterSidebar;
