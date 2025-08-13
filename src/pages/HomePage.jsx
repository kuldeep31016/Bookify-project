import React from 'react';
import HeroSection from '../components/books/HeroSection';
import BookCard from '../components/books/BookCard';
import OrderForm from '../components/books/OrderForm';
import UploadSection from '../components/books/UploadSection';
import { categories } from '../data/mockBooks';

/**
 * Home page component that displays the book catalog and ordering interface
 */
const HomePage = ({ 
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  searchBooks,
  selectedBook,
  setSelectedBook,
  favorites,
  toggleFavorite,
  uploadedImage,
  setUploadedImage,
  quantity,
  setQuantity,
  userInfo,
  setUserInfo,
  handleOrderSubmit
}) => (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
    <HeroSection searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
    
    {/* Category Filter */}
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-100 shadow-md'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Book Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
        {searchBooks(searchQuery).map(book => (
          <BookCard 
            key={book.id} 
            book={book}
            isSelected={selectedBook?.id === book.id}
            onSelect={setSelectedBook}
            isFavorite={favorites.includes(book.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>

      {/* Order Form */}
      {(selectedBook || uploadedImage) && (
        <OrderForm
          selectedBook={selectedBook}
          uploadedImage={uploadedImage}
          quantity={quantity}
          setQuantity={setQuantity}
          userInfo={userInfo}
          setUserInfo={setUserInfo}
          handleOrderSubmit={handleOrderSubmit}
        />
      )}

      {/* Upload Section */}
      <UploadSection 
        uploadedImage={uploadedImage}
        setUploadedImage={setUploadedImage}
      />
    </div>
  </div>
);

export default HomePage;
