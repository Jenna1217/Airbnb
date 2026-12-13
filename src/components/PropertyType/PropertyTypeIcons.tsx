import type { ImgHTMLAttributes } from "react";
import houseIcon from "./assets/house.svg";
import apartmentIcon from "./assets/apartment.svg";
import guesthouseIcon from "./assets/guesthouse.svg";
import hotelIcon from "./assets/hotel.svg";

export function PropertyTypeHouseIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <img src={houseIcon} alt="" width={32} height={30} {...props} />;
}

export function PropertyTypeApartmentIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <img src={apartmentIcon} alt="" width={32} height={32} {...props} />;
}

export function PropertyTypeGuesthouseIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <img src={guesthouseIcon} alt="" width={32} height={32} {...props} />;
}

export function PropertyTypeHotelIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <img src={hotelIcon} alt="" width={32} height={32} {...props} />;
}
