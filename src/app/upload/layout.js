import { SalesDataProvider } from './context/SalesDataContext';

export default function UploadLayout({ children }) {
  return <SalesDataProvider>{children}</SalesDataProvider>;
}
