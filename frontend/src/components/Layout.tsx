import { Sidebar } from './Sidebar';
import { Hero } from './Hero';
import { ThemeSelector } from './ThemeSelector';
import { SkyBackdrop } from './SkyBackdrop';

export function Layout() {
  return (
    <div className="flex h-full min-h-screen w-full">
      <SkyBackdrop />
      <Sidebar />
      <Hero />
      <ThemeSelector />
    </div>
  );
}
