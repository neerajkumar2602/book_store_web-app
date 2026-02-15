import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Loader from '../components/Loader/Loader';
import { FaCheck } from 'react-icons/fa';
import { IoOpenOutline } from 'react-icons/io5';
import { Link } from 'react-router-dom';
import SeeUserData from './SeeUserData';

const AllOrders = () => {
  const [allOrders, setAllOrders] = useState([]);
  const [values, setValues] = useState({ status: "" });
  const [options, setOptions] = useState(-1);
  const [userDiv, setuserDiv] = useState('hidden');
  const [userDivData, setuserDivData] = useState();

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-all-orders",
          { headers }
        );
        setAllOrders(response.data.data || []);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      }
    };
    fetchOrders();
  }, ); // Only fetch on mount

  const change = (e) => {
    const { value } = e.target;
    setValues({ status: value });
  };

  const submitChanges = async (i) => {
    const id = allOrders[i]._id;
    const updatedOrder = { ...allOrders[i], status: values.status };  // Optimistically update

    // Update UI first before making the API call for immediate feedback
    setAllOrders((prevOrders) => {
      const updatedOrders = [...prevOrders];
      updatedOrders[i] = updatedOrder;
      return updatedOrders;
    });

    try {
      const response = await axios.put(
        `http://localhost:1000/api/v1/update-status/${id}`,
        values,
        { headers }
      );
      alert(response.data.message);
    } catch (error) {
      console.error("Failed to update status:", error);
      // If the update failed, revert the optimistic change
      setAllOrders((prevOrders) => {
        const updatedOrders = [...prevOrders];
        updatedOrders[i] = { ...allOrders[i] }; // Revert back to original state
        return updatedOrders;
      });
    }
  };

  return (
    <>
      {!allOrders.length && (
        <div className='h-[100%] flex items-center justify-center'>
          <Loader />
        </div>
      )}

      {allOrders.length > 0 && (
        <div className='h-[100%] p-0 md:p-4 text-zinc-100'>
          <h1 className='text-3xl md:text-5xl font-semibold text-zinc-500 mb-8'>
            All Orders
          </h1>
          <div className='mt-4 bg-zinc-800 w-full rounded py-2 px-4 flex gap-2'>
            <div className='w-[3%] text-center'>Sr.</div>
            <div className='w-[22%]'>Books</div>
            <div className='w-[45%]'>Description</div>
            <div className='w-[9%]'>Price</div>
            <div className='w-[16%]'>Status</div>
            <div className='w-none md:w-[5%] hidden md:block'>Mode</div>
          </div>

          {allOrders.map((items, i) => (
            <div key={items._id} className='bg-zinc-800 w-full rounded py-2 px-4 flex gap-2 hover:bg-zinc-900 transition-all duration-300'>
              <div className='w-[3%] text-center'>{i + 1}</div>

              <div className='w-[40%] md:w-[22%]'>
                {items.book && (
                  <Link to={`/view-book-details/${items.book._id}`} className='hover:text-blue-300'>
                    {items.book.title}
                  </Link>
                )}
              </div>

              <div className='w-0 md:w-[45%] hidden md:block'>
                {items.book && items.book.desc && `${items.book.desc.slice(0, 50)} ...`}
              </div>

              <div className='w-[17%] md:w-[9%]'>
                ₹ {items.book ? items.book.price : "N/A"}
              </div>

              <div className='w-[30%] md:w-[16%]'>
                <button className='hover:scale-105 transition-all duration-300' onClick={() => setOptions(i)}>
                  <span className={
                    items.status === "Order placed" ? "text-blue-500" :
                    items.status === "Out for delivery" ? "text-yellow-500" :
                      items.status === "canceled" ? "text-red-500" :
                        "text-green-500"
                  }>
                    {items.status}
                  </span>
                </button>

                {options === i && (
                  <div className='flex mt-4'>
                    <select
                      name="status"
                      className='bg-gray-800'
                      onChange={change}
                      value={values.status}
                    >
                      {["Order placed", "Out for delivery", "Delivered", "canceled"].map((status, index) => (
                        <option value={status} key={index}>
                          {status}
                        </option>
                      ))}
                    </select>

                    <button
                      className='text-green-500 hover:text-pink-600 mx-2'
                      onClick={() => {
                        setOptions(-1);
                        submitChanges(i);
                      }}
                    >
                      <FaCheck />
                    </button>
                  </div>
                )}
              </div>

              <div className='w-[10%] md:w-[5%]'>
                <button
                  className='text-xl hover:text-orange-500'
                  onClick={() => {
                    // Placeholder functions
                    setuserDiv("fixed");
                    setuserDivData(items.user)
                  }}
                >
                  <IoOpenOutline />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {userDivData && (
        < SeeUserData
        userDivData={userDivData}
        userDiv={userDiv}
        setuserDiv={setuserDiv}
        />
      )}
    </>
  );
};

export default AllOrders;