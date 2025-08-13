import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI with your API key
if (!process.env.REACT_APP_GEMINI_API_KEY) {
  console.error('Gemini API key is missing! Check your .env file');
}

let genAI;
let model;

try {
  genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
  model = genAI.getGenerativeModel({ model: "gemini-pro" });
  console.log('Gemini AI initialized successfully');
} catch (error) {
  console.error('Failed to initialize Gemini AI:', error);
}

// Context for the AI about the bookstore
const SYSTEM_CONTEXT = `You are BookifyAI, a helpful and friendly bookstore assistant. You help users:
- Find and recommend books based on their interests
- Process book orders
- Answer questions about books, authors, and genres
- Provide detailed book information
- Help with book-related queries

You have access to our book catalog with details like titles, authors, prices, and genres.
Always be friendly, concise, and helpful in your responses.`;

export async function generateGeminiResponse(userInput, bookCatalog) {
  if (!model) {
    console.error('Gemini model not initialized');
    return "I apologize, but the AI service is not properly initialized. Please check the console for details.";
  }

  try {
    console.log('Generating response for input:', userInput);
    
    // Prepare the prompt
    const prompt = `${SYSTEM_CONTEXT}\n\nBook Catalog:\n${JSON.stringify(bookCatalog, null, 2)}\n\nUser: ${userInput}`;

    // Generate content
    console.log('Sending request to Gemini AI...');
    const result = await model.generateContent(prompt);
    console.log('Received response from Gemini AI');
    
    if (!result || !result.response) {
      console.error('Invalid response from Gemini:', result);
      throw new Error('Invalid response from AI service');
    }

    const response = await result.response;
    const text = response.text();
    console.log('Generated response:', text);
    return text;
  } catch (error) {
    console.error('Error generating Gemini response:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      apiKey: process.env.REACT_APP_GEMINI_API_KEY ? 'Present' : 'Missing'
    });
    return "I apologize, but I'm having trouble processing your request at the moment. Please try again.";
  }
}
