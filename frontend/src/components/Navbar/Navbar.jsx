// import React, { useState } from 'react'
// import { Link } from 'react-router-dom';
// import { FaGripLines } from "react-icons/fa";
// import { useSelector } from 'react-redux';

// const Navbar = () => {
//   const [MobileNav, setMobileNav] = useState("hidden");

//     const Links = [
//         { title: "Home", link: "/" },
//         { title: "All Books", link: "/all-books" },
//         { title: "Cart", link: "/cart" },
//         { title: "Profile", link: "/profile" },
//        // { title: "Admin Profile", link: "/profile" },
//     ];

//     const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
//     //const role = useSelector((state) => state.auth.role);

//     if(isLoggedIn === false){
//       Links.splice(2,2);
//     }

//   return (
//     <>
//     <nav className='z-50 relative flex bg-zinc-800 text-white px-8 py-4 items-center justify-between'>
//         <Link to='/' className='flex items-center'>
//             <img 
//             className='h-10 me-4'
//             src="https://cdn-icons-png.flaticon.com/128/10433/10433049.png" alt="logo" />
//             <h1 className='text-2xl font-semibold'>Book Heaven</h1>
//             </Link>
//         <div className='nav-links-bookheaven block md:flex items-center gap-4'>
//           <div className='hidden md:flex gap-4'>
//               {Links.map((items, i)=>(
//                 <div className='flex items-center'>
//                 {items.title === "Profile" ?( 
//                 <Link 
//                 to={items.link}
//                 className='px-4 py- border border-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300'
//                 key={i}
//                 >
//                 {items.title}
//                 </Link>
//                ) :( 
//                <Link 
//                 to={items.link}
//                 className='hover:text-blue-500 transition-all duration-300' 
//                 key={i}
//                 >
//                 {items.title}{" "}
//                 </Link>)}
//                 </div>
//             ))}
//           </div>
//           {isLoggedIn === false && <div className='hidden md:flex gap-4'>
//             <Link to="/LogIn" 
//             className='px-4 py- border border-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300'>
//               SignIn
//             </Link>
//             <Link to="/SignUp"
//             className='px-4 py-1 bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300'>
//               SignUp
//             </Link>
//           </div>
//           }
//           <button className='block md:hidden text-white text-2xl hover:text-zinc-400'
//           onClick={()=>
//           MobileNav === 'hidden' 
//           ? setMobileNav('block') 
//           : setMobileNav('hidden')}>
//             <FaGripLines/>
//           </button>
//         </div>
//     </nav>
//     <div className={`${MobileNav} bg-zinc-800 h-screen absolute top-0 left-0 w-full z-40 flex flex-col items-center justify-center`}>
//       {Links.map((items, i)=>(
//                 <Link to={items.link}
//                 className={`${MobileNav} text-white text-4xl font-semibold mb-8 hover:text-blue-500 transition-all duration-300`} 
//                 key={i}
//                 onClick={()=>
//           MobileNav === 'hidden' 
//           ? setMobileNav('block') 
//           : setMobileNav('hidden')}
//                 >
//                   {items.title}
//                 </Link>
//           ))}
//           {isLoggedIn === false && <>
//             <Link to="/LogIn" 
//             className={`${MobileNav} px-8 mb-8 py-2 text-3xl font-semibold border border-blue-500 rounded text-white hover:bg-white hover:text-zinc-800 transition-all duration-300`}>
//               SignIn
//             </Link>
//             <Link to="/SignUp"
//             className={`${MobileNav} px-8 mb-8 py-2 text-3xl font-semibold bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300`}>
//               SignUp
//             </Link>
//             </>
//           }
//     </div>
//     </>
//   );
// };

// export default Navbar;


import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGripLines } from "react-icons/fa";
import { useSelector } from 'react-redux';

const Navbar = () => {
  const Links = [
    { title: "Home", link: "/" },
    { title: "All Books", link: "/all-books" },
    { title: "Cart", link: "/cart" },
    { title: "Profile", link: "/profile" },
    { title: "Admin Profile", link: "/profile" },
  ];

  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);
  if(isLoggedIn == false){
    Links.splice(2,2);
  }
  if(isLoggedIn == true && role === "user"){
    Links.splice(4,2);
  }
  if(isLoggedIn == true && role === "admin"){
    Links.splice(3,1);
  }
  const [MobileNav, setMobileNav] = useState("hidden");


  // If not logged in, remove Cart & Profile
  const visibleLinks = isLoggedIn ? Links : Links.slice(0, 2);

  return (
    <>
      <nav className='z-50 relative flex bg-zinc-800 text-white px-8 py-4 items-center justify-between'>
        <Link to='/' className='flex items-center'>
          <img
            className='h-10 me-4'
            src="https://cdn-icons-png.flaticon.com/128/10433/10433049.png"
            alt="logo"
          />
          <h1 className='text-2xl font-semibold'>Book Heaven</h1>
        </Link>

        <div className='nav-links-bookheaven block md:flex items-center gap-4'>
          <div className='hidden md:flex gap-4'>
            {visibleLinks.map((item) => (
              <div key={item.title} className='flex items-center'>
                <Link
                  to={item.link}
                  className={
                    item.title === "Profile" || item.title === "Admin Profile"
                      ? 'px-4 py-1 border border-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300'
                      : 'hover:text-blue-500 transition-all duration-300'
                  }
                >
                  {item.title}
                </Link>
              </div>
            ))}
          </div>

          {!isLoggedIn && (
            <div className='hidden md:flex gap-4'>
              <Link
                to="/LogIn"
                className='px-4 py-1 border border-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300'
              >
                SignIn
              </Link>
              <Link
                to="/SignUp"
                className='px-4 py-1 bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300'
              >
                SignUp
              </Link>
            </div>
          )}

          <button
            className='block md:hidden text-white text-2xl hover:text-zinc-400'
            onClick={() =>
              setMobileNav(MobileNav === 'hidden' ? 'block' : 'hidden')
            }
          >
            <FaGripLines />
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      <div className={`${MobileNav} bg-zinc-800 h-screen absolute top-0 left-0 w-full z-40 flex flex-col items-center justify-center`}>
        {visibleLinks.map((item) => (
          <Link
            key={item.title}
            to={item.link}
            className='text-white text-4xl font-semibold mb-8 hover:text-blue-500 transition-all duration-300'
            onClick={() => setMobileNav('hidden')}
          >
            {item.title}
          </Link>
        ))}

        {!isLoggedIn && (
          <>
            <Link
              to="/LogIn"
              className='px-8 mb-8 py-2 text-3xl font-semibold border border-blue-500 rounded text-white hover:bg-white hover:text-zinc-800 transition-all duration-300'
              onClick={() => setMobileNav('hidden')}
            >
              SignIn
            </Link>
            <Link
              to="/SignUp"
              className='px-8 mb-8 py-2 text-3xl font-semibold bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300'
              onClick={() => setMobileNav('hidden')}
            >
              SignUp
            </Link>
          </>
        )}
      </div>
    </>
  );
};

export default Navbar;

