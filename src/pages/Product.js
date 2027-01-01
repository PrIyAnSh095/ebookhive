import React, { useState } from 'react';
import '../styles/Product.css';

const initialBooks = [
  {
    id: 1,
    name: 'Blue Castle',
    category: 'Romance',
    imageUrl: 'https://m.media-amazon.com/images/I/710dHH8S9UL._AC_UF1000,1000_QL80_.jpg',
    price: '₹60',
    author: ' L.M. Montgomery',
    description: `"Blue Castle" by L.M. Montgomery: In this charming tale, Valancy Stirling finds liberation from her mundane life in the discovery of unexpected love and adventure, transforming her world in ways she never imagined.`,
    quantity: 0,
    expanded: false
  },
  {
    id: 2,
    name: 'Under the desert stars',
    category: 'Romance',
    imageUrl: 'https://m.media-amazon.com/images/I/91qn841i-CL._SY425_.jpg',
    price: '₹80',
    author: 'Frank Koester',
    description: `"My Wife and I" by Harriet Beecher Stowe: A poignant narrative exploring the intricacies of marriage, Stowe's novel delves into the joys, challenges, and evolving dynamics between spouses as they navigate life's trials and triumphs together.`,
    quantity: 0,
    expanded: false
  },
  {
    id: 3,
    name: 'The Lily of the Valley',
    category: 'Romance',
    imageUrl: 'https://m.media-amazon.com/images/I/511BojF+LdL._AC_UF1000,1000_QL80_.jpg',
    price: '₹90',
    author: 'Honoré de Balzac',
    description: `"The Lily of the Valley" by Honoré de Balzac: Balzac intricately depicts the complexities of love, ambition, and societal expectations as Félix de Vandenesse navigates the turbulent waters of romance, friendship, and self-realization in a world where desires and duties collide.`,
    quantity: 0,
    expanded: false
  },
  {
    id: 4,
    name: 'The house without a key',
    category: 'Mystery',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB7xC3rSgNLHnuCfyynJOgpJMKov4yM8X8zQ&s',
    price: '₹80',
    author: 'Frank Koester',
    description: `""The House Without a Key" by Earl Derr Biggers: Set amidst the exotic backdrop of Hawaii, Biggers crafts a riveting mystery where the enigmatic Charlie Chan unravels a web of intrigue, secrets, and betrayal, leading to a thrilling tale of crime and redemption beneath the island's serene facade.`,
    quantity: 0,
    expanded: false
  },
  {
    id: 5,
    name: 'The Hound of the Baskervilles',
    category: 'Mystery',
    imageUrl: 'https://m.media-amazon.com/images/I/711gFGlF2iL._AC_UF1000,1000_QL80_.jpg',
    price: '₹80',
    author: 'Arthur Conan Doyle',
    description: `"The Hound of the Baskervilles" by Arthur Conan Doyle is a classic mystery featuring Sherlock Holmes and Dr. Watson investigating a deadly curse haunting the Baskerville family, entwined with suspense, eerie moors, and Holmes's brilliant deductions.`,
    quantity: 0,
    expanded: false
  },
  {
    id: 6,
    name: 'The Murder on the Links',
    category: 'Mystery',
    imageUrl: 'https://leavesandpages.com/wp-content/uploads/2013/08/the-murder-on-the-links-agatha-christie-1.jpg',
    price: '₹80',
    author: 'Agatha Christie',
    description: `"The Murder on the Links" by Agatha Christie is a captivating detective novel featuring Hercule Poirot investigating a murder at a French golf course. Filled with twists, red herrings, and Christie's trademark intrigue, it's a thrilling whodunit with a surprising resolution.`,
    quantity: 0,
    expanded: false
  },
  {
    id: 7,
    name: 'The War of the Worlds',
    category: 'Science Fiction',
    imageUrl: 'https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781451687989/the-war-of-the-worlds-9781451687989_lg.jpg',
    price: '₹80',
    author: 'H. G. Wells',
    description: `"The War of the Worlds" by H.G. Wells is a seminal science fiction masterpiece depicting a Martian invasion of Earth. Through vivid narration, Wells explores themes of imperialism, survival, and humanity's resilience in the face of a terrifying extraterrestrial threat.`,
    quantity: 0,
    expanded: false
  },
  {
    id: 8,
    name: 'The Time Machine',
    category: 'Science Fiction',
    imageUrl: 'https://cdn.kobo.com/book-images/8a786e4d-2184-494d-a5f1-034fcb9d9910/1200/1200/False/the-time-machine-200.jpg',
    price: '₹80',
    author: 'H. G. Wells',
    description: `"The War of the Worlds" by H.G. Wells is a seminal science fiction masterpiece depicting a Martian invasion of Earth. Through vivid narration, Wells explores themes of imperialism, survival, and humanity's resilience in the face of a terrifying extraterrestrial threat.`,
    quantity: 0,
    expanded: false
  },
  {
    id: 9,
    name: 'A Journey to the Centre of the Earth',
    category: 'Science Fiction',
    imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2022/8/DI/ZH/BH/102219529/a-journey-to-the-center-of-the-earth-front.jpg',
    price: '₹80',
    author: 'Jules Verne',
    description: `"Journey to the Center of the Earth": Prof. Lidenbrock & his companions explore underground realms following a cryptic message, encountering wonders & dangers. Jules Verne's classic blends adventure, science, and imagination in a thrilling tale of exploration.`,
    quantity: 0,
    expanded: false
  },
  {
    id: 10,
    name: 'Autobiography of Benjamin Franklin',
    category: 'Biography',
    imageUrl: 'https://bookstation.in/cdn/shop/files/61utgCDrPML.jpg?v=1690874041&width=320',
    price: '₹80',
    author: 'Benjamin Franklin',
    description: `"Autobiography of Benjamin Franklin" is a captivating memoir detailing the life of one of America's Founding Fathers. Written by Franklin himself, it chronicles his journey from humble beginnings to statesman and inventor, offering insights into his philosophies, accomplishments, and the values he held dear.`,
    quantity: 0,
    expanded: false
  },
  {
    id: 11,
    name: 'Life on the Mississippi',
    category: 'Biography',
    imageUrl: 'https://assets.lulu.com/cover_thumbs/n/v/nvd7648-ebook-shortedge-384.jpg',
    price: '₹80',
    author: 'Mark Twain',
    description: `"Journey to the Center of the Earth": Prof. Lidenbrock & his companions explore underground realms following a cryptic message, encountering wonders & dangers. Jules Verne's classic blends adventure, science, and imagination in a thrilling tale of exploration.`,
    quantity: 0,
    expanded: false
  },
  {
    id: 12,
    name: 'Twelve Years a Slave',
    category: 'Biography',
    imageUrl: 'https://cdn.kobo.com/book-images/e17ba223-2da2-4af2-85e8-370e47ade281/353/569/90/False/twelve-years-a-slave-25.jpg',
    price: '₹80',
    author: 'Solomon Northup',
    description: `"Journey to the Center of the Earth": Prof. Lidenbrock & his companions explore underground realms following a cryptic message, encountering wonders & dangers. Jules Verne's classic blends adventure, science, and imagination in a thrilling tale of exploration.`,
    quantity: 0,
    expanded: false
  },
];

const Product = () => {
  const [books, setBooks] = useState(initialBooks);
  const [selectedGenre, setSelectedGenre] = useState('All');

  const toggleReadMore = (bookId) => {
    const updatedBooks = books.map((b) => {
      if (b.id === bookId) {
        return { ...b, expanded: !b.expanded };
      }
      return b;
    });
    setBooks(updatedBooks);
  };

  const incrementQuantity = (book) => {
    const updatedBooks = books.map((b) => {
      if (b.id === book.id) {
        return { ...b, quantity: b.quantity + 1 };
      }
      return b;
    });
    setBooks(updatedBooks);
  };

  const decrementQuantity = (book) => {
    if (book.quantity === 0) {
      alert(`The quantity of ${book.name} is already at zero.`);
    } else {
      const updatedBooks = books.map((b) => {
        if (b.id === book.id) {
          return { ...b, quantity: b.quantity - 1 };
        }
        return b;
      });
      setBooks(updatedBooks);
    }
  };

  const addToCart = (book) => {
    alert(`Added ${book.quantity} copies of "${book.name}" to the cart.`);
  };

  const handleGenreChange = (genre) => {
    setSelectedGenre(genre);
    if (genre === 'All') {
      setBooks(initialBooks);
    } else {
      const filteredBooks = initialBooks.filter((book) => book.category === genre);
      setBooks(filteredBooks);
    }
  };

  return (
    <div>
      <div className="product-dropdown-container">
        <button className="product-dropdown-button">Find Genre</button>
        <div className="product-dropdown-menu">
          <button onClick={() => handleGenreChange('All')}>All</button>
          <button onClick={() => handleGenreChange('Romance')}>Romance</button>
          <button onClick={() => handleGenreChange('Mystery')}>Mystery</button>
          <button onClick={() => handleGenreChange('Science Fiction')}>Science Fiction</button>
          <button onClick={() => handleGenreChange('Biography')}>Biography</button>
        </div>
      </div>
      <div className="product-list">
        {books.map((book) => (
          <div key={book.id} className="product-card">
            <div className="product-image-container">
              <img src={book.imageUrl} alt={book.name} />
            </div>  
            <div className="product-details">
              <h2>{book.name}</h2>
              <p>Author: {book.author}</p>
              <p>Category: {book.category}</p>
              <p className={`product-description ${book.expanded ? 'expanded' : ''}`}>{book.expanded ? book.description : `${book.description.slice(0, 100)}`}</p>
              <button className="product-read-more" onClick={() => toggleReadMore(book.id)}>
                {book.expanded ? 'Read Less' : 'Read More'}
              </button>
              <div className="product-price">
                <p>Price: {book.price}</p>
                <div className="product-quantity-counter">
                  <button onClick={() => decrementQuantity(book)}>-</button>
                  <input type="text" value={book.quantity} readOnly />
                  <button onClick={() => incrementQuantity(book)}>+</button>
                </div>
                <button className="product-add-to-cart" onClick={() => addToCart(book)}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
