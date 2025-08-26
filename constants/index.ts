// constants/index.ts

import { PropertyProps } from "@/interfaces/index";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Luxury Apartment",
    rating: 4.8,
    address: { city: "Cape Town", country: "South Africa" },
    image: "/img1.jpg",
    description: "A stunning apartment with ocean views and modern finishes.",
    category: ["WiFi", "Pool", "Air Conditioning", "Kitchen"],
    price: 1200,
    reviews: [
      {
        name: "Alice",
        avatar: "/user1.png",
        rating: 5,
        comment: "Amazing stay! Highly recommend.",
      },
      {
        name: "John",
        avatar: "/user2.png",
        rating: 4,
        comment: "Very comfortable and clean.",
      },
    ],
  },
];
