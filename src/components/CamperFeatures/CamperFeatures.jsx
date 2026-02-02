import { BsWind, BsDiagram3, BsCupHot, BsFuelPump, BsDroplet, BsUiRadios } from 'react-icons/bs';
import { TbMicrowave, TbFridge, TbGasStation } from 'react-icons/tb'; 
import { MdTv } from 'react-icons/md';
import { LuShowerHead } from "react-icons/lu";
import css from './CamperFeatures.module.css';

const CamperFeatures = ({ camper }) => {
  
  const formatForm = (word) => {
    if (!word) return '';
    const withSpace = word.replace(/([A-Z])/g, ' $1').trim();
    return withSpace.charAt(0).toUpperCase() + withSpace.slice(1).toLowerCase();
  };

  const capitalize = (word) => {
    if (!word) return '';
    return word.charAt(0).toUpperCase() + word.slice(1);
  };

  return (
    <div className={css.container}>
      <ul className={css.badges}>
        <li className={css.badge}><BsDiagram3 size={20}/> {capitalize(camper.transmission)}</li>
        <li className={css.badge}><BsFuelPump size={20}/> {capitalize(camper.engine)}</li>
        {camper.AC && <li className={css.badge}><BsWind size={20}/> AC</li>}
        {camper.bathroom && <li className={css.badge}><LuShowerHead size={20}/> Bathroom</li>}
        {camper.kitchen && <li className={css.badge}><BsCupHot size={20}/> Kitchen</li>}
        {camper.TV && <li className={css.badge}><MdTv size={20}/> TV</li>}
        {camper.radio && <li className={css.badge}><BsUiRadios size={20}/> Radio</li>}
        {camper.refrigerator && <li className={css.badge}><TbFridge size={20}/> Refrigerator</li>}
        {camper.microwave && <li className={css.badge}><TbMicrowave size={20}/> Microwave</li>}
        {camper.gas && <li className={css.badge}><TbGasStation size={20}/> Gas</li>}
        {camper.water && <li className={css.badge}><BsDroplet size={20}/> Water</li>}
      </ul>

      <h3 className={css.detailsTitle}>Vehicle details</h3>
      
      <ul className={css.detailsList}>
        <li className={css.detailItem}>
          <span>Form</span>
          <span className={css.detailLabel}>{formatForm(camper.form)}</span>
        </li>
        <li className={css.detailItem}>
          <span>Length</span>
          <span>{camper.length}</span>
        </li>
        <li className={css.detailItem}>
          <span>Width</span>
          <span>{camper.width}</span>
        </li>
        <li className={css.detailItem}>
          <span>Height</span>
          <span>{camper.height}</span>
        </li>
        <li className={css.detailItem}>
          <span>Tank</span>
          <span>{camper.tank}</span>
        </li>
        <li className={css.detailItem}>
          <span>Consumption</span>
          <span>{camper.consumption}</span>
        </li>
      </ul>
    </div>
  );
};

export default CamperFeatures;