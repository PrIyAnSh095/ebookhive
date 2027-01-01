  import React, { useState, useEffect } from 'react';
  import { Link } from 'react-router-dom';
  import '../styles/Home.css';

  const offers = [
    { text: '50% off on all Books', className: 'offer1', imageUrl: `https://www.shutterstock.com/image-vector/promo-sale-banner-bookstore-bookshop-260nw-1971130367.jpg` },
    { text: '30% off on all Classics', className: 'offer2', imageUrl:`https://www.shutterstock.com/image-vector/back-school-discount-banner-template-260nw-2325472915.jpg` },
    { text: 'UPTO 75% off on Bestsellers', className: 'offer3', imageUrl:`https://www.shutterstock.com/image-vector/sale-banner-template-design-big-260nw-1411761071.jpg` },
  ];

  const featuredBooks = [
    {
    id: 1,
    name: 'Blue Castle',
    category: 'Romance',
    imageUrl: 'https://m.media-amazon.com/images/I/710dHH8S9UL._AC_UF1000,1000_QL80_.jpg',
    price: '₹60',
    author: ' L.M. Montgomery',
    description: `"Blue Castle" by L.M. Montgomery is a captivating novel about Valancy Stirling's journey to love and self-discovery, defying societal expectations.`,
  },
  {
    id: 2,
    name: 'The house without a key',
    category: 'Mystery',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB7xC3rSgNLHnuCfyynJOgpJMKov4yM8X8zQ&s',
    price: '₹80',
    author: 'Frank Koester',
    description: `"In 'The House Without a Key' by Earl Derr Biggers, Charlie Chan solves a riveting Hawaiian mystery, unveiling secrets amid serene landscapes."`,
  },
  {
    id: 3,
    name: 'The Time Machine',
    category: 'Science Fiction',
    imageUrl: 'https://cdn.kobo.com/book-images/8a786e4d-2184-494d-a5f1-034fcb9d9910/1200/1200/False/the-time-machine-200.jpg',
    price: '₹80',
    author: 'H. G. Wells',
    description: `"H.G. Wells' 'The War of the Worlds': Seminal sci-fi depicts Martian invasion, exploring imperialism, survival, and human resilience."`,
  },

  ];
  const recBooks = [
  {
    id: 1,
    name: 'The Time Machine',
    category: 'Science Fiction',
    imageUrl: 'https://cdn.kobo.com/book-images/8a786e4d-2184-494d-a5f1-034fcb9d9910/1200/1200/False/the-time-machine-200.jpg',
    price: '₹80',
    author: 'H. G. Wells',
    description: `"The War of the Worlds" by H.G. Wells is a seminal science fiction masterpiece depicting a Martian invasion of Earth. Through vivid narration, Wells explores themes of imperialism, survival, and humanity's resilience in the face of a terrifying extraterrestrial threat.`
  },
  {
    id: 2,
    name: 'A Journey to the Centre of the Earth',
    category: 'Science Fiction',
    imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2022/8/DI/ZH/BH/102219529/a-journey-to-the-center-of-the-earth-front.jpg',
    price: '₹80',
    author: 'Jules Verne',
    description: `"Journey to the Center of the Earth": Prof. Lidenbrock & his companions explore underground realms following a cryptic message, encountering wonders & dangers. Jules Verne's classic blends adventure, science, and imagination in a thrilling tale of exploration.`
  },
  {
    id: 3,
    name: 'Autobiography of Benjamin Franklin',
    category: 'Biography',
    imageUrl: 'https://bookstation.in/cdn/shop/files/61utgCDrPML.jpg?v=1690874041&width=320',
    price: '₹80',
    author: 'Benjamin Franklin',
    description: `"Autobiography of Benjamin Franklin" is a captivating memoir detailing the life of one of America's Founding Fathers. Written by Franklin himself, it chronicles his journey from humble beginnings to statesman and inventor, offering insights into his philosophies, accomplishments, and the values he held dear.`,
  },
  {
    id: 5,
    name: 'Twelve Years a Slave',
    category: 'Biography',
    imageUrl: 'https://cdn.kobo.com/book-images/e17ba223-2da2-4af2-85e8-370e47ade281/353/569/90/False/twelve-years-a-slave-25.jpg',
    price: '₹80',
    author: 'Solomon Northup',
    description: `"Journey to the Center of the Earth": Prof. Lidenbrock & his companions explore underground realms following a cryptic message, encountering wonders & dangers. Jules Verne's classic blends adventure, science, and imagination in a thrilling tale of exploration.`,
  },
  ];

  const initialBestsellerBooks = [
  {
    id: 1,
    name: 'The Hound of the Baskervilles',
    category: 'Mystery',
    imageUrl: 'https://m.media-amazon.com/images/I/711gFGlF2iL._AC_UF1000,1000_QL80_.jpg',
    price: '₹80',
    author: 'Arthur Conan Doyle',
    description: `"The Hound of the Baskervilles" by Arthur Conan Doyle is a timeless masterpiece of mystery and suspense. Set against the bleak backdrop of the English moors, Sherlock Holmes and Dr. Watson embark on a thrilling investigation into the death of Sir Charles Baskerville, whose demise is shrouded in the legend of a spectral hound. As they delve deeper into the murky history of the Baskerville family, Holmes's keen powers of observation and deduction are put to the test. The tension mounts as the duo uncovers a web of intrigue, betrayal, and greed, all while navigating the treacherous terrain of the moors, where danger lurks at every turn. With its eerie atmosphere, complex characters, and intricate plot twists, "The Hound of the Baskervilles" captivates readers with a tale of suspense that endures through the ages, showcasing Conan Doyle's masterful storytelling and the enduring appeal of the world's greatest detective, Sherlock Holmes.`,
  },
  {
    id: 2,
    name: 'The Murder on the Links',
    category: 'Mystery',
    imageUrl: 'https://leavesandpages.com/wp-content/uploads/2013/08/the-murder-on-the-links-agatha-christie-1.jpg',
    price: '₹80',
    author: 'Agatha Christie',
    description: `In "The Murder on the Links" by Agatha Christie, Hercule Poirot finds himself entangled in a complex web of deceit and murder at a French golf course. When Paul Renauld, a wealthy businessman, is found dead with a cryptic note nearby, Poirot and his friend Arthur Hastings are called in to investigate. As they delve into the lives of the victim and those around him, they uncover a tangle of secrets, motives, and hidden identities.`,
  },

  ];

  const Home = () => {
    const [currentOfferIndex, setCurrentOfferIndex] = useState(0);
    
    const [currentBestsellerIndex, setCurrentBestsellerIndex] = useState(0);
    const [expandedDescriptions, setExpandedDescriptions] = useState({});
    const [bestsellerBooks, setBestsellerBooks] = useState(initialBestsellerBooks);

    useEffect(() => {
      const interval = setInterval(() => {
        setCurrentOfferIndex((prevIndex) => (prevIndex + 1) % offers.length);
      }, 3000); 
      return () => clearInterval(interval);
    }, []);

    
    const nextBestseller = () => {
      setCurrentBestsellerIndex((prevIndex) => (prevIndex + 1) % bestsellerBooks.length);
    };

    const prevBestseller = () => {
      setCurrentBestsellerIndex((prevIndex) => (prevIndex - 1 + bestsellerBooks.length) % bestsellerBooks.length);
    };

    const setBestsellerIndex = (index) => {
      setCurrentBestsellerIndex(index);
    };

    const toggleReadMore = (bookId) => {
      setExpandedDescriptions((prev) => ({
        ...prev,
        [bookId]: !prev[bookId],
      }));
    };

    const increaseQuantity = (bookId) => {
      setBestsellerBooks((prevBooks) =>
        prevBooks.map((book) =>
          book.id === bookId ? { ...book, quantity: book.quantity + 1 } : book
        )
      );
    };

    const decreaseQuantity = (bookId) => {
      setBestsellerBooks((prevBooks) =>
        prevBooks.map((book) => {
          if (book.id === bookId) {
            if (book.quantity > 0) {
              return { ...book, quantity: book.quantity - 1 };
            } else {
              alert('Quantity is already at zero.');
            }
          }
          return book;
        })
      );
    };

    return (
      <div className="home">
<div className={`offer-banner ${offers[currentOfferIndex].className}`}>
  <div className="banner-image">
    <img src={offers[currentOfferIndex].imageUrl} alt="Offer Banner"/>
  </div>
  <div className="offer-text">{offers[currentOfferIndex].text}</div>
</div>

        <h1>Featured Products</h1>
        <div className="featured-products">
          {featuredBooks.map((book) => (
            <div key={book.id} className="book-card">
              <div className="book-image-container">
                  <img src={book.imageUrl} alt={book.name}/>
              </div>
              <h3 className="book-name">{book.name}</h3>
              <p className="book-author">{book.author}</p>
              <p className="book-price">{book.price}</p>
              <p className="book-description">{book.description}</p>
              <Link to="/product" className="book-link">
                View Details
              </Link>
            </div>
          ))}
        </div>
        <h1>Bestseller Books</h1>
        <div className="bestseller-books">
          <div className="carousel-buttons">
            <button className="carousel-button" onClick={prevBestseller}>&lt;</button>
            <button className="carousel-button" onClick={nextBestseller}>&gt;</button>
          </div>
          {bestsellerBooks.map((book, index) => (
            <div
              key={book.id}
              className={`bestseller-book-card ${index === currentBestsellerIndex ? 'active' : 'inactive'}`}
              style={{ display: index === currentBestsellerIndex ? 'flex' : 'none' }}
            >
              <div className="bestseller-book-image">
                <img src={book.imageUrl} alt={book.name}/>
              </div>
              <div className="bestseller-book-info">
                <h3 className="bestseller-book-name">{book.name}</h3>
                <p className="bestseller-book-author">{book.author}</p>
                <p className={`bestseller-book-description ${expandedDescriptions[book.id] ? 'expanded' : ''}`}>
                  {expandedDescriptions[book.id] ? book.description : `${book.description.substring(0, 300)}`}
                </p>
                <button
                  className="bestseller-book-read-more"
                  onClick={() => toggleReadMore(book.id)}
                >
                  {expandedDescriptions[book.id] ? 'Show Less' : 'Read More'}
                </button>
                <div className="bestseller-book-actions">
                  <div className="bestseller-book-price">{book.price}</div>
               
                </div>
              </div>
            </div>
          ))}
          <div className="dot-counter">
            {bestsellerBooks.map((_, index) => (
              <div
                key={index}
                className={`dot ${index === currentBestsellerIndex ? 'active' : ''}`}
                onClick={() => setBestsellerIndex(index)}
              ></div>
            ))}
          </div>
        </div>
          <h1>Recomended Products</h1>
        <div className="featured-products">
          {recBooks.map((book) => (
            <div key={book.id} className="book-card">
              <div className="book-image-container">
                <img src={book.imageUrl} alt={book.name}/>
              </div>
              <h3 className="book-name">{book.name}</h3>
              <p className="book-author">{book.author}</p>
              <p className="book-price">{book.price}</p>
              <p className="book-description">{book.description}</p>
              <Link to="/product" className="book-link">
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    );
  };

  export default Home;