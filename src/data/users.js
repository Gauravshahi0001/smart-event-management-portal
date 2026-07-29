export const initialUsers = [
  {
    id: 1,
    name: "Alex Johnson",
    email: "alex@example.com",
    password: "password123",
    role: "user"
  },
  {
    id: 2,
    name: "Jane Doe (Admin)",
    email: "admin@example.com",
    password: "adminpassword",
    role: "admin"
  }
];

export const initialBookings = [
  {
    id: "BK-9821",
    eventId: 1, // Global Tech Summit 2026
    eventTitle: "Global Tech Summit 2026",
    eventDate: "2026-09-15",
    eventLocation: "Silicon Valley Convention Center, San Jose, CA",
    eventImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
    ticketQuantity: 2,
    totalPrice: 598.00,
    bookingDate: "2026-07-28",
    status: "Upcoming" // Paid / Upcoming
  },
  {
    id: "BK-4290",
    eventId: 3, // AI & Innovation Masterclass
    eventTitle: "AI & Innovation Masterclass",
    eventDate: "2026-08-20",
    eventLocation: "Downtown Innovation Hub, Chicago, IL",
    eventImage: "https://images.unsplash.com/photo-1591115765373-5209708f7f6f?w=800&auto=format&fit=crop&q=80",
    ticketQuantity: 1,
    totalPrice: 149.00,
    bookingDate: "2026-07-25",
    status: "Upcoming"
  },
  {
    id: "BK-3112",
    eventId: 6, // Urban Art Exhibition
    eventTitle: "Urban Art & Sculpture Exhibition",
    eventDate: "2026-08-12",
    eventLocation: "Metropolis Modern Art Gallery, Seattle, WA",
    eventImage: "https://images.unsplash.com/photo-1531058020387-3be344559be6?w=800&auto=format&fit=crop&q=80",
    ticketQuantity: 3,
    totalPrice: 45.00,
    bookingDate: "2026-07-20",
    status: "Completed"
  },
  {
    id: "BK-1052",
    eventId: 5, // Food & Wine Expo
    eventTitle: "International Food & Wine Expo",
    eventDate: "2026-11-05",
    eventLocation: "Pier 27 Expo Center, San Francisco, CA",
    eventImage: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop&q=80",
    ticketQuantity: 2,
    totalPrice: 150.00,
    bookingDate: "2026-07-15",
    status: "Cancelled"
  }
];
