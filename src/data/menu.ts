import { MenuItem, Testimonial } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Signature Latte',
    description: 'Double shot of our house espresso with silky steamed milk and a hint of vanilla.',
    price: 5.50,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=800&auto=format&fit=crop',
    isPopular: true
  },
  {
    id: '2',
    name: 'Matcha Ritual',
    description: 'Ceremonial grade matcha whisked with oat milk for a meditative experience.',
    price: 6.00,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=800&auto=format&fit=crop',
    isPopular: true
  },
  {
    id: '3',
    name: 'Vanilla Bean Croissant',
    description: 'Flaky, buttery layers filled with Tahitian vanilla bean custard.',
    price: 4.75,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?q=80&w=800&auto=format&fit=crop',
    isPopular: true
  },
  {
    id: '4',
    name: 'Avocado Tartine',
    description: 'Crushed avocado, chili flakes, and organic poached egg on sourdough.',
    price: 12.50,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '5',
    name: 'Ethiopian Cold Brew',
    description: 'Steeped for 18 hours, featuring notes of jasmine and citrus.',
    price: 5.25,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '6',
    name: 'Wildberry Cheesecake',
    description: 'Creamy New York style cheesecake topped with a forest berry reduction.',
    price: 7.50,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=800&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Elena Vance',
    role: 'Local Resident',
    content: 'The atmosphere here is unmatched. It\'s my go-to spot for morning reflection and the best latte in the city.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    role: 'Digital Nomad',
    content: 'Reliable Wi-Fi, perfect lighting, and coffee that actually tastes like coffee. A true hidden gem.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop'
  }
];
