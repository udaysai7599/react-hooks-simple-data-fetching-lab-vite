import React, { useState, useEffect } from 'react';

/**
 * App Component - Random Dog Image Fetcher
 * 
 * This component demonstrates React hooks usage by fetching and displaying
 * random dog images from the Dog CEO API. It includes loading states and
 * user interaction through a button to fetch new images.
 * 
 * Features:
 * - Automatically loads a random dog image on component mount
 * - Displays loading message during API requests
 * - Allows users to fetch new images via button click
 * - Error handling for failed API requests
 */
function App() {
  // State to store the current dog image URL
  const [dogImage, setDogImage] = useState('');
  
  // State to track loading status for better UX
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Fetches a random dog image from the Dog CEO API
   * Updates both loading state and image URL state
   * Includes error handling for network issues
   */
  const fetchDogImage = async () => {
    setIsLoading(true);
    try {
      // Make GET request to Dog CEO API for random dog image
      const response = await fetch('https://dog.ceo/api/breeds/image/random');
      const data = await response.json();
      
      // Update state with the image URL from API response
      setDogImage(data.message);
    } catch (error) {
      console.error('Error fetching dog image:', error);
    } finally {
      // Always set loading to false when request completes
      setIsLoading(false);
    }
  };

  /**
   * useEffect hook to fetch initial dog image when component mounts
   * Empty dependency array ensures this only runs once
   */
  useEffect(() => {
    fetchDogImage();
  }, []);

  /**
   * Event handler for button click
   * Triggers a new API call to fetch a different random dog image
   */
  const handleButtonClick = () => {
    fetchDogImage();
  };

  // Conditional rendering based on loading state
  return (
    <div>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <img src={dogImage} alt="A Random Dog" />
      )}
      <button onClick={handleButtonClick}>Get New Dog Image</button>
    </div>
  );
}

export default App;
