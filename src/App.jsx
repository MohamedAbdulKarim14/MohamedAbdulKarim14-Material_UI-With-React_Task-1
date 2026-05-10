import ResponsiveLayout from './components/ResponsiveLayout';
import MainContent from './components/MainContent';
import { ThemeContextProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeContextProvider>
      <ResponsiveLayout>
        <MainContent />
      </ResponsiveLayout>
    </ThemeContextProvider>
  );
}

export default App;
