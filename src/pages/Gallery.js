import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Gallery.css';

const products = [
  { id: 1, name: 'Blue Castle', category: 'Romance', imageUrl: 'https://m.media-amazon.com/images/I/710dHH8S9UL._AC_UF1000,1000_QL80_.jpg' },
  { id: 2, name: 'Under the desert stars', category: 'Romance', imageUrl: 'https://m.media-amazon.com/images/I/91qn841i-CL._SY425_.jpg' },
  { id: 3, name: 'The Lily of the Valley', category: 'Romance',imageUrl: 'https://m.media-amazon.com/images/I/511BojF+LdL._AC_UF1000,1000_QL80_.jpg', },
  { id: 4, name: 'The house without a key', category: 'Mystery', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB7xC3rSgNLHnuCfyynJOgpJMKov4yM8X8zQ&s' },
  { id: 5, name: 'The Hound of the Baskervilles', category: 'Mystery', imageUrl: 'https://m.media-amazon.com/images/I/711gFGlF2iL._AC_UF1000,1000_QL80_.jpg' },
  { id: 6, name: 'The Murder on the Links', category: 'Mystery', imageUrl: 'https://leavesandpages.com/wp-content/uploads/2013/08/the-murder-on-the-links-agatha-christie-1.jpg' },
  { id: 7, name: 'The War of the Worlds', category: 'Science Fiction', imageUrl: 'https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781451687989/the-war-of-the-worlds-9781451687989_lg.jpg' },
  { id: 8, name: 'The Time Machine', category: 'Science Fiction', imageUrl: 'https://cdn.kobo.com/book-images/8a786e4d-2184-494d-a5f1-034fcb9d9910/1200/1200/False/the-time-machine-200.jpg' },
  { id: 9, name: 'A Journey to the Centre of the Earth', category: 'Science Fiction', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2022/8/DI/ZH/BH/102219529/a-journey-to-the-center-of-the-earth-front.jpg' },
  { id: 10, name: 'A Journey to the Centre of the Earth', category: 'Biography', imageUrl: 'https://bookstation.in/cdn/shop/files/61utgCDrPML.jpg?v=1690874041&width=320' },
  { id: 11, name: 'Life on the Mississippi', category: 'Biography', imageUrl: 'https://assets.lulu.com/cover_thumbs/n/v/nvd7648-ebook-shortedge-384.jpg' },
  { id: 12, name: 'Twelve Years a Slave', category: 'Biography', imageUrl: 'https://cdn.kobo.com/book-images/e17ba223-2da2-4af2-85e8-370e47ade281/353/569/90/False/twelve-years-a-slave-25.jpg' },
];

const Gallery = () => {
  const [selectedGenre, setSelectedGenre] = useState('All');

  const filteredProducts = selectedGenre === 'All' ? products : products.filter(product => product.category === selectedGenre);

  const handleGenreChange = (genre) => {
    setSelectedGenre(genre);
  };

  return (
    <div className="gallery-filtered-gallery">
      <h1>Book Collection</h1>
      <div className="gallery-dropdown-container">
        <button className="gallery-dropdown-button">Find Genre</button>
        <div className="gallery-dropdown-menu">
          <button onClick={() => handleGenreChange('All')}>All</button>
          <button onClick={() => handleGenreChange('Romance')}>Romance</button>
          <button onClick={() => handleGenreChange('Mystery')}>Mystery</button>
          <button onClick={() => handleGenreChange('Science Fiction')}>Science Fiction</button>
          <button onClick={() => handleGenreChange('Biography')}>Biography</button>
        </div>
      </div>
      <div className="gallery-product-gallery">
        {filteredProducts.map(product => (
          <div key={product.id} className="gallery-product-card">
            <div className="gallery-product-image">
              <img src={product.imageUrl}/>
            </div>
            <div className="gallery-product-info">
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <Link to={`/product`} className="gallery-view-details">View Details</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;