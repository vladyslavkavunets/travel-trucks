import { useState } from 'react';
import toast from 'react-hot-toast';
import css from './BookingForm.module.css';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    comment: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    
    if (name === 'name' && !value.trim()) {
      setErrors(prev => ({ ...prev, name: 'Name is required' }));
    }

    if (name === 'email') {
      if (!value.trim()) {
        setErrors(prev => ({ ...prev, email: 'Email is required' }));
      } else if (!/\S+@\S+\.\S+/.test(value)) {
        setErrors(prev => ({ ...prev, email: 'Invalid email address' }));
      }
    }

    if (name === 'date' && !value) {
      setErrors(prev => ({ ...prev, date: 'Booking date is required' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    
    if (!formData.date) {
      newErrors.date = 'Booking date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    console.log('Form Submitted:', formData);
    
    toast.success('Booking request sent successfully!');
    
    setFormData({
      name: '',
      email: '',
      date: '',
      comment: ''
    });
  };

  return (
    <form className={css.container} onSubmit={handleSubmit} noValidate>
      <div>
        <h3 className={css.title}>Book your campervan now</h3>
        <p className={css.subtitle}>Stay connected! We are always ready to help you.</p>
      </div>

      <div>
        <input
          type="text"
          name="name"
          placeholder="Name*"
          className={errors.name ? css.inputError : css.input}
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.name && <p className={css.errorText}>{errors.name}</p>}
      </div>

      <div>
        <input
          type="email"
          name="email"
          placeholder="Email*"
          className={errors.email ? css.inputError : css.input}
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.email && <p className={css.errorText}>{errors.email}</p>}
      </div>

      <div className={css.dateInputWrapper}>
        <input
            type="date"
            name="date"
            placeholder="Booking date*"
            className={errors.date ? css.inputError : css.input}
            value={formData.date}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ color: formData.date ? '#101828' : 'rgba(16, 24, 40, 0.6)' }}
        />
        {errors.date && <p className={css.errorText}>{errors.date}</p>}
      </div>

      <textarea
        name="comment"
        placeholder="Comment"
        className={css.textarea}
        value={formData.comment}
        onChange={handleChange}
      ></textarea>

      <button type="submit" className={css.button}>
        Send
      </button>
    </form>
  );
};

export default BookingForm;