
export interface ElectronicArticle {
    id: number;
    name: string;
    category: string;
    slug: string;
    description: string;
    features: string[];
    image: string;
  }

  
  export const electronics: ElectronicArticle[] = [
    {
      id: 1,
      name: "Televisión LED 50\"",
      category: "televisions",
      slug: "television-led-50",
      description: "Televisión LED de 50 pulgadas con resolución 4K.",
      features: [
        "Resolución 4K",
        "Smart TV",
        "Conectividad HDMI y USB"
      ],
      image: "/images/electronics/tv.png"
    },
    {
      id: 2,
      name: "Laptop de Escritorio",
      category: "computers",
      slug: "laptop-escritorio",
      description: "Computadora portátil para uso académico y profesional.",
      features: [
        "Procesador multinúcleo",
        "16 GB RAM",
        "SSD 512 GB"
      ],
      image: "/images/electronics/computer.png"
    },
    {
      id: 3,
      name: "Ventilador de Torre",
      category: "fans",
      slug: "ventilador-torre",
      description: "Ventilador silencioso con múltiples velocidades.",
      features: [
        "Oscilación automática",
        "Bajo consumo energético",
        "Control remoto"
      ],
      image: "/images/electronics/fan.png"
    },
    {
      id: 4,
      name: "Monitor 27\"",
      category: "screens",
      slug: "monitor-27",
      description: "Monitor de alta resolución para diseño y programación.",
      features: [
        "Resolución QHD",
        "Panel IPS",
        "Frecuencia 144 Hz"
      ],
      image: "/images/electronics/screen.png"
    },
    {
      id: 5,
      name: "Teléfono Inteligente",
      category: "phones",
      slug: "telefono-inteligente",
      description: "Smartphone de gama media con alto rendimiento.",
      features: [
        "Pantalla AMOLED",
        "Cámara múltiple",
        "Conectividad 5G"
      ],
      image: "/images/electronics/phone.png"
    }
  ];
  