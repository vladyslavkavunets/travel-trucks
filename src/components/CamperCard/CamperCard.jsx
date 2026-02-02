import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite, selectFavorites } from '../../redux/favoritesSlice';
import { FaStar, FaMapMarkerAlt, FaRegHeart, FaHeart } from 'react-icons/fa';
import { BsWind, BsDiagram3, BsCupHot, BsFuelPump } from 'react-icons/bs';
import { TbMicrowave, TbFridge, TbGasStation } from 'react-icons/tb'; 
import { MdTv } from 'react-icons/md';
import { LuShowerHead } from "react-icons/lu";

import css from './CamperCard.module.css';

const CamperCard = ({ data }) => {
  const dispatch = useDispatch();
  const favorites = useSelector(selectFavorites);

  const isFavorite = favorites.includes(data.id);

  const handleFavoriteClick = () => {
    dispatch(toggleFavorite(data.id));
  };

  return (
    <div className={css.card}>
      <div className={css.imageThumb}>
         {data.gallery?.[0]?.original && (
          <img src={data.gallery[0].original} alt={data.name} className={css.image} />
         )}
      </div>

      <div className={css.content}>
        <div className={css.header}>
          <h2 className={css.title}>{data.name}</h2>
          
          <div className={css.priceWrapper}>
            <span className={css.price}>€{data.price?.toFixed(2)}</span>
            
            <button onClick={handleFavoriteClick} className={css.heartBtn}>
              {isFavorite ? (
                <FaHeart color="#E44848" size={24} />
              ) : (
                <FaRegHeart color="#101828" size={24} />
              )}
            </button>
          </div>
        </div>

        <div className={css.subHeader}>
            <div className={css.rating}>
              <FaStar color="#FFC531" />
              <span>{data.rating} ({data.reviews?.length} Reviews)</span>
            </div>
            <div className={css.location}>
              <FaMapMarkerAlt />
              <span>{data.location}</span>
            </div>
        </div>
        
        <p className={css.description}>{data.description}</p>
        
        <ul className={css.features}>
            <li className={css.featureBadge}><BsDiagram3 size={20}/> {data.transmission}</li>
            <li className={css.featureBadge}><BsFuelPump size={20}/> {data.engine}</li>
            {data.AC && <li className={css.featureBadge}><BsWind size={20}/> AC</li>}
            {data.kitchen && <li className={css.featureBadge}><BsCupHot size={20}/> Kitchen</li>}
            {data.TV && <li className={css.featureBadge}><MdTv size={20}/> TV</li>}
            {data.bathroom && <li className={css.featureBadge}><LuShowerHead size={20}/> Bathroom</li>}
        </ul>
        
        <Link to={`/catalog/${data.id}`} className={css.showMoreBtn}>
          Show more
        </Link>
      </div>
    </div>
  );
};

export default CamperCard;