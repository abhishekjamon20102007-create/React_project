import React from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "./Home.css";

export default function Home() {
  // Carousel settings
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  // Categories data (15 items)
  const categories = [
    { id: 1, name: "Fashion", icon: "👕", desc: "Trendy clothes and shoes", img: "https://via.placeholder.com/250x180?text=Fashion", link: "/products/fashion" },
    { id: 2, name: "Electronics", icon: "📱", desc: "Latest gadgets and devices", img: "https://via.placeholder.com/250x180?text=Electronics", link: "/products/electronics" },
    { id: 3, name: "Accessories", icon: "👜", desc: "Bags, watches, and more", img: "https://via.placeholder.com/250x180?text=Accessories", link: "/products/accessories" },
    { id: 4, name: "Shoes", icon: "👟", desc: "Stylish footwear collection", img: "https://via.placeholder.com/250x180?text=Shoes", link: "/products/shoes" },
    { id: 5, name: "Beauty", icon: "💄", desc: "Makeup and skincare", img: "https://via.placeholder.com/250x180?text=Beauty", link: "/products/beauty" },
    { id: 6, name: "Sports", icon: "⚽", desc: "Sportswear and gear", img: "https://via.placeholder.com/250x180?text=Sports", link: "/products/sports" },
    { id: 7, name: "Home Decor", icon: "🏠", desc: "Furniture and decor items", img: "https://via.placeholder.com/250x180?text=Home+Decor", link: "/products/home-decor" },
    { id: 8, name: "Books", icon: "📚", desc: "Fiction, non-fiction & more", img: "https://via.placeholder.com/250x180?text=Books", link: "/products/books" },
    { id: 9, name: "Toys", icon: "🧸", desc: "Fun for kids of all ages", img: "https://via.placeholder.com/250x180?text=Toys", link: "/products/toys" },
    { id: 10, name: "Groceries", icon: "🛒", desc: "Daily essentials & food", img: "https://via.placeholder.com/250x180?text=Groceries", link: "/products/groceries" },
    { id: 11, name: "Jewelry", icon: "💍", desc: "Rings, necklaces & more", img: "https://via.placeholder.com/250x180?text=Jewelry", link: "/products/jewelry" },
    { id: 12, name: "Kitchen", icon: "🍳", desc: "Appliances and cookware", img: "https://via.placeholder.com/250x180?text=Kitchen", link: "/products/kitchen" },
    { id: 13, name: "Health", icon: "💊", desc: "Supplements & wellness", img: "https://via.placeholder.com/250x180?text=Health", link: "/products/health" },
    { id: 14, name: "Gaming", icon: "🎮", desc: "Consoles and accessories", img: "https://via.placeholder.com/250x180?text=Gaming", link: "/products/gaming" },
    { id: 15, name: "Music", icon: "🎵", desc: "Instruments & audio gear", img: "https://via.placeholder.com/250x180?text=Music", link: "/products/music" },
  ];

  return (
    <div className="home-container">
      <h1>Welcome to MyShop</h1>
      <p>Your one-stop shop for fashion, electronics, and accessories.</p>

      {/* Carousel */}
      <div className="carousel-container">
        <Slider {...settings}>
          <div>
            <img
              src="https://i.pinimg.com/originals/74/87/68/748768c7e6d15fd578a200b73513bbc4.png"
              alt="Fashion Sale"
              className="carousel-image"
            />
          </div>
          <div>
            <img
              src="https://www.seekpng.com/png/full/774-7744281_samsung-electronics-samsung-electronic-product-png.png"
              alt="Electronics Sale"
              className="carousel-image"
            />
          </div>
          <div>
            <img
              src="https://th.bing.com/th/id/R.555f510a67e1e4be31c01019a77f052e?rik=KPl5nGZ2Xykejw&riu=http%3a%2f%2fdailynewsmotion.weebly.com%2fuploads%2f1%2f4%2f1%2f5%2f141549433%2findia-mobile-phone-accessories-market_orig.png&ehk=QhRcIXlfh4OG0dis%2b46i0vaPmqbszX0rDh0kpJyMaNI%3d&risl=&pid=ImgRaw&r=0"
              alt="Accessories Sale"
              className="carousel-image"
            />
          </div>

                  <div>
            <img
              src="https://wallpaperaccess.com/full/6324760.jpg"
              alt="shoes"
              className="carousel-image"
            />
          </div>

            <div>
            <img
              src="https://bucket.pk/wp-content/uploads/2024/07/Sports-2.jpg"
              alt="sports"
              className="carousel-image"
            />
          </div>

                           <div>
            <img
              src="https://static.vecteezy.com/system/resources/previews/029/783/765/large_2x/collection-of-makeup-products-and-brushes-glamorous-beauty-essentials-free-photo.jpg"
              alt="Beauty"
              className="carousel-image"
            />
          </div>

                           <div>
            <img
              src="https://tse1.explicit.bing.net/th/id/OIP.MxEcv0uqjfOPfHVaFC3DvQHaEO?rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Home Decor"
              className="carousel-image"
            />
          </div>

                           <div>
            <img
              src="https://tse1.mm.bing.net/th/id/OIP.TTpcOl7--xWqZf2wqslokwHaFJ?rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Books"
              className="carousel-image"
            />
          </div>

                           <div>
            <img
              src="https://img.freepik.com/premium-photo/toys-collection-isolated-background_488220-27221.jpg"
              alt="Toys"
              className="carousel-image"
            />
          </div>

                           <div>
            <img
              src="https://miro.medium.com/v2/resize:fit:900/1*KX0Icz-tUPsC8ZM5yfRyfg.jpeg"
              alt="Grocery"
              className="carousel-image"
            />
          </div>

                           <div>
            <img
              src="https://static.vecteezy.com/system/resources/previews/022/899/918/non_2x/jewelry-ring-with-diamonds-and-precious-stones-ai-generated-free-photo.jpg"
              alt="jewellery"
              className="carousel-image"
            />
          </div>

          
                           <div>
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.TAmbMNewXc8onmU6ejl99AAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Health"
              className="carousel-image"
            />
          </div>
          
                           <div>
            <img
              src="https://tse4.mm.bing.net/th/id/OIP.iOx1tz_UCM4j-KBRUrjX3QHaD4?rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Gaming"
              className="carousel-image"
            />
          </div>
          
                           <div>
            <img
              src="https://static.reverb-assets.com/assets/homepage/open-graph-bd38c98049e1947692211b6e3168649bdeccdacf785b1df8bc6ecd7f8be4781a.jpg"
              alt="Music "
              className="carousel-image"
            />
          </div>
        </Slider>
      </div>

      {/* Categories */}
      <div className="categories">
        {categories.map((cat) => (
          <div key={cat.id} className="category-card">
            <img src={cat.img} alt={cat.name} className="category-image" />
            <h3>{cat.icon} {cat.name}</h3>
            <p>{cat.desc}</p>
            <Link to={cat.link} className="btn">Explore</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
