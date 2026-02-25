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
