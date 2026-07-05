import {
  ToggleButton,      
  ToggleButtonGroup, 
} from "@mui/material";

import type { IFilterStatus, IFilterBarProps } from "../../../types/task";

const FilterBar = ({
  filter,           
  onFilterChange,   
}: IFilterBarProps) => {

  const handleChange = (
    _: React.MouseEvent<HTMLElement>, 
    newFilter: IFilterStatus | null    
  ) => {
    if (newFilter !== null) {
      onFilterChange(newFilter); 
    }
  };

  return (
    <ToggleButtonGroup
      value={filter}          
      exclusive               
      onChange={handleChange} 
      sx={{ mt: 3 }}          
    >
      <ToggleButton value="Semua">
        Semua
      </ToggleButton>

      <ToggleButton value="Aktif">
        Aktif
      </ToggleButton>

      <ToggleButton value="Selesai">
        Selesai
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default FilterBar;