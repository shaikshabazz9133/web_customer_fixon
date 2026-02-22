import {
  Wind,
  Refrigerator,
  Waves,
  Microwave,
  Wrench,
  Zap,
  PaintBucket,
  Hammer,
  LucideIcon,
} from "lucide-react";

export interface ServiceType {
  name: string;
  price: number;
  description: string;
  duration: string;
}

export interface MachineType {
  name: string;
  slug: string;
  icon: string;
  serviceTypes: ServiceType[];
}

export interface CarouselSlide {
  title: string;
  subtitle: string;
  image: string;
}

export interface Service {
  title: string;
  slug: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  description: string;
  image: string;
  carouselSlides: CarouselSlide[];
  machineTypes: MachineType[];
}

export const servicesData: Service[] = [
  {
    title: "AC Repair",
    slug: "ac-repair",
    icon: Wind,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    description:
      "Professional AC installation, repair, and maintenance services",
    image:
      "https://images.unsplash.com/photo-1631545806609-4b0c087726f3?w=800&h=600&fit=crop",
    carouselSlides: [
      {
        title: "AC Installation",
        subtitle: "Expert fitting for all AC brands & models",
        image:
          "https://images.unsplash.com/photo-1631545806609-4b0c087726f3?w=1200&h=600&fit=crop",
      },
      {
        title: "AC Repair & Service",
        subtitle: "Same-day repair by certified technicians",
        image:
          "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&h=600&fit=crop",
      },
      {
        title: "Gas Refill & Cleaning",
        subtitle: "Restore cooling performance in 60 minutes",
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop",
      },
    ],
    machineTypes: [
      {
        name: "Split AC",
        slug: "split-ac",
        icon: "🌬️",
        serviceTypes: [
          {
            name: "Installation",
            price: 1499,
            description:
              "Professional installation by certified technicians including mounting, piping up to 3 ft, and testing.",
            duration: "2–3 hrs",
          },
          {
            name: "Repair",
            price: 799,
            description:
              "Diagnose and fix all types of faults including compressor issues, noise, and leakage.",
            duration: "1–2 hrs",
          },
          {
            name: "Gas Refill",
            price: 1299,
            description:
              "Refrigerant gas refilling to restore optimal cooling performance.",
            duration: "1 hr",
          },
          {
            name: "Service & Cleaning",
            price: 699,
            description:
              "Deep cleaning of filters, coils, and drain pipes for efficient performance.",
            duration: "1–2 hrs",
          },
          {
            name: "Uninstallation",
            price: 599,
            description:
              "Safe removal of unit, cap the piping, and hand over components.",
            duration: "1 hr",
          },
        ],
      },
      {
        name: "Window AC",
        slug: "window-ac",
        icon: "🪟",
        serviceTypes: [
          {
            name: "Installation",
            price: 999,
            description:
              "Professional installation in existing window cutout with proper sealing.",
            duration: "1–2 hrs",
          },
          {
            name: "Repair",
            price: 699,
            description:
              "Fix cooling issues, noise, water leakage, and electrical faults.",
            duration: "1–2 hrs",
          },
          {
            name: "Gas Refill",
            price: 999,
            description: "Top-up refrigerant gas for restored cooling.",
            duration: "1 hr",
          },
          {
            name: "Service & Cleaning",
            price: 599,
            description: "Complete cleaning of unit, filters, and drain tray.",
            duration: "1 hr",
          },
          {
            name: "Uninstallation",
            price: 499,
            description: "Safe removal and packing of AC unit.",
            duration: "45 min",
          },
        ],
      },
      {
        name: "Cassette AC",
        slug: "cassette-ac",
        icon: "❄️",
        serviceTypes: [
          {
            name: "Installation",
            price: 2499,
            description:
              "Ceiling cassette AC installation with full piping and ducting setup.",
            duration: "3–4 hrs",
          },
          {
            name: "Repair",
            price: 999,
            description:
              "Fix all issues including refrigerant leaks, motor faults, and display errors.",
            duration: "2 hrs",
          },
          {
            name: "Gas Refill",
            price: 1799,
            description: "Premium refrigerant refilling with leak test.",
            duration: "1–2 hrs",
          },
          {
            name: "Service & Cleaning",
            price: 899,
            description:
              "Comprehensive cleaning of cassette unit and all filters.",
            duration: "2 hrs",
          },
        ],
      },
      {
        name: "Portable AC",
        slug: "portable-ac",
        icon: "💨",
        serviceTypes: [
          {
            name: "Repair",
            price: 599,
            description:
              "Diagnose and fix cooling, water drainage, and electrical issues.",
            duration: "1 hr",
          },
          {
            name: "Service & Cleaning",
            price: 499,
            description: "Filter cleaning and exhaust hose inspection.",
            duration: "45 min",
          },
        ],
      },
    ],
  },
  {
    title: "Refrigerator Repair",
    slug: "refrigerator-repair",
    icon: Refrigerator,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-50",
    description: "Expert fridge repair for all brands and models",
    image:
      "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&h=600&fit=crop",
    carouselSlides: [
      {
        title: "Refrigerator Repair",
        subtitle: "Fix cooling issues with genuine spare parts",
        image:
          "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=1200&h=600&fit=crop",
      },
      {
        title: "Gas Refilling",
        subtitle: "Restore your fridge cooling in under an hour",
        image:
          "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=1200&h=600&fit=crop",
      },
      {
        title: "PCB & Motor Repair",
        subtitle: "Expert electronic board diagnostics & fixes",
        image:
          "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop",
      },
    ],
    machineTypes: [
      {
        name: "Single Door",
        slug: "single-door",
        icon: "🚪",
        serviceTypes: [
          {
            name: "Not Cooling",
            price: 599,
            description:
              "Diagnose and fix cooling failures including compressor, thermostat, and gas issues.",
            duration: "1–2 hrs",
          },
          {
            name: "Gas Refill",
            price: 999,
            description:
              "Refrigerant recharging with leak detection and sealing.",
            duration: "1 hr",
          },
          {
            name: "Repair",
            price: 499,
            description:
              "Fix general issues like noise, water leakage, door seal, and light.",
            duration: "1 hr",
          },
          {
            name: "Defrost Issue",
            price: 549,
            description: "Fix automatic/manual defrost system problems.",
            duration: "1 hr",
          },
        ],
      },
      {
        name: "Double Door",
        slug: "double-door",
        icon: "🏠",
        serviceTypes: [
          {
            name: "Not Cooling",
            price: 699,
            description:
              "Comprehensive diagnosis of cooling failure in both fresh and freeze sections.",
            duration: "1–2 hrs",
          },
          {
            name: "Gas Refill",
            price: 1299,
            description:
              "Refrigerant refilling with pressure test and leak fix.",
            duration: "1–2 hrs",
          },
          {
            name: "Repair",
            price: 599,
            description:
              "Fix noise, ice maker issues, water dispenser, and seal replacement.",
            duration: "1 hr",
          },
          {
            name: "PCB / Control Board Repair",
            price: 999,
            description: "Diagnose and repair electronic control board issues.",
            duration: "2 hrs",
          },
        ],
      },
      {
        name: "Side by Side",
        slug: "side-by-side",
        icon: "⬛",
        serviceTypes: [
          {
            name: "Not Cooling",
            price: 899,
            description: "Full diagnostic of dual cooling system failure.",
            duration: "2 hrs",
          },
          {
            name: "Gas Refill",
            price: 1499,
            description:
              "Premium refrigerant refilling for side-by-side models.",
            duration: "2 hrs",
          },
          {
            name: "Repair",
            price: 799,
            description:
              "Fix ice maker, water dispenser, door alignment, and seal issues.",
            duration: "1–2 hrs",
          },
        ],
      },
      {
        name: "Mini Fridge",
        slug: "mini-fridge",
        icon: "📦",
        serviceTypes: [
          {
            name: "Repair",
            price: 399,
            description:
              "Fix not cooling, noise, door seal, and thermostat issues.",
            duration: "45 min",
          },
          {
            name: "Gas Refill",
            price: 699,
            description: "Refrigerant top-up for mini fridges.",
            duration: "45 min",
          },
        ],
      },
    ],
  },
  {
    title: "Washing Machine",
    slug: "washing-machine",
    icon: Waves,
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    description: "Complete washing machine repair and service",
    image:
      "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?w=800&h=600&fit=crop",
    carouselSlides: [
      {
        title: "Washing Machine Repair",
        subtitle: "Quick fixes for all front & top load machines",
        image:
          "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?w=1200&h=600&fit=crop",
      },
      {
        title: "Deep Cleaning Service",
        subtitle: "Drum descaling & full sanitization",
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop",
      },
      {
        title: "Installation & Setup",
        subtitle: "Professional setup with water line fitting",
        image:
          "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&h=600&fit=crop",
      },
    ],
    machineTypes: [
      {
        name: "Front Load",
        slug: "front-load",
        icon: "⭕",
        serviceTypes: [
          {
            name: "Repair",
            price: 699,
            description:
              "Fix drum not spinning, door lock, drainage, and error codes.",
            duration: "1–2 hrs",
          },
          {
            name: "Not Spinning",
            price: 799,
            description: "Fix motor, belt, bearings, and spin module issues.",
            duration: "1–2 hrs",
          },
          {
            name: "Leaking Water",
            price: 599,
            description: "Identify and fix door seal, pump, and hose leakage.",
            duration: "1 hr",
          },
          {
            name: "Service & Cleaning",
            price: 599,
            description:
              "Drum cleaning, filter service, and machine sanitization.",
            duration: "1 hr",
          },
          {
            name: "Installation",
            price: 499,
            description:
              "Professional installation with water line and drain setup.",
            duration: "45 min",
          },
        ],
      },
      {
        name: "Top Load",
        slug: "top-load",
        icon: "🔼",
        serviceTypes: [
          {
            name: "Repair",
            price: 599,
            description:
              "Fix agitator, lid switch, motor coupling, and drainage issues.",
            duration: "1–2 hrs",
          },
          {
            name: "Not Spinning",
            price: 699,
            description: "Diagnose and repair spin cycle failure.",
            duration: "1 hr",
          },
          {
            name: "Leaking Water",
            price: 499,
            description: "Fix inlet valve, pump, and hose leakage.",
            duration: "45 min",
          },
          {
            name: "Service & Cleaning",
            price: 499,
            description: "Complete drum and filter cleaning.",
            duration: "1 hr",
          },
          {
            name: "Installation",
            price: 399,
            description: "Quick installation and setup.",
            duration: "30 min",
          },
        ],
      },
      {
        name: "Semi-Automatic",
        slug: "semi-automatic",
        icon: "⚙️",
        serviceTypes: [
          {
            name: "Repair",
            price: 399,
            description: "Fix motor, pump, timer, and agitator issues.",
            duration: "1 hr",
          },
          {
            name: "Not Working",
            price: 499,
            description:
              "Full diagnosis and repair of non-functional machines.",
            duration: "1 hr",
          },
          {
            name: "Service & Cleaning",
            price: 349,
            description: "Tub and filter cleaning service.",
            duration: "45 min",
          },
        ],
      },
      {
        name: "Fully Automatic",
        slug: "fully-automatic",
        icon: "🤖",
        serviceTypes: [
          {
            name: "Repair",
            price: 699,
            description:
              "Fix electronic controls, motor, and all mechanical issues.",
            duration: "1–2 hrs",
          },
          {
            name: "Not Working",
            price: 799,
            description: "Complete diagnostic check and repair.",
            duration: "1–2 hrs",
          },
          {
            name: "Leaking Water",
            price: 599,
            description: "Fix pump, drain hose, and door seal leaks.",
            duration: "1 hr",
          },
          {
            name: "Service & Cleaning",
            price: 549,
            description:
              "Drum descaling, filter cleaning, and full sanitization.",
            duration: "1 hr",
          },
        ],
      },
    ],
  },
  {
    title: "Microwave",
    slug: "microwave",
    icon: Microwave,
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-50",
    description: "Quick microwave repair and maintenance",
    image:
      "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=800&h=600&fit=crop",
    carouselSlides: [
      {
        title: "Microwave Repair",
        subtitle: "Fast turnaround for all microwave brands",
        image:
          "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=1200&h=600&fit=crop",
      },
      {
        title: "Not Heating Fix",
        subtitle: "Magnetron & heating element specialists",
        image:
          "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop",
      },
      {
        title: "Deep Cleaning",
        subtitle: "Interior deodorizing & cavity sanitization",
        image:
          "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=1200&h=600&fit=crop",
      },
    ],
    machineTypes: [
      {
        name: "Solo Microwave",
        slug: "solo-microwave",
        icon: "📡",
        serviceTypes: [
          {
            name: "Repair",
            price: 499,
            description:
              "Fix not heating, turntable issues, door latch, and display faults.",
            duration: "1 hr",
          },
          {
            name: "Not Heating",
            price: 599,
            description: "Diagnose magnetron, diode, and transformer issues.",
            duration: "1 hr",
          },
          {
            name: "Service & Cleaning",
            price: 349,
            description: "Interior deep cleaning and deodorizing.",
            duration: "45 min",
          },
        ],
      },
      {
        name: "Grill Microwave",
        slug: "grill-microwave",
        icon: "🔥",
        serviceTypes: [
          {
            name: "Repair",
            price: 549,
            description:
              "Fix heating, grill element, turntable, and panel issues.",
            duration: "1 hr",
          },
          {
            name: "Not Heating",
            price: 649,
            description:
              "Identify and fix magnetron and grill heating element faults.",
            duration: "1 hr",
          },
          {
            name: "Service & Cleaning",
            price: 399,
            description: "Grill element and interior cleaning.",
            duration: "45 min",
          },
        ],
      },
      {
        name: "Convection",
        slug: "convection",
        icon: "🌀",
        serviceTypes: [
          {
            name: "Repair",
            price: 649,
            description:
              "Fix convection fan, heating element, and control board.",
            duration: "1–2 hrs",
          },
          {
            name: "Not Heating",
            price: 749,
            description: "Full diagnostic and repair of heating system.",
            duration: "1–2 hrs",
          },
          {
            name: "Service & Cleaning",
            price: 449,
            description: "Convection fan and cavity cleaning.",
            duration: "1 hr",
          },
        ],
      },
      {
        name: "OTG",
        slug: "otg",
        icon: "🍞",
        serviceTypes: [
          {
            name: "Repair",
            price: 449,
            description: "Fix heating coil, thermostat, and timer faults.",
            duration: "1 hr",
          },
          {
            name: "Service & Cleaning",
            price: 349,
            description: "Interior de-greasing and element check.",
            duration: "45 min",
          },
        ],
      },
    ],
  },
  {
    title: "Plumbing",
    slug: "plumbing",
    icon: Wrench,
    color: "from-indigo-500 to-blue-500",
    bgColor: "bg-indigo-50",
    description: "24/7 emergency plumbing services",
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800&h=600&fit=crop",
    carouselSlides: [
      {
        title: "Emergency Plumbing",
        subtitle: "24/7 leak fix & pipe repair",
        image:
          "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=1200&h=600&fit=crop",
      },
      {
        title: "Drain Cleaning",
        subtitle: "High-pressure hydro-jetting for clear drains",
        image:
          "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1200&h=600&fit=crop",
      },
      {
        title: "Water Heater Service",
        subtitle: "Installation, repair & descaling",
        image:
          "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1200&h=600&fit=crop",
      },
    ],
    machineTypes: [
      {
        name: "Pipe Repair",
        slug: "pipe-repair",
        icon: "🔧",
        serviceTypes: [
          {
            name: "Leak Fix",
            price: 399,
            description:
              "Identify and fix pipe leaks with proper sealing and fittings.",
            duration: "1 hr",
          },
          {
            name: "Pipe Replacement",
            price: 799,
            description:
              "Replace damaged or rusted pipes with new PVC/CPVC pipes.",
            duration: "2 hrs",
          },
          {
            name: "Blockage Clearing",
            price: 499,
            description: "Clear blocked pipes using rods and hydro-jetting.",
            duration: "1 hr",
          },
        ],
      },
      {
        name: "Tap & Faucet",
        slug: "tap-faucet",
        icon: "🚰",
        serviceTypes: [
          {
            name: "Leaking Tap Fix",
            price: 299,
            description:
              "Replace washer, O-ring, or cartridge to fix dripping taps.",
            duration: "30 min",
          },
          {
            name: "Tap Replacement",
            price: 499,
            description:
              "Full replacement of old or damaged tap with new fitting.",
            duration: "45 min",
          },
          {
            name: "Installation",
            price: 399,
            description:
              "Install new tap/faucet with proper fitting and sealing.",
            duration: "45 min",
          },
        ],
      },
      {
        name: "Water Heater",
        slug: "water-heater",
        icon: "🌡️",
        serviceTypes: [
          {
            name: "Repair",
            price: 599,
            description:
              "Fix heating element, thermostat, and safety valve issues.",
            duration: "1 hr",
          },
          {
            name: "Installation",
            price: 899,
            description:
              "Install new water heater with proper plumbing and wiring support.",
            duration: "2 hrs",
          },
          {
            name: "Service & Descaling",
            price: 499,
            description: "Remove scale deposits and check safety valve.",
            duration: "1 hr",
          },
        ],
      },
      {
        name: "Drain Cleaning",
        slug: "drain-cleaning",
        icon: "🕳️",
        serviceTypes: [
          {
            name: "Kitchen Drain",
            price: 349,
            description: "Unclog kitchen sink drain and grease trap cleaning.",
            duration: "45 min",
          },
          {
            name: "Bathroom Drain",
            price: 349,
            description: "Clear blocked bathroom drain and floor trap.",
            duration: "45 min",
          },
          {
            name: "Main Line Cleaning",
            price: 999,
            description: "High-pressure hydro-jetting for main sewage line.",
            duration: "2 hrs",
          },
        ],
      },
    ],
  },
  {
    title: "Electrical",
    slug: "electrical",
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
    bgColor: "bg-yellow-50",
    description: "Certified electrical repair and installation",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&h=600&fit=crop",
    carouselSlides: [
      {
        title: "Electrical Repairs",
        subtitle: "Certified electricians for safe, reliable fixes",
        image:
          "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1200&h=600&fit=crop",
      },
      {
        title: "Wiring & Rewiring",
        subtitle: "Full home wiring with MCB protection",
        image:
          "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1200&h=600&fit=crop",
      },
      {
        title: "Fan & Light Installation",
        subtitle: "Quick, clean installation by professionals",
        image:
          "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1200&h=600&fit=crop",
      },
    ],
    machineTypes: [
      {
        name: "Wiring",
        slug: "wiring",
        icon: "🔌",
        serviceTypes: [
          {
            name: "New Wiring",
            price: 1499,
            description:
              "Fresh electrical wiring for rooms with proper conduit and MCB.",
            duration: "3–4 hrs",
          },
          {
            name: "Rewiring",
            price: 999,
            description: "Replace old or burned wiring with new copper wires.",
            duration: "2–3 hrs",
          },
          {
            name: "Fault Detection",
            price: 499,
            description:
              "Identify short circuits, earthing faults, and leakage issues.",
            duration: "1 hr",
          },
        ],
      },
      {
        name: "Switchboard",
        slug: "switchboard",
        icon: "🔲",
        serviceTypes: [
          {
            name: "Repair",
            price: 299,
            description:
              "Fix faulty switches, sockets, and modular box issues.",
            duration: "45 min",
          },
          {
            name: "Replacement",
            price: 499,
            description: "Replace old switchboard with new modular design.",
            duration: "1 hr",
          },
          {
            name: "Installation",
            price: 699,
            description:
              "New switchboard installation with proper wiring connections.",
            duration: "1–2 hrs",
          },
        ],
      },
      {
        name: "Fan & Lighting",
        slug: "fan-lighting",
        icon: "💡",
        serviceTypes: [
          {
            name: "Ceiling Fan Repair",
            price: 349,
            description:
              "Fix capacitor, regulator, and blade balancing issues.",
            duration: "45 min",
          },
          {
            name: "Fan Installation",
            price: 299,
            description: "Install ceiling fan with proper hook and wiring.",
            duration: "30 min",
          },
          {
            name: "Light Installation",
            price: 249,
            description: "Install LED lights, tube lights, and spot lights.",
            duration: "30 min",
          },
          {
            name: "Chandelier Installation",
            price: 699,
            description: "Install decorative chandeliers with proper support.",
            duration: "1–2 hrs",
          },
        ],
      },
      {
        name: "MCB & Panels",
        slug: "mcb-panels",
        icon: "⚡",
        serviceTypes: [
          {
            name: "MCB Replacement",
            price: 449,
            description: "Replace tripping or faulty MCB with proper rating.",
            duration: "45 min",
          },
          {
            name: "Distribution Board",
            price: 1299,
            description:
              "Install or upgrade distribution board with ELCB and MCBs.",
            duration: "2–3 hrs",
          },
          {
            name: "Earthing",
            price: 999,
            description: "Set up proper earthing system for safety.",
            duration: "2 hrs",
          },
        ],
      },
    ],
  },
  {
    title: "Painting",
    slug: "painting",
    icon: PaintBucket,
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-50",
    description: "Professional painting services for homes and offices",
    image:
      "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=800&h=600&fit=crop",
    carouselSlides: [
      {
        title: "Interior Painting",
        subtitle: "Transform your home with premium emulsion paints",
        image:
          "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=1200&h=600&fit=crop",
      },
      {
        title: "Exterior Painting",
        subtitle: "Weather-resistant coatings for lasting beauty",
        image:
          "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=600&fit=crop",
      },
      {
        title: "Texture & Designer Finishes",
        subtitle: "Unique wall textures for a stunning look",
        image:
          "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1200&h=600&fit=crop",
      },
    ],
    machineTypes: [
      {
        name: "Interior Painting",
        slug: "interior-painting",
        icon: "🎨",
        serviceTypes: [
          {
            name: "Full Room Painting",
            price: 2999,
            description:
              "Complete interior wall and ceiling painting with premium emulsion. (Per room)",
            duration: "1 day",
          },
          {
            name: "Touch-up Painting",
            price: 999,
            description:
              "Fix patches, cracks, and stains on existing painted walls.",
            duration: "2–3 hrs",
          },
          {
            name: "Texture Painting",
            price: 3999,
            description: "Designer texture finish for accent walls. (Per room)",
            duration: "1–2 days",
          },
          {
            name: "Wallpaper Application",
            price: 1999,
            description:
              "Apply wallpaper on one or more walls with proper adhesive.",
            duration: "1 day",
          },
        ],
      },
      {
        name: "Exterior Painting",
        slug: "exterior-painting",
        icon: "🏗️",
        serviceTypes: [
          {
            name: "Exterior Emulsion",
            price: 4999,
            description:
              "Weather-resistant exterior painting with crack-fill and primer.",
            duration: "2–3 days",
          },
          {
            name: "Waterproofing",
            price: 3999,
            description:
              "Apply waterproof coating on terrace, external walls, and joints.",
            duration: "1–2 days",
          },
          {
            name: "Putty & Primer",
            price: 1999,
            description: "Surface preparation with wall putty and primer coat.",
            duration: "1 day",
          },
        ],
      },
      {
        name: "Wood Painting",
        slug: "wood-painting",
        icon: "🪵",
        serviceTypes: [
          {
            name: "Door Painting",
            price: 799,
            description:
              "Sand, prime, and paint wooden doors with enamel or PU finish.",
            duration: "2–3 hrs",
          },
          {
            name: "Furniture Polish",
            price: 999,
            description:
              "Refinish and polish wooden furniture for a fresh look.",
            duration: "2–3 hrs",
          },
          {
            name: "Window Painting",
            price: 599,
            description: "Paint and refinish wooden window frames.",
            duration: "2 hrs",
          },
        ],
      },
      {
        name: "Metal Painting",
        slug: "metal-painting",
        icon: "🔩",
        serviceTypes: [
          {
            name: "Gate Painting",
            price: 1499,
            description:
              "Rust removal, priming, and enamel painting of iron gates.",
            duration: "1 day",
          },
          {
            name: "Grille Painting",
            price: 999,
            description: "Clean and repaint window/balcony grilles.",
            duration: "2–3 hrs",
          },
          {
            name: "Railing Painting",
            price: 799,
            description:
              "Sand, prime, and paint metal railings and balustrades.",
            duration: "2 hrs",
          },
        ],
      },
    ],
  },
  {
    title: "Carpentry",
    slug: "carpentry",
    icon: Hammer,
    color: "from-amber-600 to-orange-600",
    bgColor: "bg-amber-50",
    description: "Custom carpentry and furniture repair",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop",
    carouselSlides: [
      {
        title: "Custom Carpentry",
        subtitle: "Handcrafted furniture & woodwork for your home",
        image:
          "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=600&fit=crop",
      },
      {
        title: "Furniture Repair",
        subtitle: "Fix joints, hinges, and surfaces to like-new",
        image:
          "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&h=600&fit=crop",
      },
      {
        title: "Door & Window Works",
        subtitle: "Installation, repair, and alignment services",
        image:
          "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1200&h=600&fit=crop",
      },
    ],
    machineTypes: [
      {
        name: "Furniture Repair",
        slug: "furniture-repair",
        icon: "🪑",
        serviceTypes: [
          {
            name: "Joint Fixing",
            price: 399,
            description:
              "Re-glue and reinforce loose furniture joints and connections.",
            duration: "1 hr",
          },
          {
            name: "Hinge & Lock Repair",
            price: 299,
            description: "Replace broken hinges, handles, and cabinet locks.",
            duration: "45 min",
          },
          {
            name: "Drawer Repair",
            price: 349,
            description:
              "Fix stuck, broken, or misaligned drawer slides and stops.",
            duration: "45 min",
          },
          {
            name: "Surface Repair",
            price: 499,
            description: "Fix scratches, veneer peeling, and laminate damage.",
            duration: "1 hr",
          },
        ],
      },
      {
        name: "Door & Window",
        slug: "door-window",
        icon: "🚪",
        serviceTypes: [
          {
            name: "Door Fix",
            price: 449,
            description:
              "Fix sticking doors, misaligned frames, and broken handles.",
            duration: "1 hr",
          },
          {
            name: "Lock Installation",
            price: 349,
            description:
              "Install new door locks, deadbolts, and security latches.",
            duration: "45 min",
          },
          {
            name: "Window Repair",
            price: 399,
            description: "Fix window frames, latches, and sliding tracks.",
            duration: "1 hr",
          },
          {
            name: "Door Installation",
            price: 999,
            description: "Install pre-hung or slab door with hardware.",
            duration: "2 hrs",
          },
        ],
      },
      {
        name: "Custom Furniture",
        slug: "custom-furniture",
        icon: "🛋️",
        serviceTypes: [
          {
            name: "Wardrobe",
            price: 8999,
            description:
              "Custom built-in wardrobe with sliding or hinged doors. (Per unit estimate)",
            duration: "2–3 days",
          },
          {
            name: "Kitchen Cabinet",
            price: 5999,
            description: "Custom modular kitchen cabinets as per measurements.",
            duration: "2 days",
          },
          {
            name: "TV Unit",
            price: 3999,
            description: "Custom TV unit with storage and cable management.",
            duration: "1 day",
          },
          {
            name: "Study Table",
            price: 2999,
            description: "Custom study table with bookshelf and drawers.",
            duration: "1 day",
          },
        ],
      },
      {
        name: "Wall & Ceiling",
        slug: "wall-ceiling",
        icon: "🏠",
        serviceTypes: [
          {
            name: "False Ceiling",
            price: 4999,
            description:
              "Gypsum/POP false ceiling with recessed lighting. (Per room)",
            duration: "2 days",
          },
          {
            name: "Wall Paneling",
            price: 2999,
            description: "Decorative wooden wall panels for accent walls.",
            duration: "1 day",
          },
          {
            name: "Shelving Installation",
            price: 999,
            description:
              "Install floating shelves or bracket shelves on walls.",
            duration: "2 hrs",
          },
          {
            name: "Partition Wall",
            price: 3999,
            description:
              "Erect plywood/MDF partition wall with proper framing.",
            duration: "1 day",
          },
        ],
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return servicesData.find((s) => s.slug === slug);
}

export function getMachineTypeBySlug(
  service: Service,
  machineSlug: string,
): MachineType | undefined {
  return service.machineTypes.find((m) => m.slug === machineSlug);
}
