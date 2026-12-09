
const restaurants = [
  {
    id: 1,
    name: "The Olive Garden",
    cuisine: "Italian",
    rating: 4.8,
    location: "Islamabad",
    price: "Rs. 2,500 for two",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
    description: "Enjoy authentic Italian food in a beautiful dining atmosphere.",
    menu: [
      { id: 1, name: "Margherita Pizza", price: 1200, category: "Pizza" },
      { id: 2, name: "Alfredo Pasta", price: 1400, category: "Pasta" },
      { id: 3, name: "Lasagna", price: 1600, category: "Pasta" },
      { id: 4, name: "Chocolate Cake", price: 600, category: "Desserts" }
    ]
  },
  {
    id: 2,
    name: "Urban Bites",
    cuisine: "Fast Food",
    rating: 4.6,
    location: "Rawalpindi",
    price: "Rs. 1,800 for two",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900",
    description: "A modern restaurant serving delicious burgers and fast food.",
    menu: [
      { id: 1, name: "Classic Burger", price: 850, category: "Burgers" },
      { id: 2, name: "Chicken Zinger", price: 950, category: "Burgers" },
      { id: 3, name: "Loaded Fries", price: 550, category: "Sides" },
      { id: 4, name: "Cold Coffee", price: 450, category: "Drinks" }
    ]
  },
  {
    id: 3,
    name: "Sakura House",
    cuisine: "Japanese",
    rating: 4.9,
    location: "Islamabad",
    price: "Rs. 3,000 for two",
    image: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=900",
    description: "Experience Japanese cuisine with fresh ingredients and elegant interiors.",
    menu: [
      { id: 1, name: "Chicken Sushi", price: 1500, category: "Sushi" },
      { id: 2, name: "Ramen Bowl", price: 1300, category: "Main Course" },
      { id: 3, name: "Tempura", price: 1100, category: "Sides" },
      { id: 4, name: "Green Tea", price: 350, category: "Drinks" }
    ]
  },
  {
    id: 4,
    name: "The Royal Dine",
    cuisine: "Pakistani",
    rating: 4.7,
    location: "Rawalpindi",
    price: "Rs. 2,000 for two",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900",
    description: "Traditional Pakistani flavors with a premium dining experience.",
    menu: [
      { id: 1, name: "Chicken Karahi", price: 1800, category: "Main Course" },
      { id: 2, name: "Chicken Biryani", price: 650, category: "Rice" },
      { id: 3, name: "Seekh Kebabs", price: 900, category: "BBQ" },
      { id: 4, name: "Kheer", price: 350, category: "Desserts" }
    ]
  },
  {
    id: 5,
    name: "Cafe Bloom",
    cuisine: "Cafe",
    rating: 4.5,
    location: "Islamabad",
    price: "Rs. 1,500 for two",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900",
    description: "A cozy cafe for coffee, desserts and relaxed conversations.",
    menu: [
      { id: 1, name: "Cappuccino", price: 550, category: "Drinks" },
      { id: 2, name: "Club Sandwich", price: 850, category: "Snacks" },
      { id: 3, name: "Brownie", price: 450, category: "Desserts" },
      { id: 4, name: "Pancakes", price: 750, category: "Breakfast" }
    ]
  },
  {
    id: 6,
    name: "Steak House",
    cuisine: "Continental",
    rating: 4.8,
    location: "Islamabad",
    price: "Rs. 3,500 for two",
    image: "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=900",
    description: "Premium steaks and continental dishes in an elegant setting.",
    menu: [
      { id: 1, name: "Grilled Steak", price: 2500, category: "Main Course" },
      { id: 2, name: "Chicken Parmesan", price: 1800, category: "Main Course" },
      { id: 3, name: "Garlic Bread", price: 500, category: "Sides" },
      { id: 4, name: "Lemonade", price: 350, category: "Drinks" }
    ]
  }
];

export default restaurants;
