import { IMG_URL } from "../utils/constants";
const Res_card = (props) => {
  const { resData } = props;
  return (
    <div
      className="m-4 p-4 w-[250px] rounded-lg hover:bg-gray-400"
    >
      {/* <h3>{props.resData.id}</h3>
      <h4>{props.resData.restaurant_name}</h4>
      <h4>{props.resData.cuisine}</h4>
      <h4>{props.resData.email}</h4>
      <h4>{props.resData.phone}</h4>
      <h4>{props.resData.price_range}</h4>
      <h4>{props.resData.rating} stars</h4> */}
      <img
        className="rounded-xl"
        src={IMG_URL + resData.info.cloudinaryImageId}
      />
      <h4 className="py-4">
        <strong>Restaurant Name: </strong>
        {resData.info.name}
      </h4>
      <h4>
        {" "}
        <strong>Cuisine : </strong>
        {resData.info.cuisines.join(", ")}
      </h4>
      <h4 className="py-2">
        <strong>Price :</strong> {resData.info.costForTwo}
      </h4>
      <h4>
        <strong>Rating : </strong>
        {resData.info.avgRating} stars
      </h4>
      {/* <h4><strong>Country : </strong>{resData.country}</h4> */}
    </div>
  );
};

// Higher order components

export const withPromotedLabel = (Res_card)=>{
  return (props)=>{
    return (
      <div>
        <label className="absolute bg-black text-white m-2 p-2 rounded-lg">Promoted</label>
        <Res_card {...props}></Res_card>
      </div>
    )
  }
}
export default Res_card;
