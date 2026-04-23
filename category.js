const rawApiData = [
  {
    "productId": 16,
    "name": "Wireless Earbuds",
    "category": "Electronics",
    "price": 29.99,
    "rating": 4.6,
    "stock": 75,
    "image": "https://images.unsplash.com/photo-1585386959984-a41552231693"
  },
  {
    "productId": 17,
    "name": "Smartphone Stand",
    "category": "Electronics",
    "price": 9.99,
    "rating": 4.3,
    "stock": 140,
    "image": "https://images.unsplash.com/photo-1580910051074-3eb694886505"
  },
  {
    "productId": 18,
    "name": "Gaming Keyboard",
    "category": "Electronics",
    "price": 45.99,
    "rating": 4.7,
    "stock": 60,
    "image": "https://images.unsplash.com/photo-1595044426077-d36d9236d54a"
  },
  {
    "productId": 19,
    "name": "Office Chair",
    "category": "Furniture",
    "price": 89.99,
    "rating": 4.5,
    "stock": 30,
    "image": "https://images.unsplash.com/photo-1580480055273-228ff5388ef8"
  },
  {
    "productId": 20,
    "name": "Wooden Coffee Table",
    "category": "Furniture",
    "price": 120.00,
    "rating": 4.4,
    "stock": 20,
    "image": "https://images.unsplash.com/photo-1519710164239-da123dc03ef4"
  },
  {
    "productId": 21,
    "name": "Running Shoes",
    "category": "Fashion",
    "price": 38.50,
    "rating": 4.6,
    "stock": 80,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    "productId": 22,
    "name": "Leather Wallet",
    "category": "Fashion",
    "price": 14.99,
    "rating": 4.5,
    "stock": 110,
    "image": "https://images.unsplash.com/photo-1627123424574-724758594e93"
  },
  {
    "productId": 23,
    "name": "Sunglasses",
    "category": "Fashion",
    "price": 12.99,
    "rating": 4.2,
    "stock": 95,
    "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
  },
  {
    "productId": 24,
    "name": "Chef Knife Set",
    "category": "Kitchen",
    "price": 24.99,
    "rating": 4.7,
    "stock": 50,
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b"
  },
  {
    "productId": 25,
    "name": "Coffee Maker",
    "category": "Kitchen",
    "price": 39.99,
    "rating": 4.6,
    "stock": 45,
    "image": "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5"
  },
  {
    "productId": 26,
    "name": "Non-Stick Pot Set",
    "category": "Kitchen",
    "price": 55.00,
    "rating": 4.4,
    "stock": 35,
    "image": "https://images.unsplash.com/photo-1586201375761-83865001e31c"
  },
  {
    "productId": 27,
    "name": "Organic Green Tea",
    "category": "Food",
    "price": 5.99,
    "rating": 4.8,
    "stock": 200,
    "image": "https://images.unsplash.com/photo-1505576399279-565b52d4ac71"
  },
  {
    "productId": 28,
    "name": "Protein Bar Pack",
    "category": "Food",
    "price": 7.99,
    "rating": 4.3,
    "stock": 160,
    "image": "https://images.unsplash.com/photo-1613145992730-7d7a8a0c1a19"
  },
  {
    "productId": 29,
    "name": "Fresh Fruit Basket",
    "category": "Food",
    "price": 15.99,
    "rating": 4.9,
    "stock": 90,
    "image": "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"
  },
  {
    "productId": 30,
    "name": "Tarot Mystical Deck",
    "category": "Tarot Cards",
    "price": 13.99,
    "rating": 4.7,
    "stock": 70,
    "image": "https://images.unsplash.com/photo-1611078489935-0cb964de46d6"
  },
  {
    "productId": 31,
    "name": "LED Strip Lights",
    "category": "Electronics",
    "price": 11.99,
    "rating": 4.5,
    "stock": 130,
    "image": "https://images.unsplash.com/photo-1607082349566-187342175e2f"
  },
  {
    "productId": 32,
    "name": "Backpack Travel Bag",
    "category": "Fashion",
    "price": 27.99,
    "rating": 4.6,
    "stock": 85,
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
  },
  {
    "productId": 33,
    "name": "Wall Clock Modern",
    "category": "Furniture",
    "price": 19.99,
    "rating": 4.4,
    "stock": 60,
    "image": "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad"
  },
  {
    "productId": 34,
    "name": "Air Fryer",
    "category": "Kitchen",
    "price": 49.99,
    "rating": 4.7,
    "stock": 40,
    "image": "https://images.unsplash.com/photo-1604908177223-464c12f1c0c8"
  },
  {
    "productId": 35,
    "name": "Chocolate Cake",
    "category": "Food",
    "price": 9.99,
    "rating": 4.8,
    "stock": 100,
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
  },
  {
    "productId": 36,
    "name": "Wireless Charger",
    "category": "Electronics",
    "price": 18.99,
    "rating": 4.5,
    "stock": 120,
    "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0"
  },
  {
    "productId": 37,
    "name": "Men's Jacket",
    "category": "Fashion",
    "price": 59.99,
    "rating": 4.6,
    "stock": 50,
    "image": "https://images.unsplash.com/photo-1520975958225-36fce1c8b6d6"
  },
  {
    "productId": 38,
    "name": "Desk Organizer",
    "category": "Furniture",
    "price": 10.99,
    "rating": 4.3,
    "stock": 110,
    "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3"
  },
  {
    "productId": 39,
    "name": "Tea Kettle",
    "category": "Kitchen",
    "price": 16.99,
    "rating": 4.4,
    "stock": 75,
    "image": "https://images.unsplash.com/photo-1523906630133-f6934a1ab2d5"
  },
  {
    "productId": 40,
    "name": "Smart Bulb",
    "category": "Electronics",
    "price": 8.99,
    "rating": 4.5,
    "stock": 150,
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c"
  },
  {
    "productId": 41,
    "name": "Women's Hand Cream",
    "category": "Fashion",
    "price": 6.49,
    "rating": 4.4,
    "stock": 180,
    "image": "https://images.unsplash.com/photo-1596464716127-f2a82984de30"
  },
  {
    "productId": 42,
    "name": "Fruit Juice Pack",
    "category": "Food",
    "price": 4.99,
    "rating": 4.6,
    "stock": 220,
    "image": "https://images.unsplash.com/photo-1551024601-bec78aea704b"
  },
  {
    "productId": 43,
    "name": "Tarot Crystal Set",
    "category": "Tarot Cards",
    "price": 19.99,
    "rating": 4.9,
    "stock": 40,
    "image": "https://images.unsplash.com/photo-1608889175670-4f1c4f3a0a6b"
  },
  {
    "productId": 44,
    "name": "Gaming Chair",
    "category": "Furniture",
    "price": 150.00,
    "rating": 4.8,
    "stock": 25,
    "image": "https://images.unsplash.com/photo-1616628182506-2a8c6b8b0b5d"
  },
  {
    "productId": 45,
    "name": "Portable Speaker",
    "category": "Electronics",
    "price": 22.99,
    "rating": 4.6,
    "stock": 95,
    "image": "https://images.unsplash.com/photo-1585386959984-a41552231693"
  }
]

const topElectronicProducts = rawApiData.
filter((product)=>product.category === "Electronics").
sort((a, b) => b.rating - a.rating).
slice(0,3).
map((item)=>{return { name: item.name }});

// console.log(topElectronicProducts);

 const topFoodItem=rawApiData.filter((product)=>product.category==="Food").sort((a,b)=>b.rating-a.rating).slice(0,3).map((item)=>({name: item.name}));
 

 console.log(topFoodItem);





