import { useTheme } from '../context/themeContext';
import Button from './ui/Button';

// Switches between the light and dark theme. Reads the theme from context.
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button variant="secondary" size="sm" onClick={toggleTheme} aria-label="Toggle theme">
      {theme === 'light' ? 'Dark theme' : 'Light theme'}
    </Button>
  );
}

export default ThemeToggle;
