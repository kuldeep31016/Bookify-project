import React, { useState } from 'react';
import NavBar from './components/common/NavBar';
import HomePage from './pages/HomePage';
import ChatInterface from './components/chat/ChatInterface';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import OrderConfirmation from './components/books/OrderConfirmation';
import { mockBooks } from './data/mockBooks';

const App = () => {
  const [currentView, setCurrentView] = useState('home');
  const [orders, setOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [userInfo, setUserInfo] = useState({ name: '', email: '', phone: '' });
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [orderConfirmation, setOrderConfirmation] = useState(null);
  const [favorites, setFavorites] = useState([]);


  // Enhanced book data with working images and ratings
  const mockBooks = [
    { 
      id: 1, 
      title: 'Harry Potter and the Philosopher\'s Stone', 
      author: 'J.K. Rowling', 
      price: 15.99,
      rating: 4.8,
      reviews: 12453,
      image: ',
      category: 'Fantasy',
      description: 'The magical journey begins with Harry discovering his wizarding heritage.'
    },
    { 
      id: 2, 
      title: 'To Kill a Mockingbird', 
      author: 'Harper Lee', 
      price: 12.99,
      rating: 4.7,
      reviews: 8921,
      image: ',
      category: 'Classic',
      description: 'A timeless story of moral growth and justice in the American South.'
    },
    { 
      id: 3, 
      title: '1984', 
      author: 'George Orwell', 
      price: 13.99,
      rating: 4.6,
      reviews: 15632,
      image: ',
      category: 'Dystopian',
      description: 'A haunting vision of a totalitarian future that feels more relevant than ever.'
    },
    { 
      id: 4, 
      title: 'Pride and Prejudice', 
      author: 'Jane Austen', 
      price: 11.99,
      rating: 4.5,
      reviews: 7854,
      image: '',
      category: 'Romance',
      description: 'The beloved tale of Elizabeth Bennet and Mr. Darcy\'s complex courtship.'
    },
    { 
      id: 5, 
      title: 'The Great Gatsby', 
      author: 'F. Scott Fitzgerald', 
      price: 14.99,
      rating: 4.4,
      reviews: 9876,
      image: '=',
      category: 'Classic',
      description: 'A dazzling exploration of the American Dream during the Jazz Age.'
    },
    { 
      id: 6, 
      title: 'Dune', 
      author: 'Frank Herbert', 
      price: 16.99,
      rating: 4.9,
      reviews: 11234,
      image: '',
      category: 'Sci-Fi',
      description: 'Epic space opera of politics, religion, and ecology on the desert planet Arrakis.'
    },
    { 
      id: 7, 
      title: 'The Hobbit', 
      author: 'J.R.R. Tolkien', 
      price: 13.99,
      rating: 4.7,
      reviews: 18765,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImhvYmJpdCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiMyNTYzMDA7c3RvcC1vcGFjaXR5OjEiIC8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzQ5OGIzZTtzdG9wLW9wYWNpdHk6MSIgLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0idXJsKCNob2JiaXQpIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNTAiIGZpbGw9InJnYmEoMjU1aLCAyMTUsIDAsIDAuNikiLz4KPHBhdGggZD0iTTEwMCA4MCBRMTU0IDYwIDIwMCA4MCBRMTC4IDEyMCAxNTsgMTQwIFE4MCA2MCAxMDAgODBaIiBmaWxsPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuNCkiLz4KPHRleHQgeD0iMTUwIiB5PSIyMjAiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC45KSIgZm9udC1zaXplPSIzMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXdlaWdodD0iYm9sZCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VGhlPC90ZXh0Pgo8dGV4dCB4PSIxNTAiIHk9IjI1NSIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpIiBmb250LXNpemU9IjMwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Ib2JiaXQ8L3RleHQ+CjwvdGV4dD4KPC9zdmc+',
      category: 'Fantasy',
      description: 'Bilbo Baggins\' unexpected journey to the Lonely Mountain.'
    },
    { 
      id: 8, 
      title: 'Atomic Habits', 
      author: 'James Clear', 
      price: 18.99,
      rating: 4.8,
      reviews: 23456,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImF0b21pYyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiMyNTYzZWI7c3RvcC1vcGFjaXR5OjEiIC8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzFkNGVkODtzdG9wLW9wYWNpdHk6MSIgLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0idXJsKCNhdG9taWMpIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEyMCIgcj0iMzAiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC44KSIvPgo8Y2lyY2xlIGN4PSIxNTAiIGN5PSIxMjAiIHI9IjUwIiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC42KSIgc3Ryb2tlLXdpZHRoPSIyIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEyMCIgcj0iNzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjQpIiBzdHJva2Utd2lkdGg9IjIiLz4KPHRleHQgeD0iMTUwIiB5PSIyMzAiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC45KSIgZm9udC1zaXplPSIyNCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXdlaWdodD0iYm9sZCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+QXRvbWljPC90ZXh0Pgo8dGV4dCB4PSIxNTAiIHk9IjI2MCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpIiBmb250LXNpemU9IjI0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5IYWJpdHM8L3RleHQ+Cjwvc3ZnPg==',
      category: 'Self-Help',
      description: 'The life-changing guide to building good habits and breaking bad ones.'
    },
    { 
      id: 9, 
      title: 'The Catcher in the Rye', 
      author: 'J.D. Salinger', 
      price: 12.49,
      rating: 4.3,
      reviews: 14562,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImNhdGNoZXIiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojZGM1NjUzO3N0b3Atb3BhY2l0eToxIiAvPgo8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNlZDc5NzQ7c3RvcC1vcGFjaXR5OjEiIC8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSI0MDAiIGZpbGw9InVybCgjY2F0Y2hlcikiLz4KPHJlY3QgeD0iNjAiIHk9IjgwIiB3aWR0aD0iMTgwIiBoZWlnaHQ9IjEwIiBmaWxsPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuNikiLz4KPHJlY3QgeD0iNjAiIHk9IjEwMCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSIxMCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjYpIi8+CjxyZWN0IHg9IjYwIiB5PSIxMjAiIHdpZHRoPSIxODAiIGhlaWdodD0iMTAiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC42KSIvPgo8dGV4dCB4PSIxNTAiIHk9IjIwMCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpIiBmb250LXNpemU9IjE4IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5UaGUgQ2F0Y2hlcjwvdGV4dD4KPHRleHQgeD0iMTUwIiB5PSIyMjUiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC45KSIgZm9udC1zaXplPSIxOCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXdlaWdodD0iYm9sZCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+aW4gdGhlIFJ5ZTwvdGV4dD4KPC9zdmc+',
      category: 'Classic',
      description: 'Holden Caulfield\'s iconic coming-of-age story in New York City.'
    },
    { 
      id: 10, 
      title: 'The Alchemist', 
      author: 'Paulo Coelho', 
      price: 13.49,
      rating: 4.6,
      reviews: 19874,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImFsY2hlbWlzdCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNmNTk3MDA7c3RvcC1vcGFjaXR5OjEiIC8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2ZiYmYyNDtzdG9wLW9wYWNpdHk6MSIgLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0idXJsKCNhbGNoZW1pc3QpIi8+CjxzdGFyIGN4PSIxNTAiIGN5PSIxMDAiIHI9IjQwIiByPSIyMCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjcpIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjUpIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1kYXNoYXJyYXk9IjUgNSIvPgo8dGV4dCB4PSIxNTAiIHk9IjIzMCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpIiBmb250LXNpemU9IjI0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5UaGU8L3RleHQ+Cjx0ZXh0IHg9IjE1MCIgeT0iMjYwIiBmaWxsPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOSkiIGZvbnQtc2l6ZT0iMjQiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9ImJvbGQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkFsY2hlbWlzdDwvdGV4dD4KPC9zdmc+',
      category: 'Fiction',
      description: 'A magical fable about following your dreams and listening to your heart.'
    },
    { 
      id: 11, 
      title: 'Sapiens', 
      author: 'Yuval Noah Harari', 
      price: 17.99,
      rating: 4.7,
      reviews: 31245,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InNhcGllbnMiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMzc0MTUxO3N0b3Atb3BhY2l0eToxIiAvPgo8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiM2Mzc0OGE7c3RvcC1vcGFjaXR5OjEiIC8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSI0MDAiIGZpbGw9InVybCgjc2FwaWVucykiLz4KPGNpcmNsZSBjeD0iMTUwIiBjeT0iMTIwIiByPSI0MCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjcpIi8+CjxwYXRoIGQ9Ik0xMzAgMTAwIEwxNzAgMTAwIE0xNDAgOTAgTDE2MCA5MCBNMTQ1IDExMCBMMTU1IDExMCIgc3Ryb2tlPSJyZ2JhKDU1LCA2NSwgODEsIDAuOCkiIHN0cm9rZS13aWR0aD0iMyIvPgo8dGV4dCB4PSIxNTAiIHk9IjI0MCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpIiBmb250LXNpemU9IjM2IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TQVBJRU5TPC90ZXh0Pgo8dGV4dCB4PSIxNTAiIHk9IjI4MCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjcpIiBmb250LXNpemU9IjE0IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPll1dmFsIE5vYWggSGFyYXJpPC90ZXh0Pgo8L3N2Zz4=',
      category: 'Non-Fiction',
      description: 'A brief history of humankind and how we came to dominate the world.'
    },
    { 
      id: 12, 
      title: 'The Silent Patient', 
      author: 'Alex Michaelides', 
      price: 15.49,
      rating: 4.5,
      reviews: 28456,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InNpbGVudCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiMxZTE1MWU7c3RvcC1vcGFjaXR5OjEiIC8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzNmMjEzZjtzdG9wLW9wYWNpdHk6MSIgLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0idXJsKCNzaWxlbnQpIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEyMCIgcj0iNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjYpIiBzdHJva2Utd2lkdGg9IjMiLz4KPGxpbmUgeDE9IjEzMCIgeTE9IjEwMCIgeDI9IjE3MCIgeTI9IjEwMCIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuNykiIHN0cm9rZS13aWR0aD0iMiIvPgo8dGV4dCB4PSIxNTAiIHk9IjIyMCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpIiBmb250LXNpemU9IjIwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5UaGUgU2lsZW50PC90ZXh0Pgo8dGV4dCB4PSIxNTAiIHk9IjI1MCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpIiBmb250LXNpemU9IjIwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5QYXRpZW50PC90ZXh0Pgo8L3N2Zz4=',
      category: 'Thriller',
      description: 'A psychological thriller about a woman who refuses to speak after a shocking crime.'
    },
    { 
      id: 13, 
      title: 'Where the Crawdads Sing', 
      author: 'Delia Owens', 
      price: 16.49,
      rating: 4.6,
      reviews: 45231,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImNyYXdkYWRzIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KPHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6IzA1OWY2NztzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMTBiNDgxO3N0b3Atb3BhY2l0eToxIiAvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiBmaWxsPSJ1cmwoI2NyYXdkYWRzKSIvPgo8cGF0aCBkPSJNNTAgMzUwIFE3NSAzMDAgMTAwIDMzMCBRMTI1IDMwMCAxNTAgMzMwIFExNzUgMzAwIDIwMCAzMzAgUTIyNSAzMDAgMjUwIDM1MCBMMjUwIDM4MCBMNTFWM4MCBaIiBmaWxsPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuNCkiLz4KPGNpcmNsZSBjeD0iMTUwIiBjeT0iMTAwIiByPSIzMCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjYpIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMjAwIiBmaWxsPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOSkiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9ImJvbGQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPldoZXJlIHRoZTwvdGV4dD4KPHRleHQgeD0iMTUwIiB5PSIyMjUiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC45KSIgZm9udC1zaXplPSIxOCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXdlaWdodD0iYm9sZCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Q3Jhd2RhZHMgU2luZzwvdGV4dD4KPC9zdmc+',
      category: 'Fiction',
      description: 'A haunting tale of nature, isolation, and the mystery of human connection.'
    },
    { 
      id: 14, 
      title: 'Educated', 
      author: 'Tara Westover', 
      price: 14.99,
      rating: 4.8,
      reviews: 38456,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImVkdWNhdGVkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KPHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6Izc5NDUzODtzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojYTY4MjZhO3N0b3Atb3BhY2l0eToxIiAvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiBmaWxsPSJ1cmwoI2VkdWNhdGVkKSIvPgo8cmVjdCB4PSI2MCIgeT0iODAiIHdpZHRoPSIxODAiIGhlaWdodD0iMTIwIiBmaWxsPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMykiLz4KPHJlY3QgeD0iODAiIHk9IjEwMCIgd2lkdGg9IjE0MCIgaGVpZ2h0PSI4IiBmaWxsPSJyZ2JhKDEyMSwgNjksIDU2LCAwLjcpIi8+CjxyZWN0IHg9IjgwIiB5PSIxMjAiIHdpZHRoPSIxNDAiIGhlaWdodD0iOCIgZmlsbD0icmdiYSgxMjEsIDY5LCA1NiwgMC43KSIvPgo8dGV4dCB4PSIxNTAiIHk9IjI2MCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpIiBmb250LXNpemU9IjI4IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5FZHVjYXRlZDwvdGV4dD4KPC9zdmc+',
      category: 'Memoir',
      description: 'A powerful memoir of education as the path from a survivalist family to Harvard.'
    },
    { 
      id: 15, 
      title: 'The Seven Husbands of Evelyn Hugo', 
      author: 'Taylor Jenkins Reid', 
      price: 15.99,
      rating: 4.7,
      reviews: 52143,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImV2ZWx5biIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNkZjM5YTc7c3RvcC1vcGFjaXR5OjEiIC8+CjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2Y0N2FjMjtzdG9wLW9wYWNpdHk6MSIgLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0idXJsKCNldmVseW4pIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEyMCIgcj0iNTAiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC42KSIvPgo8Y2lyY2xlIGN4PSIxMzAiIGN5PSIxMDAiIHI9IjE1IiBmaWxsPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOCkiLz4KPGNpcmNsZSBjeD0iMTcwIiBjeT0iMTAwIiByPSIxNSIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjgpIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMjQwIiBmaWxsPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOSkiIGZvbnQtc2l6ZT0iMTYiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9ImJvbGQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkV2ZWx5biBIdWdvPC90ZXh0Pgo8dGV4dCB4PSIxNTAiIHk9IjI3MCIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpIiBmb250LXNpemU9IjE2IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TZXZlbiBIdXNiYW5kczwvdGV4dD4KPC9zdmc+',
      category: 'Historical Fiction',
      description: 'The captivating story of a reclusive Hollywood icon finally ready to tell the truth.'
    }
  ];


  const categories = ['All', 'Fantasy', 'Classic', 'Dystopian', 'Romance', 'Sci-Fi', 'Self-Help', 'Fiction', 'Non-Fiction', 'Thriller', 'Memoir', 'Historical Fiction'  ];


  const [selectedCategory, setSelectedCategory] = useState('All');


  const searchBooks = (query) => {
    let filtered = mockBooks.filter(book => 
      book.title.toLowerCase().includes(query.toLowerCase()) ||
      book.author.toLowerCase().includes(query.toLowerCase()) ||
      book.category.toLowerCase().includes(query.toLowerCase())
    );
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(book => book.category === selectedCategory);
    }
    
    return filtered;
  };


  const toggleFavorite = (bookId) => {
    setFavorites(prev => 
      prev.includes(bookId) 
        ? prev.filter(id => id !== bookId)
        : [...prev, bookId]
    );
  };


  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };


  const handleOrderSubmit = () => {
    if (!selectedBook && !uploadedImage) {
      alert('Please select a book or upload an image');
      return;
    }
    if (!userInfo.name || !userInfo.email) {
      alert('Please fill in your contact details');
      return;
    }


    const newOrder = {
      id: Date.now(),
      book: selectedBook,
      image: uploadedImage,
      quantity: quantity,
      userInfo: userInfo,
      timestamp: new Date().toISOString(),
      total: selectedBook ? selectedBook.price * quantity : 0
    };


    setOrders([...orders, newOrder]);
    setOrderConfirmation(newOrder);
    setCurrentView('confirmation');
    
    // Reset form
    setSelectedBook(null);
    setQuantity(1);
    setUploadedImage(null);
    setUserInfo({ name: '', email: '', phone: '' });
  };


  const handleChatSubmit = () => {
    if (!chatInput.trim()) return;


    const newMessage = { id: Date.now(), text: chatInput, sender: 'user' };
    setChatMessages([...chatMessages, newMessage]);


    setTimeout(() => {
      let botResponse = '';
      const input = chatInput.toLowerCase();
      
      if (input.includes('harry potter')) {
        const quantity = extractQuantity(input);
        const book = mockBooks.find(b => b.title.toLowerCase().includes('harry potter'));
        if (book) {
          const order = {
            id: Date.now(),
            book: book,
            quantity: quantity,
            userInfo: { name: 'Chat User', email: 'chat@example.com', phone: '' },
            timestamp: new Date().toISOString(),
            total: book.price * quantity
          };
          setOrders(prev => [...prev, order]);
          botResponse = `✨ Excellent choice! I've added ${quantity} copy(ies) of "${book.title}" to your order. Total: $${(book.price * quantity).toFixed(2)}. This magical adventure awaits! 🪄`;
        }
      } else if (input.includes('dune')) {
        const quantity = extractQuantity(input);
        const book = mockBooks.find(b => b.title.toLowerCase().includes('dune'));
        if (book) {
          const order = {
            id: Date.now(),
            book: book,
            quantity: quantity,
            userInfo: { name: 'Chat User', email: 'chat@example.com', phone: '' },
            timestamp: new Date().toISOString(),
            total: book.price * quantity
          };
          setOrders(prev => [...prev, order]);
          botResponse = `🌌 Amazing! I've added ${quantity} copy(ies) of "${book.title}" to your order. Total: $${(book.price * quantity).toFixed(2)}. The spice must flow! 🏜️`;
        }
      } else if (input.includes('recommend') || input.includes('suggest')) {
        botResponse = '📚 I recommend these fantastic books: Harry Potter for fantasy magic, Dune for epic sci-fi, or Atomic Habits for personal growth. What genre interests you most?';
      } else if (input.includes('order') || input.includes('book')) {
        botResponse = '🎯 I can help you order books! Try saying "I want 2 copies of Harry Potter" or "Recommend me a good book" and I\'ll assist you!';
      } else {
        botResponse = '👋 Welcome to Bookify! I\'m your personal book assistant. I can help you find and order amazing books. What are you in the mood to read today?';
      }


      setChatMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
    }, 1000);


    setChatInput('');
  };


  const extractQuantity = (text) => {
    const match = text.match(/(\d+)/);
    return match ? parseInt(match[1]) : 1;
  };


  const handleAdminLogin = () => {
    if (adminEmail === 'admin@bookify.com' && adminPassword === 'admin123') {
      setIsAdmin(true);
      setCurrentView('admin');
    } else {
      alert('Invalid admin credentials');
    }
  };


  const NavBar = () => (
    <nav className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <BookOpen className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">
                Bookify
              </h1>
              <p className="text-xs text-blue-100">Your Literary Universe</p>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button 
              onClick={() => setCurrentView('home')}
              className={`px-4 py-2 rounded-full transition-all duration-300 flex items-center space-x-1 ${
                currentView === 'home' 
                  ? 'bg-white/30 shadow-lg' 
                  : 'hover:bg-white/20'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Books</span>
            </button>
            
            <button 
              onClick={() => setCurrentView('chat')}
              className={`px-4 py-2 rounded-full transition-all duration-300 flex items-center space-x-1 ${
                currentView === 'chat' 
                  ? 'bg-white/30 shadow-lg' 
                  : 'hover:bg-white/20'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              <span>AI Assistant</span>
            </button>
            
            <button 
              onClick={() => setCurrentView('admin-login')}
              className={`px-4 py-2 rounded-full transition-all duration-300 flex items-center space-x-1 ${
                currentView === 'admin-login' 
                  ? 'bg-white/30 shadow-lg' 
                  : 'hover:bg-white/20'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );


  const HeroSection = () => (
    <div className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-pink-400/10 rounded-full blur-xl"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
          Discover Your Next Great Read
        </h1>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
          From timeless classics to modern bestsellers, find the perfect book for every mood and moment. 
          Your literary adventure starts here.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur">
            <Star className="w-5 h-5 text-yellow-400" />
            <span>Curated Collection</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur">
            <Zap className="w-5 h-5 text-green-400" />
            <span>Instant Delivery</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur">
            <MessageCircle className="w-5 h-5 text-blue-400" />
            <span>AI Recommendations</span>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for books, authors, genres..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 text-gray-800 shadow-xl focus:ring-4 focus:ring-purple-300 border-0 text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <button className="bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-black font-bold px-8 py-4 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300">
            <Search className="w-5 h-5 inline mr-2" />
            Search Books
          </button>
        </div>
      </div>
    </div>
  );


  const BookCard = ({ book }) => (
    <div className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden">
      <div className="relative">
        <img 
          src={book.image} 
          alt={book.title}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <button 
          onClick={() => toggleFavorite(book.id)}
          className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-300 ${
            favorites.includes(book.id) 
              ? 'bg-red-500 text-white' 
              : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'
          }`}
        >
          <Heart className={`w-5 h-5 ${favorites.includes(book.id) ? 'fill-current' : ''}`} />
        </button>
        
        <div className="absolute top-4 left-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {book.category}
        </div>
        
        <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full backdrop-blur">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-semibold">{book.rating}</span>
            <span className="text-xs text-gray-300">({book.reviews})</span>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="font-bold text-xl text-gray-800 mb-2 line-clamp-2">{book.title}</h3>
        <p className="text-gray-600 mb-2 font-medium">{book.author}</p>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{book.description}</p>
        
        <div className="flex justify-between items-center mb-4">
          <div className="text-2xl font-bold text-green-600">${book.price}</div>
        </div>
        
        <button
          onClick={() => setSelectedBook(book)}
          className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
            selectedBook?.id === book.id
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
              : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl'
          }`}
        >
          <ShoppingCart className="w-5 h-5" />
          <span>{selectedBook?.id === book.id ? 'Selected!' : 'Add to Cart'}</span>
        </button>
      </div>
    </div>
  );


  const HomeView = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <HeroSection />
      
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
            <BookCard key={book.id} book={book} />
          ))}
        </div>


        {/* Order Form */}
        {(selectedBook || uploadedImage) && (
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8 mb-8">
            <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Complete Your Order
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Order Summary */}
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-2xl">
                <h3 className="text-xl font-semibold mb-4">📦 Order Summary</h3>
                
                {selectedBook && (
                  <div className="flex space-x-4 mb-4">
                    <img src={selectedBook.image} alt={selectedBook.title} className="w-20 h-24 object-cover rounded-lg shadow-md" />
                    <div className="flex-1">
                      <h4 className="font-semibold">{selectedBook.title}</h4>
                      <p className="text-gray-600">{selectedBook.author}</p>
                      <p className="text-green-600 font-bold">${selectedBook.price}</p>
                    </div>
                  </div>
                )}
                
                {uploadedImage && !selectedBook && (
                  <div className="flex space-x-4 mb-4">
                    <img src={uploadedImage} alt="Uploaded book" className="w-20 h-24 object-cover rounded-lg shadow-md" />
                    <div className="flex-1">
                      <h4 className="font-semibold">Custom Book Upload</h4>
                      <p className="text-gray-600">Image provided</p>
                    </div>
                  </div>
                )}
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Quantity:</span>
                    <span className="font-semibold">{quantity}</span>
                  </div>
                  {selectedBook && (
                    <div className="flex justify-between text-lg font-bold text-green-600 border-t pt-2">
                      <span>Total:</span>
                      <span>${(selectedBook.price * quantity).toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </div>


              {/* User Form */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name *</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={userInfo.name}
                    onChange={(e) => setUserInfo({...userInfo, name: e.target.value})}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    value={userInfo.email}
                    onChange={(e) => setUserInfo({...userInfo, email: e.target.value})}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={userInfo.phone}
                    onChange={(e) => setUserInfo({...userInfo, phone: e.target.value})}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all"
                  />
                </div>
                
                <button
                  onClick={handleOrderSubmit}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-4 rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3"
                >
                  <ShoppingCart className="w-6 h-6" />
                  <span>Place Order Now</span>
                </button>
              </div>
            </div>
          </div>
        )}


        {/* Upload Section */}
        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl p-8">
          <h3 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            📸 Can't Find Your Book?
          </h3>
          <p className="text-center text-gray-600 mb-6">Upload a picture of the book cover and we'll help you order it!</p>
          
          <div className="border-2 border-dashed border-purple-300 rounded-2xl p-8 text-center hover:border-purple-400 transition-colors">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="image-upload"
            />
            <label htmlFor="image-upload" className="cursor-pointer">
              {uploadedImage ? (
                <div className="space-y-4">
                  <img src={uploadedImage} alt="Uploaded cover" className="max-w-32 mx-auto rounded-lg shadow-lg" />
                  <p className="text-green-600 font-semibold">✨ Perfect! Image uploaded successfully</p>
                  <p className="text-sm text-gray-500">Click to change image</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-purple-100 to-blue-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto">
                    <Upload className="w-10 h-10 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-700">Drop your book cover here</p>
                    <p className="text-gray-500">or click to browse</p>
                  </div>
                </div>
              )}
            </label>
          </div>
        </div>
      </div>
    </div>
  );


  const ChatView = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 py-8">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 p-3 rounded-full">
                <MessageCircle className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">AI Book Assistant</h2>
                <p className="text-blue-100">Your personal reading companion</p>
              </div>
            </div>
          </div>
          
          {/* Chat Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {chatMessages.length === 0 && (
              <div className="text-center py-12">
                <div className="bg-gradient-to-r from-purple-100 to-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-10 h-10 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Welcome to BookifyAI! ✨</h3>
                <p className="text-gray-600 mb-6">I'm here to help you discover and order amazing books!</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-4 rounded-xl">
                    <p className="font-semibold mb-1">Try saying:</p>
                    <p className="text-sm opacity-90">"I want 2 copies of Harry Potter"</p>
                  </div>
                  <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-4 rounded-xl">
                    <p className="font-semibold mb-1">Or ask:</p>
                    <p className="text-sm opacity-90">"Recommend me a good sci-fi book"</p>
                  </div>
                </div>
              </div>
            )}
            
            {chatMessages.map(message => (
              <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                  message.sender === 'user' 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                    : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800'
                } shadow-lg`}>
                  <p className="text-sm leading-relaxed">{message.text}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Chat Input */}
          <div className="p-6 bg-gray-50 border-t">
            <div className="flex space-x-3">
              <input
                type="text"
                placeholder="Ask me about books or place an order..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleChatSubmit()}
                className="flex-1 p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all"
              />
              <button
                onClick={handleChatSubmit}
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
              >
                <span>Send</span>
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );


  const AdminLoginView = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Admin Portal
            </h2>
            <p className="text-gray-600 mt-2">Secure access to order management</p>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                placeholder="admin@bookify.com"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all"
              />
            </div>
            
            <button
              onClick={handleAdminLogin}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-4 rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Access Dashboard
            </button>
            
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-600 text-center">
                <span className="font-semibold">Demo Credentials:</span><br />
                Email: admin@bookify.com<br />
                Password: admin123
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );


  const AdminView = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Admin Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-8">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold mb-2">Admin Dashboard</h2>
                <p className="text-blue-100">Manage all book orders and customer requests</p>
              </div>
              <button
                onClick={() => {setIsAdmin(false); setCurrentView('home');}}
                className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-xl transition-all duration-300 flex items-center space-x-2"
              >
                <User className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white/10 p-6 rounded-2xl backdrop-blur">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-400 w-12 h-12 rounded-full flex items-center justify-center">
                    <ShoppingCart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{orders.length}</p>
                    <p className="text-blue-100">Total Orders</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 p-6 rounded-2xl backdrop-blur">
                <div className="flex items-center space-x-3">
                  <div className="bg-yellow-400 w-12 h-12 rounded-full flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{orders.reduce((sum, order) => sum + order.quantity, 0)}</p>
                    <p className="text-blue-100">Books Ordered</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 p-6 rounded-2xl backdrop-blur">
                <div className="flex items-center space-x-3">
                  <div className="bg-pink-400 w-12 h-12 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">${orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}</p>
                    <p className="text-blue-100">Total Revenue</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Orders Table */}
          <div className="p-8">
            {orders.length === 0 ? (
              <div className="text-center py-12">
                <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingCart className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No Orders Yet</h3>
                <p className="text-gray-500">Orders will appear here when customers place them.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left p-4 font-semibold text-gray-700 rounded-l-xl">Order</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Book Details</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Customer</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Quantity</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Total</th>
                      <th className="text-left p-4 font-semibold text-gray-700 rounded-r-xl">Date</th>
                    </tr>
                  </thead>
                  <tbody className="space-y-2">
                    {orders.map((order, index) => (
                      <tr key={order.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}>
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm">
                              {index + 1}
                            </div>
                            <span className="font-mono text-sm text-gray-600">#{order.id}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            {order.book ? (
                              <>
                                <img src={order.book.image} alt={order.book.title} className="w-12 h-16 object-cover rounded-lg shadow-md" />
                                <div>
                                  <p className="font-semibold text-gray-800">{order.book.title}</p>
                                  <p className="text-sm text-gray-600">{order.book.author}</p>
                                </div>
                              </>
                            ) : (
                              <div className="flex items-center space-x-3">
                                <div className="w-12 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                                  <Upload className="w-6 h-6 text-gray-400" />
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-800">Custom Upload</p>
                                  <p className="text-sm text-gray-600">Image provided</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="p-4">
                          <div>
                            <p className="font-semibold text-gray-800">{order.userInfo.name}</p>
                            <p className="text-sm text-gray-600">{order.userInfo.email}</p>
                            {order.userInfo.phone && (
                              <p className="text-sm text-gray-500">{order.userInfo.phone}</p>
                            )}
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
                            {order.quantity}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-lg font-bold text-green-600">${order.total.toFixed(2)}</span>
                        </td>
                        <td className="p-4">
                          <p className="text-sm text-gray-600">{new Date(order.timestamp).toLocaleDateString()}</p>
                          <p className="text-xs text-gray-500">{new Date(order.timestamp).toLocaleTimeString()}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );


  const ConfirmationView = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Success Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-8 text-center">
            <div className="bg-white/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Order Confirmed! 🎉</h2>
            <p className="text-green-100">Your literary adventure is on its way!</p>
          </div>
          
          {/* Order Details */}
          <div className="p-8">
            {orderConfirmation && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-2xl">
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <ShoppingCart className="w-6 h-6 mr-2 text-blue-600" />
                    Order Details
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Order ID</p>
                      <p className="font-mono font-semibold">#{orderConfirmation.id}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Order Date</p>
                      <p className="font-semibold">{new Date(orderConfirmation.timestamp).toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  {orderConfirmation.book && (
                    <div className="mt-6 flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm">
                      <img src={orderConfirmation.book.image} alt={orderConfirmation.book.title} className="w-16 h-20 object-cover rounded-lg shadow-md" />
                      <div className="flex-1">
                        <h4 className="font-bold text-lg">{orderConfirmation.book.title}</h4>
                        <p className="text-gray-600">{orderConfirmation.book.author}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="text-sm text-gray-500">Qty: {orderConfirmation.quantity}</span>
                          <span className="text-lg font-bold text-green-600">${orderConfirmation.total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {orderConfirmation.image && !orderConfirmation.book && (
                    <div className="mt-6 flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm">
                      <img src={orderConfirmation.image} alt="Custom book" className="w-16 h-20 object-cover rounded-lg shadow-md" />
                      <div className="flex-1">
                        <h4 className="font-bold text-lg">Custom Book Order</h4>
                        <p className="text-gray-600">Image provided for identification</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="text-sm text-gray-500">Qty: {orderConfirmation.quantity}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl">
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <User className="w-6 h-6 mr-2 text-purple-600" />
                    Customer Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Name</p>
                      <p className="font-semibold">{orderConfirmation.userInfo.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Email</p>
                      <p className="font-semibold">{orderConfirmation.userInfo.email}</p>
                    </div>
                    {orderConfirmation.userInfo.phone && (
                      <div className="md:col-span-2">
                        <p className="text-sm text-gray-600 mb-1">Phone</p>
                        <p className="font-semibold">{orderConfirmation.userInfo.phone}</p>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="text-center space-y-4">
                  <p className="text-gray-600">
                    📧 A confirmation email has been sent to your inbox with all the details.
                  </p>
                  <p className="text-sm text-gray-500">
                    Expected delivery: 3-5 business days
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setCurrentView('home')}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-4 rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <BookOpen className="w-5 h-5" />
                    <span>Order More Books</span>
                  </button>
                  
                  <button
                    onClick={() => setCurrentView('chat')}
                    className="flex-1 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-bold py-4 rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Chat with AI</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );


  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      {currentView === 'home' && <HomeView />}
      {currentView === 'chat' && <ChatView />}
      {currentView === 'admin-login' && !isAdmin && <AdminLoginView />}
      {currentView === 'admin' && isAdmin && <AdminView />}
      {currentView === 'confirmation' && <ConfirmationView />}
    </div>
  );
};


export default Bookify;
                