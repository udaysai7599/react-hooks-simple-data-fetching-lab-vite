# React Simple Data Fetching Lab - Completed

## Application Overview

This React application demonstrates data fetching using hooks by displaying random dog images from the Dog CEO API. The app showcases modern React patterns including the `useEffect` hook for side effects and `useState` for state management.

## Features

- **Automatic Loading**: Fetches and displays a random dog image when the app first loads
- **Interactive Updates**: Users can click a button to fetch new random dog images
- **Loading States**: Shows "Loading..." message during API requests for better user experience
- **Error Handling**: Gracefully handles network errors and API failures
- **Responsive Design**: Clean, simple interface that works across devices

## Screenshots

![alt text](image.png)

![alt text](image-1.png)

## Technical Implementation

### Components
- **App Component**: Main component that manages state and handles API calls

### State Management
- `dogImage`: Stores the current dog image URL
- `isLoading`: Tracks loading status for conditional rendering

### API Integration
- Uses the free Dog CEO API endpoint: `https://dog.ceo/api/breeds/image/random`
- Implements async/await pattern for clean asynchronous code
- Includes proper error handling for network failures

### React Hooks Used
- `useState`: For managing component state
- `useEffect`: For side effects (initial data fetching)

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation
1. Clone the repository:
```bash
git clone [your-repo-url]
cd react-hooks-simple-data-fetching-lab-vite
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173` to view the app

### Running Tests
```bash
npm run test
```

## Development Process

This project was built following React best practices:

1. **Component Design**: Single responsibility principle with clear state management
2. **Error Handling**: Robust error handling for API failures
3. **User Experience**: Loading states and intuitive interactions
4. **Code Quality**: Well-commented code with clear function purposes
5. **Testing**: All requirements validated through automated tests

## Learning Outcomes

- Understanding of React hooks (`useState`, `useEffect`)
- Asynchronous JavaScript with async/await
- API integration and data fetching patterns
- Component lifecycle management
- State management and conditional rendering
- Error handling in React applications

## Future Enhancements

Potential improvements could include:
- Dog breed selection dropdown
- Image favorites functionality
- Image download capability
- Multiple image gallery view
- Breed information display



## Acknowledgments

- [Dog CEO API](https://dog.ceo/dog-api/) for providing the random dog images
- React team for the excellent hooks API
- Vite for fast development experience