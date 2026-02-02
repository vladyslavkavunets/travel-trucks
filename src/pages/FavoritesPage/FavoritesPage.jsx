import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCampers } from '../../redux/campersOps';
import { selectCampers } from '../../redux/campersSlice';
import { selectFavorites } from '../../redux/favoritesSlice';
import CamperCard from '../../components/CamperCard/CamperCard';

const FavoritesPage = () => {
  const dispatch = useDispatch();
  const campers = useSelector(selectCampers);
  const favorites = useSelector(selectFavorites);

  useEffect(() => {
    dispatch(fetchCampers());
  }, [dispatch]);

  const favoriteCampers = campers.filter(camper => favorites.includes(camper.id));

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '40px 64px' }}>
      <h2 style={{ marginBottom: '32px', fontSize: '32px', fontWeight: '600' }}>My Favorites</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {favoriteCampers.length > 0 ? (
          favoriteCampers.map(camper => (
            <CamperCard key={camper.id} data={camper} />
          ))
        ) : (
          <p style={{ fontSize: '20px', color: '#475467' }}>
            No favorites yet. Go to the Catalog and add some!
          </p>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;