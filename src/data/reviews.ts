import { client } from "@/config/client";

export interface Review {
  id: number;
  name: string;
  date: string;
  rating: 5;
  text: string;
}

export const reviewsSummary = {
  totalReviews: 6,
  averageRating: 5.0,
  fiveStarPercentage: 100,
  googleReviewUrl: "#",
};

export const reviews: Review[] = [
  {
    id: 1,
    name: "Fiona Sheldrick",
    date: "2 months ago",
    rating: 5,
    text: "Abi and Aidan are great, they work hard, keep my garden looking spick and span, and are lovely to have around! I thoroughly recommend them!",
  },
  {
    id: 2,
    name: "Alan Warburton",
    date: "2 months ago",
    rating: 5,
    text: "Pleasant and competent. Willing to tackle almost anything requested, including lawns, flower beds, trees, shrubs and hedges.",
  },
  {
    id: 3,
    name: "Peter Gill",
    date: "2 months ago",
    rating: 5,
    text: "Very pleased with the service that Abi, and colleague, have provided. Very hardworking & diligent in all that they do.",
  },
  {
    id: 4,
    name: "Claire Chandler",
    date: "2 months ago",
    rating: 5,
    text: "Very reliable! They take good care of my garden, very hard working and very friendly, would highly recommend.",
  },
  {
    id: 5,
    name: "Marley Wadman",
    date: "2 months ago",
    rating: 5,
    text: "Absolutely amazing, best there is. Outstanding work. Couldn't recommend enough!",
  },
  {
    id: 6,
    name: "Priscilla Fan",
    date: "2 months ago",
    rating: 5,
    text: "A reliable gardener provides absolutely amazing service.",
  },
];
