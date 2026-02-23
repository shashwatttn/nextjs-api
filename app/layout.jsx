// app/layout.js
import './globals.css';

export const metadata = {
  title: 'Teacher & Student Management',
  description: 'Next.js CRUD Demo with JSON files',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}