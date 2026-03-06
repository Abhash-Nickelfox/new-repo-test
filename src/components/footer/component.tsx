'use client';


export default function Footer() {
  return (
    <footer className="bg-gray-200 text-gray-600 p-4 text-center">
      <div className="container mx-auto">
        <p>2024 XYZ. All rights reserved.</p>
        <ul className="flex justify-center space-x-4 mt-4">
          <li>
            <a href="#" className="text-gray-600 hover:text-gray-900">
              About
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-600 hover:text-gray-900">
              Contact
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-600 hover:text-gray-900">
              Terms
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
