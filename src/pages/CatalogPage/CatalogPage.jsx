import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCampers } from '../../redux/campersOps';
import { selectCampers, selectLoading, selectError } from '../../redux/campersSlice';
import { selectFilters } from '../../redux/filtersSlice';

import CamperCard from '../../components/CamperCard/CamperCard';
import SearchFilters from '../../components/SearchFilters/SearchFilters';

import css from './CatalogPage.module.css';

const CatalogPage = () => {
  const dispatch = useDispatch();
  const campers = useSelector(selectCampers);
  const filters = useSelector(selectFilters);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    dispatch(fetchCampers());
  }, [dispatch]);

  const equipmentString = filters.equipment.join(',');

  useEffect(() => {
    if (visibleCount !== 4) {
      setVisibleCount(4);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.location, filters.form, equipmentString]); 

  const filteredCampers = campers.filter((camper) => {
    if (filters.location && !camper.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false;
    }
    if (filters.form && camper.form !== filters.form) {
      return false;
    }
    const hasAllEquipment = filters.equipment.every((feature) => {
      if (feature === 'automatic') {
        return camper.transmission === 'automatic';
      }
      return camper[feature] === true;
    });
    if (!hasAllEquipment) return false;
    return true;
  });

  const visibleCampers = filteredCampers.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '20px 64px', display: 'flex', gap: '64px' }}>
      
      <SearchFilters />

      <div style={{ flexGrow: 1, minWidth: 0 }}>
        
        {loading && <p>Loading campers...</p>}
        {error && <p>Error: {error}</p>}
        
        {visibleCampers.length > 0 ? (
          <>
            {visibleCampers.map((camper) => (
              <CamperCard key={camper.id} data={camper} />
            ))}

            {visibleCount < filteredCampers.length && (
              <button onClick={handleLoadMore} className={css.loadMoreBtn}>
                Load more
              </button>
            )}
          </>
        ) : (
          !loading && <p style={{textAlign: 'center', fontSize: '20px', marginTop: '20px'}}>No campers found with these criteria.</p>
        )}

      </div>
    </div>
  );
};

export default CatalogPage;