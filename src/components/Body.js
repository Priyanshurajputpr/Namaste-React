import Res_card, { withPromotedLabel } from "./Restaurants";
import { useState } from "react";
import { useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Body = () => {
  // Creating local State Variable using hooks  and filter function to create top rated restaurants.
  const [listOfRestaurants, setlistOfRestaurants] = useState([]);
  const [searchText, setsearchText] = useState("");
  const [filteredRestaurant, setfilteredRestaurant] = useState([]);

  console.log(listOfRestaurants);

  const RestaurantCardPromoted = withPromotedLabel(Res_card);

  // const arr = useState(resList);
  // const [listOfRestaurants, setlistOfRestaurants] = arr;

  //This is array destructuring

  // AS soon as you call the setListOfRestaurants the react will find out the diff and updates the UI

  //Usage of useEffect

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.624480699999999&page_type=DESKTOP_WEB_LISTING",
    );
    const json = await data.json();
    console.log(json);
    setlistOfRestaurants(
      // optional chaining
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants,
    );
    //from live api
    setfilteredRestaurant(
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants,
    );
  };

  //This is conditional rendering = rendering on the basis of condition.
  // if(listOfRestaurants.length === 0){
  // return <h2>Loading....</h2>;
  // }
  // this is spinner
  // <Shimmer></Shimmer>
  // }
  // showing this type of spinner is not a good way.so we will use Shimmer UI

  const onlineStatus = useOnlineStatus();

  if (onlineStatus === false)
    return (
      <h1>
        Looks like you are offline !!! Please check your internet connection...
      </h1>
    );

  return listOfRestaurants.length === 0 ? (
    <Shimmer></Shimmer>
  ) : (
    <div className="body">
      <div className="filter flex items-center">
        <div className="search m-4 p-4">
          <input
            type="text"
            className="border border-solid border-black"
            value={searchText}
            onChange={(e) => {
              setsearchText(e.target.value);
            }}
          />
          <button
            className=" px-4 py-2  bg-green-100 m-4 rounded-2xl"
            onClick={() => {
              //  console.log(searchText);
              const filteredRestaurant = listOfRestaurants.filter(
                (restaurant) =>
                  restaurant.info.name
                    .toLowerCase()
                    .includes(searchText.toLowerCase()),
              );
              setfilteredRestaurant(filteredRestaurant);
            }}
          >
            Search
          </button>
        </div>
        <div className=" m-4 p-4 flex items-center">
          <button
            className="px-4 bg-gray-100"
            onClick={() => {
              const filteredList = listOfRestaurants.filter(
                (restaurant) => restaurant.info.avgRating > 4,
              );
              setfilteredRestaurant(filteredList);
            }}
          >
            Top Rated Restaurants
          </button>
        </div>
      </div>

      <div className="flex flex-wrap">
        {filteredRestaurant.map((restaurant) => (
          <Link
            key={restaurant.info.id}
            to={"/restaurants/" + restaurant.info.id}
          >
            {restaurant.info.id ? (
              <RestaurantCardPromoted
                resData={restaurant}
              ></RestaurantCardPromoted>
            ) : (
              <Res_card resData={restaurant} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};
export default Body;
