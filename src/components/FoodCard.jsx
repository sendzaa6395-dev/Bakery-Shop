import React from 'react';

function FoodCard(props) {
  return (
    <div className="food-card">
      <img src={props.image} alt={props.name} />
      <div className="food-content">
        <h2>{props.name}</h2>
        <p>🍰 ประเภท: {props.type}</p>
        <p>💵 ราคา: {props.price} บาท</p>
      </div>
    </div>
  );
}

export default FoodCard;