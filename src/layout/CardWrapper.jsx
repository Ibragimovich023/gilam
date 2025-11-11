import React from 'react'
import Card from '../components/card/Card';

const CardWrapper = () => {
  return (
    <div className='container'>
      <div className=" grid grid-cols-4 gap-10">
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  );
}

export default CardWrapper