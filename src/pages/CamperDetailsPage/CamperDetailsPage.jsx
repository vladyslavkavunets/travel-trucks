import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCamperById } from '../../redux/campersOps';
import { selectCamperDetails, selectLoading, selectError } from '../../redux/campersSlice';

import CamperFeatures from '../../components/CamperFeatures/CamperFeatures';
import BookingForm from '../../components/BookingForm/BookingForm';
import CamperReviews from '../../components/CamperReviews/CamperReviews';

import { FaStar, FaMapMarkerAlt } from 'react-icons/fa';
import css from './CamperDetailsPage.module.css';

const CamperDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const camper = useSelector(selectCamperDetails);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);
  
  const [activeTab, setActiveTab] = useState('features');

  useEffect(() => {
    dispatch(fetchCamperById(id));
  }, [dispatch, id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!camper) return null;

  return (
    <div className={css.pageContainer}>
      <div className={css.header}>
        <h2 className={css.title}>{camper.name}</h2>
        <div className={css.subHeader}>
          <div className={css.rating}>
            <FaStar color="#FFC531" />
            <span style={{textDecoration: 'underline'}}>{camper.rating} ({camper.reviews?.length} Reviews)</span>
          </div>
          <div className={css.location}>
            <FaMapMarkerAlt />
            <span>{camper.location}</span>
          </div>
        </div>
        <p className={css.price}>€{camper.price?.toFixed(2)}</p>
      </div>

      <div className={css.gallery}>
        {camper.gallery?.map((img, index) => (
          <div key={index} className={css.imageWrapper}>
            <img src={img.original} alt={camper.name} className={css.image} />
          </div>
        ))}
      </div>

      <p className={css.description}>{camper.description}</p>

      <div className={css.tabs}>
        <button 
          className={`${css.tabButton} ${activeTab === 'features' ? css.active : ''}`}
          onClick={() => setActiveTab('features')}
        >
          Features
        </button>
        <button 
          className={`${css.tabButton} ${activeTab === 'reviews' ? css.active : ''}`}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews
        </button>
      </div>

      <div className={css.bottomContent}>
        
        <div className={css.leftColumn}>
          {activeTab === 'features' ? (
            <CamperFeatures camper={camper} />
          ) : (
             camper.reviews && <CamperReviews reviews={camper.reviews} /> 
          )}
        </div>

        <div className={css.rightColumn}>
          <BookingForm />
        </div>

      </div>
    </div>
  );
};

export default CamperDetailsPage;