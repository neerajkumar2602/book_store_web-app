import React, {useEffect,useState} from 'react';
import Axios from 'axios';
import BookCard from '../BookCard/BookCard';
import Loader from '../Loader/Loader';

const RecentlyAdded =() => {
  const [Data, SetData] = useState();
  useEffect(() => {
    const Fetch = async ()=> {
      const Response = await Axios.get("http://localhost:1000/api/v1/get-recent-books");
      SetData(Response.data.data);
    };
    Fetch();
  }, []);
  return (
     <div className='mt-8 px-4'>
        <h4 className='text-3xl text-yellow-100'>Recently added books</h4>
        {!Data &&( 
        <div className='flex items-center justify-center my-8'>
          <Loader/> {" "}
        </div>
        )}
      <div className='my-8 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-8'>
        {Data && Data.map((items,i)=> (
        <div key={i}>
          <BookCard data={items}/>{""}
          </div> 
        ))}
      </div>
    </div>
  )
}

export default RecentlyAdded;