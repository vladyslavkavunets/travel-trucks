import { FaStar } from 'react-icons/fa';
import css from './CamperReviews.module.css';

const CamperReviews = ({ reviews }) => {
  return (
    <div className={css.reviewsList}>
      {reviews.map((review, index) => (
        <div key={index} className={css.reviewItem}>
          <div className={css.header}>
            <div className={css.avatar}>
              {review.reviewer_name.charAt(0).toUpperCase()}
            </div>
            
            <div className={css.nameWrapper}>
              <p className={css.name}>{review.reviewer_name}</p>
              <div className={css.stars}>
                {[...Array(5)].map((_, i) => (
                   <FaStar 
                     key={i} 
                     color={i < review.reviewer_rating ? "#FFC531" : "#F2F4F7"} 
                   />
                ))}
              </div>
            </div>
          </div>
          <p className={css.text}>{review.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default CamperReviews;