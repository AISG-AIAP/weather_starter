import { StoreProvider } from './state/store';
import { ThemeProvider } from './theme/ThemeProvider';
import { SkyProvider } from './theme/SkyProvider';
import { Layout } from './components/Layout';

export function App() {
  return (
    <ThemeProvider>
      <StoreProvider>
        <SkyProvider>
          <Layout />
        </SkyProvider>
      </StoreProvider>
    </ThemeProvider>
  );
}
