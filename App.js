import React, {lazy,Suspense} from "react";
import ReactDOM from "react-dom/client";
import Header from "./src/components/Header";
import Body from "./src/components/Body";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import About from "./src/components/About";
import Contact from "./src/components/Contact";
import Error from "./src/components/Error";
import RestaurantMenu from "./src/components/RestaurantMenu";
import Shimmer from "./src/components/Shimmer";



// const fetchData = async () => {
//   const data = await fetch("https://world.openfoodfacts.org/api/v0/product/737628064502.json");
//   const json = await data.json();
//   console.log(json);
// };

// useEffect(() => {
//   fetchData();
// }, []);

//  const data = ()=> {

//   const fetchData = async () => {
//     const data = await fetch(
//       "https://world.openfoodfacts.org/api/v0/product/737628064502.json"
//     );
//     const json = await data.json();
//     console.log(json);
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

// }
// jsxheading is React Element => which is end of the day is javascript object
// const jsxheading = <h1 id="heading">Namaste React from JSX </h1>
// console.log(jsxheading);
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(jsxheading);

// React Element
// const element = <h1 className="element">This is the react element</h1>

// component composition

// const Title = ()=>(
//   <h1 className="head">Namaste</h1>
// );

// const HeadingComponent = ()=>(
//   <div id="container">
//   {element}
//   <Title />
//   <HeadingComponent2 />
//     <h1 className="heading">Namaste from Functional component !</h1>
//   </div>
// );

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(<HeadingComponent />);

// const HeadingComponent2 = ()=>{
//   return  <h1 className="heading">Namaste from Functional component !</h1>
// }

// ({resName,cuisine}) can also be written on the place of props


const Grocery = lazy(()=>  import("./src/components/Grocery"));

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Outlet></Outlet>
    </div>
  );
};


const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout></AppLayout>,
    children: [
      {
        path: "/",
        element:<Body></Body>
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      // {
      //   path:"/grocery",
      //   element:<Suspense fallback={<Shimmer></Shimmer>}><Grocery /></Suspense>
      // },
      
      {
        path:"/restaurants/:resId",// this means that resID is dynamiclly fetching the restaurants
        element:<RestaurantMenu></RestaurantMenu>
      },
    ],
    errorElement: <Error></Error>,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter}></RouterProvider>);
