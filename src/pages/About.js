import React from 'react';
import '../styles/About.css';

const aboutSections = [
  {
    id: 1,
    image: 'about1',
    description: 'Browse our eco-friendly ebook store, where every download contributes to a greener planet. With digital formats, we minimize paper waste and carbon emissions associated with traditional book production. Make a sustainable choice with every read.',
    imageFirst: true,
  },
  {
    id: 2,
    image: 'about2',
    description: 'Carrying hundreds of books in a single device significantly reduces the carbon footprint associated with transportation. This makes ebooks ideal for travelers and commuters, eliminating the need for physical book shipments.',
    imageFirst: false,
  },
  {
    id: 3,
    image: 'about3',
    description: 'Ebooks do not deteriorate over time like physical books do. They are not susceptible to wear and tear, water damage, or aging, ensuring that the content remains accessible for generations without the need for reprints.',
    imageFirst: true,
  },
];

const customerReviews = [
  {
    id: 1,
    name: 'John Doe',
    review: 'This ebook store is fantastic! The selection is vast and the quality is top-notch. Highly recommended!',
    imageClass: 'user1'
  },
  {
    id: 2,
    name: 'Jane Smith',
    review: 'I love the eco-friendly approach of this store. It feels great to read knowing I am contributing to a greener planet.',
    imageClass: 'user2'
  },
  {
    id: 3,
    name: 'Sam Wilson',
    review: 'The convenience of carrying all my books in one device is unmatched. Plus, the prices are very reasonable.',
    imageClass: 'user3'
  },
];

const About = () => {
  return (
    <div className="about-page">
      <h1>Know Us More</h1>
      <p className="know">
        Welcome to our website! We are dedicated to providing you with the best
        selection of books across various genres. Our mission is to foster a love
        for reading and make it easy for you to discover your next great read.
        Whether you're into mystery, fantasy, or non-fiction, we have something
        for everyone.
      </p>
      {aboutSections.map(section => (
        <div key={section.id} className={`about-section ${section.imageFirst ? 'image-first' : 'text-first'}`}>
          <div className={`about-image ${section.image}`} />
          <div className="about-description">
            <p>{section.description}</p>
          </div>
        </div>
      ))}
      <h2 className="rh2">Customer Reviews</h2>
      <div className="customer-reviews">
        {customerReviews.map(review => (
          <div key={review.id} className="review-card">
            <div className={`review-circle ${review.imageClass}`}></div>
            <h3>{review.name}</h3>
            <p>{review.review}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
