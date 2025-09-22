const products = [
  // Fashion Category
  {
    id: 'p1',
    name: 'Classic T-Shirt',
    price: 499,
    description: 'Comfortable cotton t-shirt, multiple sizes available.',
    image: 'https://bambians.com/cdn/shop/files/UntitledSession4918.jpg?v=1725348607&width=1780',
    category: 'fashion'
  },
  {
    id: 'p2',
    name: 'Slim Jeans',
    price: 1199,
    description: 'Stylish slim fit jeans, stretchable and durable.',
    image: 'https://tse1.explicit.bing.net/th/id/OIP.mMI2qbaUCb-eTKsOhLNrjwHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'fashion'
  },
  {
    id: 'p3',
    name: 'Sneakers',
    price: 2499,
    description: 'Everyday sneakers with great cushioning.',
    image: 'https://academy.scene7.com/is/image/academy/20904465?$pdp-mobile-gallery-ng$',
    category: 'fashion'
  },
  {
    id: 'p4',
    name: 'Leather Wallet',
    price: 799,
    description: 'Minimal leather wallet with card slots.',
    image: 'https://cdn.shopify.com/s/files/1/0575/7177/products/no38-personalized-minimalist-hanmade-leather-wallet-brown_2048x.jpg?v=1569079857',
    category: 'fashion'
  },
  {
    id: 'p5',
    name: 'Summer Dress',
    price: 899,
    description: 'Elegant summer dress perfect for any occasion.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.SBCdpH3SRU9Mj5w1vYnaJAHaLG?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'fashion'
  },
  {
    id: 'p6',
    name: 'Running Shoes',
    price: 3299,
    description: 'High-performance running shoes with advanced cushioning.',
    image: 'https://media.gq.com/photos/63eba1b2275d2fef78a425c2/16:9/w_2560%2Cc_limit/nike-running-shoes-streakfly-invincible.jpg',
    category: 'fashion'
  },

  // Electronics Category
  {
    id: 'p7',
    name: 'Wireless Headphones',
    price: 1999,
    description: 'Premium wireless headphones with noise cancellation.',
    image: 'https://cdn.pixabay.com/photo/2023/05/27/08/20/headphones-8021022_640.jpg',
    category: 'electronics'
  },
  {
    id: 'p8',
    name: 'Smartphone',
    price: 15999,
    description: 'Latest smartphone with advanced features.',
    image: 'https://www.mobigyaan.com/wp-content/uploads/2023/09/POCO-M6-Pro-5G-India-Features.jpg',
    category: 'electronics'
  },
  {
    id: 'p9',
    name: 'Laptop',
    price: 45999,
    description: 'Powerful laptop for work and gaming.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.vlFa-l4vPvIFmW2xufXCIAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'electronics'
  },
  {
    id: 'p10',
    name: 'Bluetooth Speaker',
    price: 2999,
    description: 'Portable Bluetooth speaker with excellent sound quality.',
    image: 'https://www.slashgear.com/img/gallery/10-major-bluetooth-speaker-brands-ranked-worst-to-best/l-intro-1684351042.jpg',
    category: 'electronics'
  },

  // Accessories Category
  {
    id: 'p11',
    name: 'Watch',
    price: 5999,
    description: 'Elegant wristwatch with leather strap.',
    image: 'https://img.freepik.com/premium-photo/elegant-wristwatch-with-leather-strap-dark-background-showcasing-luxury-timeless-style_1056572-23131.jpg',
    category: 'accessories'
  },
  {
    id: 'p12',
    name: 'Sunglasses',
    price: 1299,
    description: 'Stylish sunglasses with UV protection.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.JH4uQxbeaiN-ncHDgGn9ggHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'accessories'
  },
  {
    id: 'p13',
    name: 'Backpack',
    price: 2499,
    description: 'Durable backpack perfect for daily use.',
    image: 'https://m.media-amazon.com/images/I/61vEv3XKWZL._AC_SL1500_.jpg',
    category: 'accessories'
  },

  // Shoes Category
  {
    id: 'p14',
    name: 'Casual Sneakers',
    price: 1999,
    description: 'Comfortable sneakers for everyday wear.',
    image: 'https://rukminim1.flixcart.com/image/1408/1408/shoe/s/z/x/7-642833-nike-8-original-imadykhgqgsyna8g.jpeg?q=90',
    category: 'shoes'
    
  },

  // Beauty Category
  {
    id: 'p15',
    name: 'Lipstick',
    price: 499,
    description: 'Long-lasting matte lipstick.',
    image: 'https://i5.walmartimages.com/seo/CozyQx-Cheap-Rose-Mist-Lipstick-Set-Easy-To-Color-Long-Lasting-Matte-Lipstick-Beauty_35dd6037-6135-4f9d-85b2-126b3a04d1db.0ff4f36d42f8ec95ca386a06005810d4.jpeg',
    category: 'beauty'
  },

  // Sports Category
  {
    id: 'p16',
    name: 'Football',
    price: 799,
    description: 'Durable football for outdoor games.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.CeHy_BX3dFLO7Fe0WH1ZoQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'sports'
  },

  // Home Decor Category
  {
    id: 'p17',
    name: 'Table Lamp',
    price: 1299,
    description: 'Modern table lamp for home decor.',
    image: 'https://tse4.mm.bing.net/th/id/OIP.vrsA591shqRAmdIvCjpnWwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'home-decor'
  },

  // Books Category
  {
    id: 'p18',
    name: 'The Alchemist',
    price: 299,
    description: 'Famous novel by Paulo Coelho.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.1LG1YGGjR6E9uQhMGdTkYwHaGH?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'books'
  },

  // Toys Category
  {
    id: 'p19',
    name: 'Teddy Bear',
    price: 699,
    description: 'Soft and cuddly teddy bear.',
    image: 'https://tse4.mm.bing.net/th/id/OIP.0ycWzWNi1wcKAC7ex84-1wHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'toys'
  },

  // Groceries Category
  {
    id: 'p20',
    name: 'Organic Rice',
    price: 799,
    description: '5kg pack of organic basmati rice.',
    image: 'https://tse3.mm.bing.net/th/id/OIP.fBIbndYKvxXsXQy50fybQwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'groceries'
  },

  // Jewellery Category
  {
    id: 'p21',
    name: 'Gold Ring',
    price: 9999,
    description: 'Beautiful 18k gold-plated ring.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.GbF6_18fFEdAcs8NdAghJQHaH5?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'jewellery'
  },

  // Kitchen Category
  {
    id: 'p22',
    name: 'Mixer Grinder',
    price: 3499,
    description: 'Powerful mixer grinder with 3 jars.',
    image: 'https://th.bing.com/th/id/OIP.x8JUGaUW2cv5AfHBk16eXgHaIi?w=116&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    category: 'kitchen'
  },

  // Health Category
  {
    id: 'p23',
    name: 'Protein Powder',
    price: 1999,
    description: 'High-quality whey protein supplement.',
    image: 'https://tse3.mm.bing.net/th/id/OIP.Rv9JHDB-r-FNSq_FooeQWQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'health'
  },

  // Gaming Category
  {
    id: 'p24',
    name: 'Gaming Console',
    price: 39999,
    description: 'Next-gen gaming console with 4K support.',
    image: 'https://tse3.mm.bing.net/th/id/OIP.uIx11yRucXs9-1-M6k8AxgHaD7?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'gaming'
  },

  // Music Category
  {
    id: 'p25',
    name: 'Acoustic Guitar',
    price: 7999,
    description: 'Wooden acoustic guitar for beginners.',
    image: 'https://tse4.mm.bing.net/th/id/OIP.FNAyhomA0W88R3f1ki0EegHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    category: 'music'
  }
  
];

export default products;
