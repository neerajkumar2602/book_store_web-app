import axios from 'axios';
import React, { useEffect } from 'react';
import { useState } from 'react';
import BookCard from "../BookCard/BookCard";

const Favourites = () => {
  const [FavouriteBooks, setFavouriteBooks] = useState();
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };
  useEffect(() => {
    const fetch = async() => {
      const response = await axios.get(
        "http://localhost:1000/api/v1/get-favourite-books",
        { headers }
      );
      setFavouriteBooks(response.data.data);
      
    };
    fetch();
  }, [FavouriteBooks]);
  
  return (
    <>
    {FavouriteBooks && FavouriteBooks.length === 0 &&
      <div className='text-5xl font-semibold w- full h-[95%] text-zinc-50t0 flex flex-col   items-center justify-center'>
        No Favourite Books
        <img src="./star.png" alt="star" className='h-[20vh] my-8' />
      </div>}

      <div className='grid grid-cols-4 gap-4'>
      {FavouriteBooks && 
      FavouriteBooks.map((items, i) =>
      <div key={i}>
      <BookCard data={items} favourite={true}/>
      </div>
    )}
    </div>
    </>
    
  );
};

export default Favourites;