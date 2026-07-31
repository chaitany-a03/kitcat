import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { MusicProvider } from './context/MusicContext';
import { router } from './router';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <MusicProvider>
        <RouterProvider router={router} />
      </MusicProvider>
    </ThemeProvider>
  );
};

export default App;
