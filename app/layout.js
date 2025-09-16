export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <script src="https://cdn.tailwindcss.com"></script>
      <body>
        <header class="bg-white shadow-md py-4 px-6">
          <div class="container mx-auto flex justify-between items-center">
            <h1 class="text-2xl font-bold text-indigo-600">MyWebsite</h1>
          </div>
        </header>
        {children}
        <footer class="bg-gray-900 text-white py-6 px-4">
          <div class="container mx-auto text-center">
            <p>&copy; 2025 MyWebsite. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

export const metadata = {
  title: {
    template: "%s | Editing",
    default: "Agency",
  },
};
