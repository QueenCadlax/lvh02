import React, { useMemo, useState, useCallback } from 'react';
import { stays as staysData } from '../data/seeds';
<<<<<<< HEAD
import { Category, MPUMALANGA_AREAS } from '../types';
import { ChevronDown, Heart, MapPin, Star, Wifi, Droplets, Utensils, Filter, X, Search } from 'lucide-react';
=======
import { MPUMALANGA_AREAS } from '../types';
import { ChevronDown, Heart, MapPin, Filter, Search, ArrowRight } from 'lucide-react';
>>>>>>> 65bc3f0 (Initial commit or updated project)

interface Stay {
  id: string;
  name: string;
  image: string;
<<<<<<< HEAD
  rating: number;
=======
  rating?: number;
>>>>>>> 65bc3f0 (Initial commit or updated project)
  reviewCount?: number;
  location: string;
  pricePerNight?: number;
  type?: string;
  tier?: string;
  amenities?: string[];
  maxGuests?: number;
  bathrooms?: number;
  featured?: boolean;
  isElite?: boolean;
<<<<<<< HEAD
}

const PROPERTY_TYPES = ['Villa', 'Lodge', 'Cottage', 'Resort', 'Guest House', 'Boutique Hotel'];
const STAY_TYPES = ['Luxury Suite', 'Self-Catering', 'Bed & Breakfast', 'All-Inclusive'];
const AMENITIES_LIST = ['Pool', 'Spa', 'Restaurant', 'WiFi', 'Pet Friendly', 'Mountain View', 'River View', 'Hot Tub'];
const SPECIAL_FEATURES = ['Romantic 💕', 'Family-Friendly 👨‍👩‍👧‍👦', 'Pet-Friendly 🐾', 'Adventure-Ready 🏔️'];

interface AmenityIconProps {
  name: string;
  className?: string;
}

const AmenityIcon: React.FC<AmenityIconProps> = ({ name, className = '' }) => {
  const icons: Record<string, React.ReactNode> = {
    'WiFi': <Wifi className={`w-4 h-4 ${className}`} />,
    'Pool': <Droplets className={`w-4 h-4 ${className}`} />,
    'Restaurant': <Utensils className={`w-4 h-4 ${className}`} />,
    'Spa': <Droplets className={`w-4 h-4 ${className}`} />,
  };
  return <>{icons[name] || '✓'}</>;
};

const PremiumStayCard: React.FC<{ stay: Stay; onViewDetail: (id: string) => void }> = React.memo(({ stay, onViewDetail }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [imageError, setImageError] = useState(false);
=======
  description?: string;
}

// Only REAL accommodation types
const ACCOMMODATION_TYPES = ['Lodge', 'Hotel', 'Guesthouse', 'Villa', 'Cottage', 'Resort', 'Boutique Hotel'];
const AMENITIES_LIST = ['Pool', 'Spa', 'Restaurant', 'WiFi', 'Pet Friendly', 'Game Drives'];
const SPECIAL_FEATURES = ['Romantic', 'Family', 'Pet Friendly', 'Adventure'];

const MinimalLuxuryCard: React.FC<{ stay: Stay; onViewDetail: (id: string) => void }> = React.memo(({ stay, onViewDetail }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
>>>>>>> 65bc3f0 (Initial commit or updated project)

  const handleSave = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
  }, [isSaved]);

<<<<<<< HEAD
  return (
    <div
      onClick={() => onViewDetail(stay.id)}
      className="group cursor-pointer rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/10 hover:border-white/30 hover:shadow-[0_20px_60px_rgba(255,255,255,0.1)] transition-all duration-300 hover:scale-105"
    >
      {/* Image Container - Premium Aspect Ratio */}
      <div className="relative h-64 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
=======
  // Transform generic descriptions into atmospheric luxury phrases
  const getAtmosphericDescription = () => {
    if (!stay.description) return 'Curated for refined living.';
    
    const desc = stay.description.toLowerCase();
    
    // Map keywords to SHORT atmospheric phrases (max 3-4 words)
    const atmosphericPhrases: { [key: string]: string[] } = {
      river: ['Private riverfront living', 'Riverside sanctuary', 'Waterfront refuge'],
      safari: ['Safari-inspired retreat', 'Wildlife immersion', 'Lowveld sanctuary'],
      game: ['Nature-centric living', 'Wildlife sanctuary', 'Lowveld escape'],
      mountain: ['Mountain retreat', 'Elevated sanctuary', 'Peak sanctuary'],
      garden: ['Garden sanctuary', 'Botanical retreat', 'Nature sanctuary'],
      spa: ['Wellness sanctuary', 'Restoration retreat', 'Healing retreat'],
      pool: ['Aquatic escape', 'Water sanctuary', 'Pool sanctuary'],
      cottage: ['Intimate retreat', 'Cozy sanctuary', 'Quiet escape'],
      lodge: ['Lodge sanctuary', 'Hospitality retreat', 'Community sanctuary'],
      villa: ['Private villa living', 'Villa sanctuary', 'Architectural escape'],
    };

    // Find matching keyword and return random phrase
    for (const [keyword, phrases] of Object.entries(atmosphericPhrases)) {
      if (desc.includes(keyword)) {
        return phrases[Math.floor(Math.random() * phrases.length)];
      }
    }

    // Minimal defaults (very short)
    const defaults = [
      'Curated escape',
      'Quiet luxury',
      'Refined living',
      'Elevated stay',
      'Authentic escape',
    ];
    
    return defaults[Math.floor(Math.random() * defaults.length)];
  };

  return (
    <div
      onClick={() => onViewDetail(stay.id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer flex flex-col h-full rounded-lg overflow-hidden border border-yellow-600/40 hover:border-yellow-500/80 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-600/20"
    >
      {/* IMAGE CONTAINER - Magazine style */}
      <div className="relative w-full h-72 overflow-hidden rounded-t-lg mb-0">
>>>>>>> 65bc3f0 (Initial commit or updated project)
        {!imageError && stay.image ? (
          <img
            src={stay.image}
            alt={stay.name}
            onError={() => setImageError(true)}
<<<<<<< HEAD
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
            <div className="text-center text-gray-400">
              <Droplets className="w-8 h-8 mx-auto opacity-30 mb-1" />
              <span className="text-xs">{stay.name}</span>
            </div>
          </div>
        )}

        {/* Top-Right Favorite Heart - Clean */}
        <button
          onClick={handleSave}
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white/90 rounded-full hover:bg-white shadow-md hover:shadow-lg transition-all"
        >
          <Heart className={`w-5 h-5 ${isSaved ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
        </button>

        {/* Top-Left Tier Badge - Minimal */}
        {(stay.tier === 'Elite' || stay.tier === 'Platinum' || stay.isElite) && (
          <div className="absolute top-4 left-4">
            <span className="bg-black text-white px-3 py-1.5 rounded-full text-xs font-semibold tracking-tight">
              {stay.tier === 'Platinum' ? 'LUXURY' : 'ELITE'}
            </span>
          </div>
        )}
      </div>

      {/* Content - Clean & Premium */}
      <div className="p-3 space-y-2 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]">
        {/* Title - Serif Font for Luxury */}
        <div>
          <h3 className="text-sm font-serif font-bold text-white line-clamp-2 mb-1">{stay.name}</h3>
          
          {/* Location - Full Display */}
          <div className="flex items-center gap-1 mb-1">
            <MapPin className="w-3 h-3 text-gold-400 flex-shrink-0" />
            <span className="text-xs text-gray-300 font-medium line-clamp-1">{stay.location}</span>
          </div>

          {/* Type */}
          {stay.type && (
            <p className="text-xs text-gray-400 font-light line-clamp-1">{stay.type}</p>
          )}
        </div>

        {/* Amenities - Icon Row */}
        {stay.amenities && stay.amenities.length > 0 && (
          <div className="flex gap-2 py-1.5 border-t border-b border-white/10">
            {stay.amenities.slice(0, 2).map((amenity, idx) => (
              <div key={idx} className="flex items-center gap-0.5 text-gray-300">
                <span className="text-xs"><AmenityIcon name={amenity} /></span>
                <span className="text-xs hidden sm:inline">{amenity}</span>
              </div>
            ))}
          </div>
        )}

        {/* Footer - Rating & Price */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1">
            {stay.rating && (
              <>
                <Star className="w-3 h-3 fill-white text-white" />
                <span className="font-semibold text-white text-xs">{stay.rating}</span>
                {stay.reviewCount && (
                  <span className="text-xs text-gray-400">({stay.reviewCount})</span>
                )}
              </>
            )}
          </div>
          {stay.pricePerNight && (
            <div className="text-right">
              <p className="text-xs text-gray-400 font-light">from</p>
              <p className="text-sm font-semibold text-white">R{stay.pricePerNight.toLocaleString()}</p>
            </div>
          )}
=======
            className="w-full h-full object-cover transition-transform duration-500 ease-out"
            style={{
              transform: isHovered ? 'scale(1.05)' : 'scale(1)',
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900">
            <MapPin className="w-12 h-12 opacity-20" />
          </div>
        )}

        {/* Soft vignette overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Price badge - Bottom right on image */}
        {(stay.pricePerNight || 7400) && (
          <div className="absolute bottom-3 right-3 bg-yellow-500/95 backdrop-blur-sm text-black px-3 py-2 rounded-lg text-sm font-semibold">
            R{((stay.pricePerNight || 7400) / 1000).toFixed(1)}k /night
          </div>
        )}

        {/* Save button - Subtle */}
        <button
          onClick={handleSave}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow-md hover:bg-white transition-all hover:scale-110"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-gray-700'}`} />
        </button>
      </div>

      {/* TEXT CONTENT - Minimal luxury, lots of whitespace */}
      <div className="flex-1 flex flex-col justify-between px-6 py-6">
        {/* Top section - Location & Title only */}
        <div className="space-y-3">
          {/* Location - Anchor point */}
          <p className="text-xs text-gray-500 font-light tracking-widest uppercase">
            {stay.location}
          </p>

          {/* Property Name ONLY - Breathing room */}
          <h3 className="text-lg font-serif font-semibold text-white leading-tight line-clamp-2">
            {stay.name}
          </h3>
        </div>

        {/* Bottom section - Price & CTA (no description) */}
        <div className="flex items-end justify-between pt-6 border-t border-yellow-600/20 mt-6">
          {/* Price - Elegant with gold accent */}
          {stay.pricePerNight && (
            <div>
              <p className="text-xs text-gray-500 font-light mb-1 uppercase tracking-widest">
                Starting <span className="text-yellow-500">from</span>
              </p>
              <p className="text-base font-semibold text-white">
                R{(stay.pricePerNight / 1000).toFixed(1)}k <span className="text-xs text-gray-400 font-light">/night</span>
              </p>
            </div>
          )}

          {/* CTA - Appears on hover */}
          <div className="flex items-center gap-1 text-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-xs font-light tracking-widest">DISCOVER</span>
            <ArrowRight className="w-3 h-3" />
          </div>
>>>>>>> 65bc3f0 (Initial commit or updated project)
        </div>
      </div>
    </div>
  );
});

<<<<<<< HEAD
PremiumStayCard.displayName = 'PremiumStayCard';

export default function StaysPage({ navigate, businesses }: { navigate?: (view: string, subview?: string | undefined, id?: string) => void; businesses?: any[] }) {
  const stays = useMemo(() => (businesses && businesses.length > 0 ? businesses : (staysData || [])) as Stay[], [businesses]);
=======
MinimalLuxuryCard.displayName = 'MinimalLuxuryCard';

export default function StaysPage({ navigate, businesses }: { navigate?: (view: string, subview?: string | undefined, id?: string) => void; businesses?: any[] }) {
  // Filter stays to ONLY include actual hospitality properties
  const staysOnly = useMemo(() => {
    const allStays = (businesses && businesses.length > 0 ? businesses : (staysData || [])) as Stay[];
    // Filter to only include actual stays/accommodations (exclude transport, courier, etc.)
    return allStays.filter(s => {
      const type = (s.type || '').toLowerCase();
      const name = (s.name || '').toLowerCase();
      // Include only hospitality types
      return /lodge|hotel|villa|cottage|resort|guest|stay|retreat|manor/.test(type) ||
             /lodge|hotel|villa|cottage|resort|guest|stay|retreat|manor/.test(name);
    });
  }, [businesses]);
>>>>>>> 65bc3f0 (Initial commit or updated project)

  const [filters, setFilters] = useState({
    location: 'All Areas',
    propertyType: [] as string[],
<<<<<<< HEAD
    stayType: [] as string[],
    amenities: [] as string[],
    specialFeatures: [] as string[],
    priceMin: 500,
    priceMax: 10000,
    ratingMin: 0,
=======
    amenities: [] as string[],
    priceMin: 500,
    priceMax: 25000,
>>>>>>> 65bc3f0 (Initial commit or updated project)
  });

  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleViewDetail = useCallback((id: string) => {
    if (navigate) navigate('stays-detail', undefined, id);
  }, [navigate]);

<<<<<<< HEAD
  // Filter logic
  const filtered = useMemo(() => {
    let results = [...stays];

    // Search term filter
=======
  // Enhanced filter logic
  const filtered = useMemo(() => {
    let results = [...staysOnly];

>>>>>>> 65bc3f0 (Initial commit or updated project)
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      results = results.filter(s => 
        s.name.toLowerCase().includes(q) ||
        s.type?.toLowerCase().includes(q) ||
<<<<<<< HEAD
=======
        s.location.toLowerCase().includes(q) ||
>>>>>>> 65bc3f0 (Initial commit or updated project)
        (s.amenities || []).some(a => a.toLowerCase().includes(q))
      );
    }

    if (filters.location !== 'All Areas') {
      results = results.filter(s => s.location === filters.location);
    }

    if (filters.propertyType.length > 0) {
      results = results.filter(s =>
        filters.propertyType.some(pt => s.type?.toLowerCase().includes(pt.toLowerCase()))
      );
    }

<<<<<<< HEAD
    if (filters.stayType.length > 0) {
      results = results.filter(s =>
        filters.stayType.some(st => (s.amenities || []).some(a => a.includes(st)))
      );
    }

=======
>>>>>>> 65bc3f0 (Initial commit or updated project)
    if (filters.amenities.length > 0) {
      results = results.filter(s =>
        filters.amenities.some(a => (s.amenities || []).some(am => am.includes(a)))
      );
    }

<<<<<<< HEAD
    if (filters.ratingMin > 0) {
      results = results.filter(s => (s.rating || 0) >= filters.ratingMin);
    }

    results = results.filter(s => {
      const price = s.pricePerNight || 2500;
      return price >= filters.priceMin && price <= filters.priceMax;
    });

    // Sort by rating & tier
    return results.sort((a, b) => {
      if (a.tier === 'Platinum' && b.tier !== 'Platinum') return -1;
      if (b.tier === 'Platinum' && a.tier !== 'Platinum') return 1;
      return (b.rating || 0) - (a.rating || 0);
    });
  }, [stays, filters, searchTerm]);
=======
    results = results.filter(s => {
      const price = s.pricePerNight || 5000;
      return price >= filters.priceMin && price <= filters.priceMax;
    });

    // Sort by tier and rating for premium placement
    let sorted = results.sort((a, b) => {
      if (a.isElite && !b.isElite) return -1;
      if (!a.isElite && b.isElite) return 1;
      return (b.rating || 0) - (a.rating || 0);
    });

    // LIMIT TO 4 CARDS - Curated collection
    return sorted.slice(0, 4);
  }, [staysOnly, filters, searchTerm]);
>>>>>>> 65bc3f0 (Initial commit or updated project)

  const clearFilters = useCallback(() => {
    setFilters({
      location: 'All Areas',
      propertyType: [],
<<<<<<< HEAD
      stayType: [],
      amenities: [],
      specialFeatures: [],
      priceMin: 500,
      priceMax: 10000,
      ratingMin: 0,
    });
  }, []);

  return (
    <div className="min-h-screen bg-black text-black pt-20 pb-16">
      {/* HERO SECTION */}
      <section className="bg-black border-b border-white/10 mb-12">
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-3">
              <span className="text-yellow-400">Find Luxury Stays</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8">
              Discover verified accommodations, resorts, and lodges across Mpumalanga.
            </p>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search villas, lodges, resorts…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-white/10 bg-black/70 backdrop-blur-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/50 transition-all"
=======
      amenities: [],
      priceMin: 500,
      priceMax: 25000,
    });
    setSearchTerm('');
  }, []);

  return (
    <div className="min-h-screen bg-black text-white pt-20 pb-16">
      {/* ===== HERO SECTION - EDITORIAL ===== */}
      <section className="bg-black border-b border-white/5 mb-12">
        <div className="container mx-auto px-4 md:px-6 py-16 md:py-20">
          <div className="max-w-3xl mx-auto text-center">
            {/* Thin gold line accent */}
            <div className="h-px w-12 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-8" />
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">
              Stays Worth Remembering
            </h1>
            
            <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed mb-8">
              Thoughtfully curated accommodations across Mpumalanga. Every stay tells a story.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search lodges, hotels, villas…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-lg border border-white/10 bg-black/50 backdrop-blur-md text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-gold-400/50 focus:border-gold-400/50 transition-all"
>>>>>>> 65bc3f0 (Initial commit or updated project)
              />
            </div>
          </div>
        </div>
      </section>

<<<<<<< HEAD
      {/* DIVIDER */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
        <div className="h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          {/* LEFT: FILTER PANEL */}
=======
      {/* ===== DIVIDER ===== */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
        <div className="h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      </div>

      {/* ===== MAIN CONTENT GRID ===== */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12">
          
          {/* ===== LEFT: REFINED FILTERS ===== */}
>>>>>>> 65bc3f0 (Initial commit or updated project)
          <div>
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
<<<<<<< HEAD
              className="lg:hidden w-full py-2 mb-4 bg-[#1a1a1a] text-white border border-gold-500/30 rounded-lg flex items-center justify-center gap-2 hover:bg-[#2a2a2a] font-medium text-sm"
=======
              className="lg:hidden w-full py-2.5 mb-4 bg-black/40 text-white border border-gold-500/20 rounded-lg flex items-center justify-center gap-2 hover:bg-black/60 font-medium text-sm transition-all"
>>>>>>> 65bc3f0 (Initial commit or updated project)
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>

            {/* Filter Container */}
<<<<<<< HEAD
            <div className={`${showMobileFilters ? 'block' : 'hidden'} lg:block space-y-4 pb-6`}>
              <div>
                <h3 className="text-white uppercase text-xs font-medium mb-2 tracking-widest">Location</h3>
                <button
                  onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                  className="w-full px-3 py-2 bg-[#1a1a1a] text-white rounded-lg flex items-center justify-between hover:bg-[#2a2a2a] border border-white/10 font-medium text-sm"
=======
            <div className={`${showMobileFilters ? 'block' : 'hidden'} lg:block space-y-6 pb-6`}>
              
              {/* Location */}
              <div>
                <h3 className="text-white uppercase text-xs font-bold mb-3 tracking-widest">Location</h3>
                <button
                  onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                  className="w-full px-3 py-2.5 bg-black/40 text-white rounded-lg flex items-center justify-between hover:bg-black/60 border border-white/10 font-medium text-sm transition-all"
>>>>>>> 65bc3f0 (Initial commit or updated project)
                >
                  <span className="text-xs">{filters.location}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showLocationDropdown ? 'rotate-180' : ''}`} />
                </button>
                {showLocationDropdown && (
<<<<<<< HEAD
                  <div className="mt-2 bg-[#1A1A1E] rounded-lg border border-[#2A2A2E] max-h-64 overflow-y-auto">
=======
                  <div className="mt-2 bg-black/60 rounded-lg border border-white/10 max-h-64 overflow-y-auto">
>>>>>>> 65bc3f0 (Initial commit or updated project)
                    <button
                      onClick={() => {
                        setFilters(prev => ({ ...prev, location: 'All Areas' }));
                        setShowLocationDropdown(false);
                      }}
<<<<<<< HEAD
                      className="w-full text-left px-3 py-1.5 hover:bg-[#2A2A2E] text-white text-xs"
=======
                      className="w-full text-left px-3 py-2 hover:bg-white/5 text-white text-xs font-light"
>>>>>>> 65bc3f0 (Initial commit or updated project)
                    >
                      All Areas
                    </button>
                    {MPUMALANGA_AREAS.map(area => (
                      <button
                        key={area}
                        onClick={() => {
                          setFilters(prev => ({ ...prev, location: area }));
                          setShowLocationDropdown(false);
                        }}
<<<<<<< HEAD
                        className="w-full text-left px-3 py-1.5 hover:bg-[#2A2A2E] text-[#A0A0A6] text-xs"
=======
                        className="w-full text-left px-3 py-2 hover:bg-white/5 text-gray-300 text-xs font-light"
>>>>>>> 65bc3f0 (Initial commit or updated project)
                      >
                        {area}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Property Type */}
              <div>
<<<<<<< HEAD
                <h3 className="text-[#D4AF37] uppercase text-xs font-medium mb-2 tracking-widest">Property Type</h3>
                <div className="space-y-1.5">
                  {PROPERTY_TYPES.map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
=======
                <h3 className="text-white uppercase text-xs font-bold mb-3 tracking-widest">Property Type</h3>
                <div className="space-y-2">
                  {ACCOMMODATION_TYPES.map(type => (
                    <label key={type} className="flex items-center gap-2.5 cursor-pointer group">
>>>>>>> 65bc3f0 (Initial commit or updated project)
                      <input
                        type="checkbox"
                        checked={filters.propertyType.includes(type)}
                        onChange={() => {
                          setFilters(prev => ({
                            ...prev,
                            propertyType: prev.propertyType.includes(type)
                              ? prev.propertyType.filter(t => t !== type)
                              : [...prev.propertyType, type],
                          }));
                        }}
<<<<<<< HEAD
                        className="w-3.5 h-3.5 rounded accent-[#D4AF37]"
                      />
                      <span className="text-white text-xs hover:text-[#D4AF37] font-medium">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Accommodation Type */}
              <div>
                <h3 className="text-white uppercase text-xs font-medium mb-2 tracking-widest">Accommodation Type</h3>
                <div className="space-y-1">
                  {STAY_TYPES.map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.stayType.includes(type)}
                        onChange={() => {
                          setFilters(prev => ({
                            ...prev,
                            stayType: prev.stayType.includes(type)
                              ? prev.stayType.filter(t => t !== type)
                              : [...prev.stayType, type],
                          }));
                        }}
                        className="w-3.5 h-3.5 rounded accent-white"
                      />
                      <span className="text-white text-xs hover:text-gold-400 font-medium">{type}</span>
=======
                        className="w-4 h-4 rounded accent-gold-400 cursor-pointer"
                      />
                      <span className="text-white text-xs font-light group-hover:text-gold-400 transition-colors">{type}</span>
>>>>>>> 65bc3f0 (Initial commit or updated project)
                    </label>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
<<<<<<< HEAD
                <h3 className="text-white uppercase text-xs font-medium mb-2 tracking-widest">Amenities</h3>
                <div className="space-y-1">
                  {AMENITIES_LIST.map(amenity => (
                    <label key={amenity} className="flex items-center gap-2 cursor-pointer">
=======
                <h3 className="text-white uppercase text-xs font-bold mb-3 tracking-widest">Amenities</h3>
                <div className="space-y-2">
                  {AMENITIES_LIST.map(amenity => (
                    <label key={amenity} className="flex items-center gap-2.5 cursor-pointer group">
>>>>>>> 65bc3f0 (Initial commit or updated project)
                      <input
                        type="checkbox"
                        checked={filters.amenities.includes(amenity)}
                        onChange={() => {
                          setFilters(prev => ({
                            ...prev,
                            amenities: prev.amenities.includes(amenity)
                              ? prev.amenities.filter(a => a !== amenity)
                              : [...prev.amenities, amenity],
                          }));
                        }}
<<<<<<< HEAD
                        className="w-3.5 h-3.5 rounded accent-white"
                      />
                      <span className="text-white text-xs hover:text-gold-400 font-medium">{amenity}</span>
=======
                        className="w-4 h-4 rounded accent-gold-400 cursor-pointer"
                      />
                      <span className="text-white text-xs font-light group-hover:text-gold-400 transition-colors">{amenity}</span>
>>>>>>> 65bc3f0 (Initial commit or updated project)
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
<<<<<<< HEAD
                <h3 className="text-white uppercase text-xs font-medium mb-2 tracking-widest">Price Range</h3>
                <div className="space-y-1.5">
                  <input
                    type="range"
                    min="500"
                    max="10000"
                    step="500"
                    value={filters.priceMax}
                    onChange={(e) => setFilters(prev => ({ ...prev, priceMax: parseInt(e.target.value) }))}
                    className="w-full h-1.5 bg-[#2A2A2E] rounded-lg appearance-none cursor-pointer accent-white"
                  />
                  <div className="flex justify-between text-xs text-[#A0A0A6] font-medium">
=======
                <h3 className="text-white uppercase text-xs font-bold mb-3 tracking-widest">Price per Night</h3>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="500"
                    max="25000"
                    step="1000"
                    value={filters.priceMax}
                    onChange={(e) => setFilters(prev => ({ ...prev, priceMax: parseInt(e.target.value) }))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-gold-400"
                  />
                  <div className="flex justify-between text-xs text-gray-400 font-light">
>>>>>>> 65bc3f0 (Initial commit or updated project)
                    <span>R{filters.priceMin.toLocaleString()}</span>
                    <span>R{filters.priceMax.toLocaleString()}+</span>
                  </div>
                </div>
              </div>

<<<<<<< HEAD
              {/* Rating */}
              <div>
                <h3 className="text-white uppercase text-xs font-medium mb-2 tracking-widest">Rating</h3>
                <div className="space-y-1">
                  {[
                    { label: '5.0 Stars', value: 5 },
                    { label: '4.8+ Stars', value: 4.8 },
                    { label: '4.5+ Stars', value: 4.5 },
                    { label: 'Any Rating', value: 0 },
                  ].map(rating => (
                    <label key={rating.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="rating"
                        checked={filters.ratingMin === rating.value}
                        onChange={() => setFilters(prev => ({ ...prev, ratingMin: rating.value }))}
                        className="w-3.5 h-3.5 accent-white"
                      />
                      <span className="text-white text-xs hover:text-gold-400 font-medium">{rating.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Special Features */}
              <div>
                <h3 className="text-white uppercase text-xs font-medium mb-2 tracking-widest">Special Features</h3>
                <div className="space-y-1">
                  {SPECIAL_FEATURES.map(feature => (
                    <label key={feature} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.specialFeatures.includes(feature)}
                        onChange={() => {
                          setFilters(prev => ({
                            ...prev,
                            specialFeatures: prev.specialFeatures.includes(feature)
                              ? prev.specialFeatures.filter(f => f !== feature)
                              : [...prev.specialFeatures, feature],
                          }));
                        }}
                        className="w-3.5 h-3.5 rounded accent-white"
                      />
                      <span className="text-white text-xs hover:text-gold-400 font-medium">{feature}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reset Button */}
              <button
                onClick={clearFilters}
                className="w-full py-1.5 border border-white text-white hover:text-black hover:bg-white rounded-lg transition-all font-medium text-xs"
              >
                Reset Filters
=======
              {/* Reset Button */}
              <button
                onClick={clearFilters}
                className="w-full py-2 border border-white/20 text-white hover:bg-white/5 rounded-lg transition-all font-medium text-xs uppercase tracking-wider"
              >
                Reset
>>>>>>> 65bc3f0 (Initial commit or updated project)
              </button>
            </div>
          </div>

<<<<<<< HEAD
          {/* RIGHT: LISTINGS FEED */}
          <div>
            {filtered.length > 0 ? (
              <>
                {/* Curated Experiences */}
                {filtered.length > 0 && (
                  <div className="mb-12">
                    <div className="mb-6">
                      <h2 className="text-2xl font-bold text-white mb-2">🌟 Editor's Picks</h2>
                      <div className="h-px bg-gradient-to-r from-[#D4AF37] to-transparent w-32" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                      {filtered
                        .slice(0, 4)
                        .map(stay => (
                          <PremiumStayCard
                            key={stay.id}
                            stay={stay}
                            onViewDetail={handleViewDetail}
                          />
                        ))}
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-12" />
                  </div>
                )}

                {/* Curated Badge Footer */}
                <div className="text-center mt-16 pt-8 border-t border-[#2A2A2E]">
                  <p className="text-sm text-[#A0A0A6]">✓ Curated by <span className="text-[#D4AF37] font-bold">LowveldHub</span></p>
                  <p className="text-xs text-[#7A7A80] mt-1">All hospitality venues verified and excellence-rated</p>
=======
          {/* ===== RIGHT: LUXURY CARD GRID ===== */}
          <div>
            {filtered.length > 0 ? (
              <>
                {/* Results Heading */}
                <div className="mb-8">
                  <p className="text-sm text-gray-400 font-light">
                    Showing {filtered.length} refined {filtered.length === 1 ? 'stay' : 'stays'}
                  </p>
                </div>

                {/* Responsive Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filtered.map(stay => (
                    <MinimalLuxuryCard
                      key={stay.id}
                      stay={stay}
                      onViewDetail={handleViewDetail}
                    />
                  ))}
>>>>>>> 65bc3f0 (Initial commit or updated project)
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
<<<<<<< HEAD
                <Heart className="w-12 h-12 text-[#D4AF37] mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">No Hospitality Venues Found</h3>
                <p className="text-[#A0A0A6] mb-6">Try adjusting your filters to discover luxury accommodations</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 bg-[#D4AF37] text-black font-semibold rounded-lg hover:bg-[#E8D4A0] transition-all"
=======
                <Heart className="w-12 h-12 text-gold-400/40 mb-4" />
                <h3 className="text-2xl font-serif font-bold text-white mb-2">No stays found</h3>
                <p className="text-gray-400 font-light mb-6">Try adjusting your filters to discover luxury accommodations</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2.5 bg-gold-400 text-black font-semibold rounded-lg hover:bg-gold-500 transition-all text-sm uppercase tracking-wider"
>>>>>>> 65bc3f0 (Initial commit or updated project)
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
<<<<<<< HEAD
=======

      {/* ===== EDITORIAL FOOTER ===== */}
      {filtered.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-20">
          <div className="text-center pt-12 border-t border-white/10">
            <p className="text-xs text-gray-500 font-light tracking-widest uppercase">Curated Hospitality</p>
            <p className="text-sm text-gray-400 font-light mt-2">Each stay has been selected for excellence, authenticity, and exceptional guest experiences.</p>
          </div>
        </div>
      )}
>>>>>>> 65bc3f0 (Initial commit or updated project)
    </div>
  );
}
