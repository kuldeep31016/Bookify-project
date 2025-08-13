// Map of category aliases to formal categories
const categoryAliases = {
  'sci-fi': 'Sci-Fi',
  'science fiction': 'Sci-Fi',
  'scifi': 'Sci-Fi',
  'sf': 'Sci-Fi',
  'romance': 'Romance',
  'love story': 'Romance',
  'love stories': 'Romance',
  'romantic': 'Romance',
  'fantasy': 'Fantasy',
  'magical': 'Fantasy',
  'historical': 'Historical Fiction',
  'history': 'Historical Fiction',
  'historical fiction': 'Historical Fiction',
  'classic': 'Classic',
  'classics': 'Classic',
  'traditional': 'Classic',
  'memoir': 'Memoir',
  'biography': 'Memoir',
  'autobiography': 'Memoir',
  'life story': 'Memoir',
  'mystery': 'Mystery',
  'thriller': 'Thriller',
  'suspense': 'Thriller',
  'crime': 'Thriller',
  'non-fiction': 'Non-Fiction',
  'nonfiction': 'Non-Fiction',
  'factual': 'Non-Fiction',
  'self-help': 'Self-Help',
  'self help': 'Self-Help',
  'personal development': 'Self-Help',
  'horror': 'Horror',
  'scary': 'Horror',
  'spooky': 'Horror',
  'fiction': 'Fiction',
  'novel': 'Fiction',
  'novels': 'Fiction'
};

// Function to find matching category
export const findMatchingCategory = (input) => {
  const lowercaseInput = input.toLowerCase();
  
  // First check direct category match
  const directMatch = Object.values(categoryAliases).find(category => 
    lowercaseInput.includes(category.toLowerCase())
  );
  if (directMatch) return directMatch;

  // Then check aliases
  for (const [alias, category] of Object.entries(categoryAliases)) {
    if (lowercaseInput.includes(alias)) {
      return category;
    }
  }

  return null;
};

// Function to get book recommendations with advanced filtering
export const getBookRecommendations = (books, filters = {}) => {
  const {
    category,
    priceRange,
    author,
    limit = 3,
    minRating = 0
  } = filters;

  let matchingBooks = [...books];

  // Apply filters
  if (category) {
    matchingBooks = matchingBooks.filter(book => book.category === category);
  }

  if (priceRange) {
    const [min, max] = priceRange;
    matchingBooks = matchingBooks.filter(book => 
      book.price >= min && book.price <= max
    );
  }

  if (author) {
    matchingBooks = matchingBooks.filter(book => 
      book.author.toLowerCase().includes(author.toLowerCase())
    );
  }

  if (minRating) {
    matchingBooks = matchingBooks.filter(book => book.rating >= minRating);
  }

  // Sort by rating and reviews
  matchingBooks.sort((a, b) => {
    if (b.rating !== a.rating) {
      return b.rating - a.rating;
    }
    return b.reviews - a.reviews;
  });

  return matchingBooks.slice(0, limit);
};

// Function to find books in the same series
export const findBookSeries = (books, bookTitle) => {
  const baseTitle = bookTitle.toLowerCase().replace(/\s+#?\d+$/, '');
  return books.filter(book => 
    book.title.toLowerCase().includes(baseTitle) &&
    book.title.toLowerCase() !== bookTitle.toLowerCase()
  );
};

// Function to get author recommendations
export const getAuthorRecommendations = (books, authorName, excludeTitle = null) => {
  return books
    .filter(book => 
      book.author.toLowerCase().includes(authorName.toLowerCase()) &&
      (!excludeTitle || book.title !== excludeTitle)
    )
    .sort((a, b) => b.rating - a.rating);
};

// Price range formatting
export const formatPriceRange = (min, max) => {
  if (min === max) {
    return `around ${formatPrice(min)}`;
  }
  return `between ${formatPrice(min)} and ${formatPrice(max)}`;
};

// Get price ranges for books
export const getPriceRanges = (books) => {
  const ranges = [
    { name: 'Under $10', min: 0, max: 10 },
    { name: '$10 - $15', min: 10, max: 15 },
    { name: '$15 - $20', min: 15, max: 20 },
    { name: 'Over $20', min: 20, max: Infinity }
  ];

  return ranges.map(range => ({
    ...range,
    count: books.filter(book => 
      book.price >= range.min && book.price < range.max
    ).length
  }));
};

// Format price with currency
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price);
};

// Format book details for chat
export const formatBookDetails = (book) => {
  return `${book.title} by ${book.author} (${book.rating}⭐) - ${formatPrice(book.price)}`;
};
