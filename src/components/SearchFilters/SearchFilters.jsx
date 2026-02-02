import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { changeFilters } from '../../redux/filtersSlice';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { BsWind, BsDiagram3, BsCupHot, BsGrid1X2, BsGrid, BsGrid3X3Gap } from 'react-icons/bs';
import { MdTv } from 'react-icons/md';
import { LuShowerHead } from "react-icons/lu";

import css from './SearchFilters.module.css';

const SearchFilters = () => {
  const dispatch = useDispatch();

  const [location, setLocation] = useState('');
  const [form, setForm] = useState('');
  const [equipment, setEquipment] = useState({
    AC: false,
    automatic: false,
    kitchen: false,
    TV: false,
    bathroom: false,
  });

  const handleEquipmentChange = (evt) => {
    const { name, checked } = evt.target;
    setEquipment((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSearch = () => {
    const activeEquipment = Object.keys(equipment).filter((key) => equipment[key]);

    dispatch(changeFilters({
      location,
      form,
      equipment: activeEquipment
    }));
  };

  const equipmentOptions = [
    { name: 'AC', icon: BsWind, label: 'AC' },
    { name: 'automatic', icon: BsDiagram3, label: 'Automatic' },
    { name: 'kitchen', icon: BsCupHot, label: 'Kitchen' },
    { name: 'TV', icon: MdTv, label: 'TV' },
    { name: 'bathroom', icon: LuShowerHead, label: 'Bathroom' },
  ];

  const typeOptions = [
    { value: 'panelTruck', icon: BsGrid1X2, label: 'Van' },
    { value: 'fullyIntegrated', icon: BsGrid, label: 'Fully Integrated' },
    { value: 'alcove', icon: BsGrid3X3Gap, label: 'Alcove' },
  ];

  return (
    <aside className={css.sidebar}>
      
      <div className={css.inputWrapper}>
        <label className={css.label}>Location</label>
        <div style={{ position: 'relative' }}>
            <FaMapMarkerAlt className={css.inputIcon} />
            <input 
              type="text" 
              placeholder="Kyiv, Ukraine" 
              className={css.input}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
        </div>
      </div>

      <p className={css.filterTitle}>Filters</p>

      <h3 className={css.groupTitle}>Vehicle equipment</h3>
      <div className={css.filterList}>
        {equipmentOptions.map((option) => {
          const Icon = option.icon;
          return (
            <label key={option.name} className={css.filterItem}>
              <input 
                type="checkbox" 
                name={option.name}
                checked={equipment[option.name]}
                onChange={handleEquipmentChange}
                className={css.realCheckbox} 
              />
              <div className={css.fakeCheckbox}>
                <Icon size={32} className={css.fakeCheckboxIcon} />
                <span className={css.fakeCheckboxText}>{option.label}</span>
              </div>
            </label>
          );
        })}
      </div>

      <h3 className={css.groupTitle}>Vehicle type</h3>
      <div className={css.filterList}>
        {typeOptions.map((option) => {
          const Icon = option.icon;
          return (
            <label key={option.value} className={css.filterItem}>
              <input 
                type="radio" 
                name="form" 
                value={option.value} 
                checked={form === option.value}
                onChange={(e) => setForm(e.target.value)}
                className={css.realCheckbox} 
              />
              <div className={css.fakeCheckbox}>
                <Icon size={32} className={css.fakeCheckboxIcon} />
                <span className={css.fakeCheckboxText}>{option.label}</span>
              </div>
            </label>
          );
        })}
      </div>

      <button onClick={handleSearch} className={css.searchBtn}>Search</button>
    </aside>
  );
};

export default SearchFilters;