import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  MapPinIcon, 
  Bars3Icon, 
  XMarkIcon,
  PhoneIcon,
  ClockIcon,
  UserCircleIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  HomeIcon
} from "@heroicons/react/24/solid";
import TopTicker from "./TopTicker";
import AuthPopup from "./AuthPopup";

export default function Header({ user, setUser }) {
  const [active, setActive] = useState("home");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthOpen, setAuthOpen] = useState(false);
  const dropdownTimeout = useRef(null);
  const locationTimeout = useRef(null);
  const locationRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const [selectedLocation, setSelectedLocation] = useState("Select Location");
  const locations = [
    { name: "Varanasi" },
    { name: "Chakia" },
    { name: "Bhadohi" },
    { name: "Pandit Deen Dayal Upadhyaya Nagar" }
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const searchRef = useRef(null);

  const placeholderExamples = [
    "Search 'women' for Women's Salon...",
    "Search 'men' for Men's Services...",
    "Search 'facial' for Skincare...",
    "Search 'hair' for Hair Treatments...",
    "Search 'nail' for Nail Art...",
    "Search 'bridal' for Wedding Makeup...",
    "Search 'massage' for Body Treatments...",
    "Search 'eyebrow' for Threading..."
  ];

  // Rotate placeholder examples every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholderExamples.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    // Main Categories from Services component
    { name: "Women's Salon & Spa", keywords: ["women", "woman", "ladies", "female", "salon", "spa", "hair", "facial", "massage"], category: "salon" },
    { name: "Men's Salon & Massage", keywords: ["men", "man", "male", "gents", "salon", "massage", "haircut", "beard", "styling"], category: "salon" },
    { name: "Skincare & Facial", keywords: ["skin", "face", "facial", "skincare", "cleansing", "anti-aging", "glow"], category: "skincare" },
    { name: "Hair Treatments", keywords: ["hair", "treatment", "spa", "keratin", "coloring", "color", "dye", "style"], category: "hair" },
    { name: "Nail Art", keywords: ["nail", "nails", "art", "manicure", "pedicure", "polish", "extension"], category: "nails" },
    { name: "Bridal Makeup", keywords: ["bridal", "bride", "wedding", "makeup", "party", "occasion", "special"], category: "makeup" },
    { name: "Eyebrow & Lashes", keywords: ["eyebrow", "brow", "lash", "lashes", "threading", "tinting", "extension"], category: "beauty" },
    { name: "Body Treatments", keywords: ["body", "massage", "scrub", "wrap", "therapy", "relaxation", "spa"], category: "body" },
    
    // Additional Popular Services
    { name: "Haircut & Styling", keywords: ["haircut", "cut", "style", "styling", "trim", "layer", "bob", "short", "long"], category: "hair" },
    { name: "Deep Cleansing Facial", keywords: ["deep", "clean", "cleansing", "facial", "blackhead", "pore", "acne"], category: "skincare" },
    { name: "Waxing Services", keywords: ["wax", "waxing", "hair removal", "remove", "smooth", "body", "leg", "arm"], category: "body" },
    { name: "Pedicure & Manicure", keywords: ["pedicure", "manicure", "nails", "feet", "hands", "polish", "care"], category: "nails" },
    { name: "Anti-Aging Treatment", keywords: ["anti", "aging", "wrinkle", "fine lines", "youth", "mature", "age"], category: "skincare" },
    { name: "Hair Coloring", keywords: ["color", "coloring", "dye", "highlight", "lowlight", "blonde", "brunette"], category: "hair" },
    { name: "Threading Services", keywords: ["thread", "threading", "eyebrow", "upper lip", "chin", "forehead"], category: "beauty" }
  ];

  // Close dropdowns, mobile menu and search if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setLocationOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Enhanced search functionality with fuzzy matching
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() && query.length >= 2) {
      const searchTerm = query.toLowerCase().trim();
      
      const filtered = services.filter(service => {
        // Check if service name contains the search term
        const nameMatch = service.name.toLowerCase().includes(searchTerm);
        
        // Check if any keyword matches (fuzzy matching)
        const keywordMatch = service.keywords.some(keyword => 
          keyword.toLowerCase().includes(searchTerm) || 
          searchTerm.includes(keyword.toLowerCase())
        );
        
        // Check for partial matches (2+ characters)
        const partialMatch = service.keywords.some(keyword => {
          const keywordLower = keyword.toLowerCase();
          // Match if search term starts with keyword or keyword starts with search term
          return keywordLower.startsWith(searchTerm) || searchTerm.startsWith(keywordLower.slice(0, 3));
        });
        
        return nameMatch || keywordMatch || partialMatch;
      });
      
      // Sort results by relevance
      const sortedResults = filtered.sort((a, b) => {
        const aNameMatch = a.name.toLowerCase().includes(searchTerm);
        const bNameMatch = b.name.toLowerCase().includes(searchTerm);
        
        // Prioritize exact name matches
        if (aNameMatch && !bNameMatch) return -1;
        if (!aNameMatch && bNameMatch) return 1;
        
        // Then by keyword relevance
        const aKeywordExact = a.keywords.some(k => k.toLowerCase() === searchTerm);
        const bKeywordExact = b.keywords.some(k => k.toLowerCase() === searchTerm);
        
        if (aKeywordExact && !bKeywordExact) return -1;
        if (!aKeywordExact && bKeywordExact) return 1;
        
        return 0;
      });
      
      setSearchResults(sortedResults);
      setShowSearchResults(true);
    } else {
      setSearchResults([]);
      setShowSearchResults(false);
    }
  };

  const handleServiceSelect = (service) => {
    setSearchQuery(service.name);
    setShowSearchResults(false);
    setMobileMenuOpen(false);
    // Navigate to services section
    const element = document.querySelector('#services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToHome = () => {
    // Scroll to top of page (hero section)
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    setDropdownOpen(false);
    navigate("/");
  };

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setAuthOpen(false);
  };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActive(href.replace('#', ''));
      setMobileMenuOpen(false);
    }
  };

  if (location.pathname === "/profile") return null;

  return (
    <header className="fixed w-full z-50 bg-slate-50/95 backdrop-blur-md shadow-lg border-b border-slate-200/50">
      <TopTicker />

      {/* Main Header */}
      <div className="bg-gradient-to-r from-slate-50 via-stone-50 to-neutral-50">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          {/* Mobile Layout - Stacked */}
          <div className="lg:hidden">
            {/* Top Row: Logo, Location, Auth, Menu */}
            <div className="flex justify-between items-center h-12 sm:h-14">
              {/* Logo */}
              <div className="flex items-center flex-shrink-0">
                <img
                  src="/images/logo.png"
                  alt="Saundarya Beauty Studio"
                  onClick={() => navigate("/")}
                  className="h-6 sm:h-8 w-auto cursor-pointer transition-all duration-300 hover:brightness-110"
                />
              </div>
              
              {/* Right side: Location + Auth + Menu */}
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                {/* Location */}
                <div className="relative" ref={locationRef}>
                  <button
                    className="flex items-center px-2 py-1.5 bg-white/80 backdrop-blur-sm border border-slate-300/60 text-slate-600 rounded-lg hover:bg-slate-100/80 transition-all duration-300 text-xs font-medium shadow-sm"
                    onClick={() => setLocationOpen(!locationOpen)}
                  >
                    <MapPinIcon className="w-3 h-3 mr-1 text-slate-500" />
                    <span className="hidden sm:inline text-xs">{selectedLocation.split(' ')[0]}</span>
                    <span className="sm:hidden">Loc</span>
                    <ChevronDownIcon className={`w-3 h-3 ml-0.5 transition-transform duration-300 ${locationOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {locationOpen && (
                    <div className="absolute mt-2 right-0 w-48 bg-white/95 backdrop-blur-md border border-slate-200/70 rounded-xl shadow-2xl py-2 z-50">
                      {locations.map((loc, idx) => (
                        <button key={idx} onClick={() => { setSelectedLocation(loc.name); setLocationOpen(false); }} className="w-full text-left px-3 py-2 text-slate-700 hover:bg-slate-100/70 transition-all duration-200 text-sm">
                          <div className="font-medium">{loc.name}</div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Auth */}
                {!user ? (
                  <button onClick={() => setAuthOpen(true)} className="px-2 py-1.5 bg-gradient-to-r from-slate-800 to-slate-900 text-slate-100 rounded-lg hover:from-slate-900 hover:to-black transition-all duration-300 font-medium shadow-lg text-xs">
                    Login
                  </button>
                ) : (
                  <div ref={profileRef} className="relative">
                    <div className="flex items-center px-2 py-1.5 bg-white/80 backdrop-blur-sm border border-slate-300/60 rounded-lg cursor-pointer hover:bg-slate-100/80">
                      <img src="/images/avatar.jpg" alt="User" className="w-5 h-5 rounded-full" />
                    </div>
                  </div>
                )}
                
                {/* Mobile Menu Button */}
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-1.5 rounded-lg bg-white/80 backdrop-blur-sm border border-slate-300/60 text-slate-600 hover:bg-slate-100/80 transition-all duration-300">
                  {mobileMenuOpen ? <XMarkIcon className="w-4 h-4" /> : <Bars3Icon className="w-4 h-4" />}
                </button>
              </div>
            </div>
            
            {/* Bottom Row: Search Bar */}
            <div className="pb-2 pt-1">
              <div className="relative" ref={searchRef}>
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder={placeholderExamples[placeholderIndex]}
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() => searchQuery && setShowSearchResults(true)}
                  className="w-full pl-9 pr-4 py-2 bg-white/90 backdrop-blur-sm border border-slate-200/70 rounded-lg focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200/50 transition-all duration-300 text-sm placeholder-slate-400"
                />
                {/* Mobile Search Results */}
                {showSearchResults && searchResults.length > 0 && (
                  <div className="absolute top-full mt-1 w-full bg-white/95 backdrop-blur-md border border-slate-200/70 rounded-lg shadow-2xl py-1 z-50 max-h-40 overflow-y-auto">
                    {searchResults.map((service, idx) => (
                      <button key={idx} onClick={() => { handleServiceSelect(service); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 text-slate-700 hover:bg-slate-100/70 transition-all duration-200 text-sm">
                        <div className="font-medium">{service.name}</div>
                        <div className="text-xs text-slate-500 capitalize">{service.category} service</div>
                      </button>
                    ))}
                  </div>
                )}
                {showSearchResults && searchQuery && searchResults.length === 0 && (
                  <div className="absolute top-full mt-1 w-full bg-white/95 backdrop-blur-md border border-slate-200/70 rounded-lg shadow-2xl py-3 z-50">
                    <p className="text-center text-slate-500 text-sm">No services found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Desktop Layout - Single Row */}
          <div className="hidden lg:flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <img
                src="/images/logo.png"
                alt="Saundarya Beauty Studio"
                onClick={() => navigate("/")}
                className="h-12 w-auto cursor-pointer transition-all duration-300 hover:brightness-110"
              />
            </div>

            {/* Center: Search Bar */}
            <div className="hidden lg:flex flex-1 max-w-md mx-8" ref={searchRef}>
              <div className="relative w-full">
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder={placeholderExamples[placeholderIndex]}
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    onFocus={() => searchQuery && setShowSearchResults(true)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/90 backdrop-blur-sm border border-slate-200/70 rounded-xl focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200/50 transition-all duration-300 text-sm placeholder-slate-400"
                  />
                </div>
                
                {/* Search Results Dropdown */}
                {showSearchResults && searchResults.length > 0 && (
                  <div className="absolute top-full mt-2 w-full bg-white border border-purple-200 rounded-xl shadow-xl py-2 z-50 max-h-60 overflow-y-auto">
                    {searchResults.map((service, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleServiceSelect(service)}
                        className="w-full text-left px-4 py-3 text-slate-700 hover:bg-purple-50 transition-all duration-200 text-sm border-b border-purple-50 last:border-b-0 group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-slate-800 group-hover:text-purple-700">{service.name}</div>
                            <div className="text-xs text-slate-500 mt-0.5 capitalize">{service.category} service</div>
                          </div>
                          <MagnifyingGlassIcon className="w-4 h-4 text-slate-400 group-hover:text-purple-500" />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                
                {/* No Results */}
                {showSearchResults && searchQuery && searchResults.length === 0 && (
                  <div className="absolute top-full mt-2 w-full bg-white border border-purple-200 rounded-xl shadow-xl py-4 z-50">
                    <p className="text-center text-slate-500 text-sm">No services found</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center space-x-3">
              {/* Home Button - Desktop */}
              <button
                onClick={scrollToHome}
                className="hidden md:flex items-center px-3 py-2 bg-gradient-to-r from-slate-800 to-slate-900 text-slate-100 rounded-lg hover:from-slate-900 hover:to-black transition-all duration-300 font-medium shadow-lg text-sm group"
              >
                <HomeIcon className="w-4 h-4 mr-1.5 group-hover:scale-110 transition-transform duration-300" />
                Home
              </button>
              {/* Location Selector */}
              <div className="hidden md:block" ref={locationRef}>
                <button
                  className="flex items-center px-3 py-2 bg-white/80 backdrop-blur-sm border border-slate-300/60 text-slate-600 rounded-lg hover:bg-slate-100/80 transition-all duration-300 text-sm font-medium shadow-sm"
                  onClick={() => setLocationOpen(!locationOpen)}
                >
                  <MapPinIcon className="w-4 h-4 mr-1 text-slate-500" />
                  <span className="hidden lg:inline">{selectedLocation}</span>
                  <span className="lg:hidden">Location</span>
                  <ChevronDownIcon className={`w-3 h-3 ml-1 transition-transform duration-300 ${
                    locationOpen ? 'rotate-180' : ''
                  }`} />
                </button>
                
                {locationOpen && (
                  <div className="absolute mt-2 right-0 w-56 bg-white/95 backdrop-blur-md border border-slate-200/70 rounded-xl shadow-2xl py-2 z-50">
                    {locations.map((loc, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setSelectedLocation(loc.name);
                          setLocationOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-100/70 transition-all duration-200 flex items-center justify-between"
                      >
                        <div>
                          <div className="font-medium text-sm">{loc.name}</div>
                        </div>
                        <MapPinIcon className="w-3 h-3 text-slate-400" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Auth/Profile */}
              {!user ? (
                <button
                  onClick={() => setAuthOpen(true)}
                  className="px-4 py-2 bg-gradient-to-r from-slate-800 to-slate-900 text-slate-100 rounded-lg hover:from-slate-900 hover:to-black transition-all duration-300 font-medium shadow-lg text-sm"
                >
                  Login
                </button>
              ) : (
                <div
                  ref={profileRef}
                  className="relative"
                  onMouseEnter={() => {
                    if (locationTimeout.current) clearTimeout(locationTimeout.current);
                    dropdownTimeout.current && clearTimeout(dropdownTimeout.current);
                    dropdownTimeout.current = setTimeout(() => setDropdownOpen(true), 150);
                  }}
                  onMouseLeave={() => {
                    dropdownTimeout.current = setTimeout(() => setDropdownOpen(false), 300);
                  }}
                >
                  <div className="flex items-center space-x-2 px-3 py-2 bg-white/80 backdrop-blur-sm border border-slate-300/60 rounded-lg transition-all duration-300 cursor-pointer hover:bg-slate-100/80">
                    <img
                      src="/images/avatar.jpg"
                      alt="User"
                      className="w-8 h-8 rounded-full border border-white shadow-sm"
                    />
                    <span className="hidden sm:block text-sm font-medium text-slate-700">Profile</span>
                    <ChevronDownIcon className="w-3 h-3 text-slate-600" />
                  </div>
                  
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white/95 backdrop-blur-md border border-slate-200/70 rounded-xl shadow-2xl py-2 z-50">
                      <div className="px-4 py-2 border-b border-slate-200/50">
                        <div className="text-sm font-medium text-slate-800">{user.fullName || 'User'}</div>
                        <div className="text-xs text-slate-500">{user.email || user.whatsapp}</div>
                      </div>
                      <button
                        onClick={() => {
                          navigate("/profile");
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-100/70 transition-all duration-200 flex items-center text-sm"
                      >
                        <UserCircleIcon className="w-4 h-4 mr-2 text-slate-500" />
                        My Profile
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50/70 transition-all duration-200 flex items-center text-sm"
                      >
                        <XMarkIcon className="w-4 h-4 mr-2 text-red-500" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-white border border-purple-200 text-slate-700 hover:bg-purple-50 transition-all duration-300"
              >
                {mobileMenuOpen ? (
                  <XMarkIcon className="w-5 h-5" />
                ) : (
                  <Bars3Icon className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200/50 shadow-lg">
          <div className="px-3 py-3 space-y-2">
            {/* Home Button */}
            <button onClick={scrollToHome} className="w-full flex items-center px-3 py-2 bg-gradient-to-r from-slate-800 to-slate-900 text-slate-100 rounded-lg font-medium text-sm shadow-lg hover:from-slate-900 hover:to-black transition-all duration-300 group">
              <HomeIcon className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-300" />Back to Home
            </button>
          </div>
        </div>
      )}

      {isAuthOpen && (
        <AuthPopup close={() => setAuthOpen(false)} onLoginSuccess={handleLoginSuccess} />
      )}
    </header>
  );
}