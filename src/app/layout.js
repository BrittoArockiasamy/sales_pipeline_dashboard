// app/layout.js
import '../styles/globals.css';
import Navbar from '../components/Navbar';
import { SalesDataProvider } from './upload/context/SalesDataContext'; // ✅ import provider

export const metadata = {
  title: 'Sales Pipeline Dashboard',
  description: 'Upload and analyze Excel files with visual insights',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen font-sans">
        <SalesDataProvider> {/* ✅ Wrap with context provider */}
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            {children}
          </main>
        </SalesDataProvider>
      </body>
    </html>
  );
}
