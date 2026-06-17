import { Product, Category } from '../types';

export const categories: Category[] = [
  {
    id: 'smart-watches',
    name: 'Smart Watches',
    image: 'https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'earbuds',
    name: 'Wireless Earbuds',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'headphones',
    name: 'Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400',
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'GS Wear Fenix 8 Smart Watch',
    description: 'The GS Wear Fenix 8 represents the pinnacle of wearable technology. Engineered with a premium titanium chassis and a high-definition sapphire crystal AMOLED display, it is designed to withstand the harshest environments while providing real-time biometric analysis and precision navigation.',
    price: 12500,
    originalPrice: 15000,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    category: 'smart-watches',
    isFlashSale: true,
    rating: 4.8,
    reviews: 124,
    specs: {
      Display: '1.43" AMOLED 466x466',
      Processor: 'Dual-Core Neural Engine',
      Battery: '14 Days Regular / 30 Days Eco',
      Sensors: 'BioTracker™ 4.0 PPG',
      Construction: 'Military Grade Titanium',
      Storage: '32GB Internal Matrix'
    }
  },
  {
    id: '2',
    name: 'Anker SoundCore Liberty 4 NC',
    description: 'Immerse yourself in pure acoustic precision. The Liberty 4 NC features adaptive active noise cancellation that isolates your auditory field by up to 98.5%. With custom-tuned 11mm dynamic drivers, every frequency is rendered with clinical clarity.',
    price: 18900,
    originalPrice: 22000,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    category: 'earbuds',
    isFlashSale: false,
    rating: 4.9,
    reviews: 89,
    specs: {
      ANC: 'Adaptive ANC 2.0 (98.5%)',
      Audio: 'Hi-Res LDAC Wireless',
      Battery: '10H Buds / 50H with Case',
      Charging: 'Qi Wireless & Fast USB-C',
      Standard: 'IPX4 Water Resistance',
      Interface: 'Custom touch mapping'
    }
  },
  {
    id: '3',
    name: 'Amazfit Pop 3S Smart Watch',
    description: 'A masterpiece of curved zinc alloy, the Amazfit Pop 3S features a massive 1.96" display that wraps your wrist in vibrant data. Integrated AI calling and advanced blood-oxygen monitoring make it an essential tool for the modern operative.',
    price: 8999,
    originalPrice: 11000,
    image: 'https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&q=80&w=800',
    category: 'smart-watches',
    rating: 4.5,
    reviews: 56,
    specs: {
      Display: '1.96" AMOLED HD',
      Connectivity: 'BT 5.2 Calling Hub',
      Health: '24H SpO2 & Heart Rate',
      Modes: '100+ Sports Simulation',
      Build: 'Curved Zinc Alloy Frame',
      Water: 'IP68 Certified'
    }
  },
  {
    id: '4',
    name: 'Redmi Buds 6 Pro',
    description: 'Engineered for the sonic purist, these buds deliver high-fidelity spatial audio through a dual-driver system. The 49dB deep noise cancellation ensures that your personal soundstage remains undisturbed by external interference.',
    price: 9500,
    originalPrice: 12500,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800',
    category: 'earbuds',
    isFlashSale: true,
    rating: 4.7,
    reviews: 42,
    specs: {
      Drivers: 'Dual Dynamic (11mm + 6mm)',
      Cancellation: '49dB Active Isolation',
      Latency: '54ms Ultra-Low Response',
      Audio: 'Spatial 360 Audio Engine',
      Battery: '9H Buds / 38H Case Total',
      Voice: 'Triple Mic AI Call Tech'
    }
  },
  {
    id: '5',
    name: 'Luxury Metal Chain Strap',
    description: 'Refined industrial aesthetics for your wrist. Crafted from high-grade 316L stainless steel, this strap features a precision-engineered magnetic clasp system that ensures a secure and comfortable fit during any mission.',
    price: 1500,
    originalPrice: 2000,
    image: 'https://images.unsplash.com/photo-1617672264414-ac6787860475?auto=format&fit=crop&q=80&w=800',
    category: 'accessories',
    rating: 4.6,
    reviews: 18,
    specs: {
      Material: '316L Stainless Steel',
      Clasp: 'High-Strength Magnet',
      Width: '22mm Standard Link',
      Polish: 'Anti-Corrosion Matte',
      Fit: 'Adjustable Link System',
      Compatibility: 'All Generic 22mm Swivel'
    }
  },
  {
    id: '6',
    name: 'Yolo Grace Ai Smart Watch',
    description: 'Where artificial intelligence meets executive style. The Yolo Grace Ai is not just a watch; it is a wearable assistant that synchronizes with your digital life. Featuring a stunning gold-finish bezel and advanced health-tracking sensors.',
    price: 7500,
    originalPrice: 9000,
    image: 'https://images.unsplash.com/photo-1508685096489-7as699b1b39c?auto=format&fit=crop&q=80&w=800',
    category: 'smart-watches',
    rating: 4.4,
    reviews: 31,
    specs: {
      Assistant: 'Voice-Activated AI Link',
      Finish: 'Electroplated Rose Gold',
      Health: 'Female Health Tracking+',
      Sleep: 'Advanced REM Analysis',
      Games: 'Integrated Mini-Logic',
      Alerts: 'Smart Notification Node'
    }
  }
];

export const mockUser = {
  id: 'user_1',
  name: 'Ahmed Khan',
  email: 'ahmed.k@example.com',
  phone: '+92 300 1234567',
  photoURL: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200',
  addresses: [
    {
      id: 'addr_1',
      type: 'Home' as const,
      fullName: 'Ahmed Khan',
      phoneNumber: '+92 300 1234567',
      street: 'Flat 402, Block C, Gulshan-e-Iqbal',
      city: 'Karachi',
      state: 'Sindh',
      zipCode: '75300',
      isDefault: true
    },
    {
      id: 'addr_2',
      type: 'Work' as const,
      fullName: 'Ahmed Khan',
      phoneNumber: '+92 300 1112223',
      street: 'Tech Hub, Floor 12, I.I. Chundrigar Road',
      city: 'Karachi',
      state: 'Sindh',
      zipCode: '74000',
      isDefault: false
    }
  ]
};

export const mockOrders = [
  {
    id: 'ORD-9982-X',
    userId: 'user_1',
    createdAt: '2024-03-15T10:30:00Z',
    total: 21500,
    status: 'Delivered' as const,
    items: [
      {
        productId: '1',
        name: 'GS Wear Fenix 8 Smart Watch',
        price: 12500,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'
      },
      {
        productId: '4',
        name: 'Realme Buds Air 5 Pro',
        price: 9000,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800'
      }
    ],
    shippingAddress: {
      id: 'addr_1',
      type: 'Home' as const,
      fullName: 'Ahmed Khan',
      phoneNumber: '+92 300 1234567',
      street: 'Flat 402, Block C, Gulshan-e-Iqbal',
      city: 'Karachi',
      state: 'Sindh',
      zipCode: '75300',
      isDefault: true
    }
  },
  {
    id: 'ORD-9975-Y',
    userId: 'user_1',
    createdAt: '2024-04-02T14:20:00Z',
    total: 8999,
    status: 'Shipped' as const,
    items: [
      {
        productId: '3',
        name: 'Amazfit Pop 3S Smart Watch',
        price: 8999,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&q=80&w=800'
      }
    ],
    shippingAddress: {
      id: 'addr_2',
      type: 'Work' as const,
      fullName: 'Ahmed Khan',
      phoneNumber: '+92 300 1112223',
      street: 'Tech Hub, Floor 12, I.I. Chundrigar Road',
      city: 'Karachi',
      state: 'Sindh',
      zipCode: '74000',
      isDefault: false
    }
  }
];

export const testimonials = [
  {
    id: '1',
    name: 'Bilal Basheer',
    role: 'Verified Buyer',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
    content: 'Digital Universe has completely changed my tech setup. The GS Wear Fenix is a beast! Definitely the most premium feel in this price bracket.',
    rating: 5
  },
  {
    id: '2',
    name: 'Sarah Ahmed',
    role: 'Fitness Coach',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    content: 'The battery life on the Amazfit Pop 3S is insane. I barely charge it once a week. Shipping was super fast across Karachi!',
    rating: 5
  },
  {
    id: '3',
    name: 'Zaryab Khan',
    role: 'Daily Commuter',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    content: 'Anker Liberty 4 NC is better than some headphones twice its price. The noise cancellation is medical-grade. Highly recommended.',
    rating: 4
  }
];
