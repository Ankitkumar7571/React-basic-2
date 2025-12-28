import React from 'react';
import './App.css';
import Product from './components/Product';

const App =()=> { 
  const ProductItems=[
    { id:'p1',
      title:'Nirma',
      amount: 100,
      date: new Date(2021,8,10),
    },
    {
      id:'p2',
      title:'sirf Excel',
      amount: 200,
      date: new Date(2021,2,2)
    },

    {
      id:'p3',
      title:'Tide',
      amount: 180,
      date: new Date(2021,12,28)
    },
    {
      id:'p4',
      title:'While',
      amount: 150,
      date: new Date(2021,2,2)
    },
  ]
  return (
    <div>
    <Product items={ProductItems}/>
   
    </div>
    
  );
}

export default App;
