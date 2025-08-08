export function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-5">
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Chemi Net</h3>
            <p className="text-sm text-blue-100">
              Leading distributor of chemical products and laboratory solutions in Egypt and the Middle East for over two decades.
            </p>
            <div className="flex space-x-4">
              {/* Social Media Links */}
              <a href="#" className="text-white hover:text-blue-200">
                <span className="sr-only">Facebook</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="text-white hover:text-blue-200">
                <span className="sr-only">LinkedIn</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4" height="12" x="2" y="9"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a href="#" className="text-white hover:text-blue-200">
                <span className="sr-only">Twitter</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Products</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-blue-100 hover:text-white">Chemicals</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Laboratory Furniture</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Industrial Equipment</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Research Reagents</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Safety Equipment</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-blue-100 hover:text-white">Chemical Distribution</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Technical Consultation</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Quality Assurance</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Laboratory Design</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Custom Solutions</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Industries</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-blue-100 hover:text-white">Pharmaceuticals</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Research Institutions</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Food & Beverage</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Oil & Gas</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Manufacturing</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-blue-100 hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Terms of Service</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Cookie Policy</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Safety Data Sheets</a></li>
              <li><a href="#" className="text-blue-100 hover:text-white">Compliance</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-10 border-t border-blue-800 pt-6 flex flex-col md:flex-row justify-between">
          <p className="text-sm text-blue-200">
            © 2024 Chemi Net. All rights reserved.
          </p>
          <p className="text-sm text-blue-200 mt-2 md:mt-0">
            Designed and developed with care for the chemical industry.
          </p>
        </div>
      </div>
    </footer>
  );
}