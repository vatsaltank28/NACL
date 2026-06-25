"use client";

export interface EventType {
  id: string;
  title: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  address?: string;
  price: number;
  seats: number;
  remainingSeats: number;
  image: string;
  description: string;
  host: {
    name: string;
    role: string;
    image: string;
  };
  timeline: { time: string; event: string }[];
}

export interface RegistrationType {
  id: string;
  eventId: string;
  eventTitle: string;
  userName: string;
  userEmail: string;
  archetype: string;
  ticketType: string;
  price: number;
  date: string;
  status: "pending" | "approved" | "rejected" | "cancelled";
  qrCode: string;
}

export interface UserSession {
  name: string;
  email: string;
  archetype?: string;
  isLoggedIn: boolean;
}

const INITIAL_EVENTS: EventType[] = [
  {
    id: "nacl-flow-club-rawform-lab",
    title: "NaCl Flow Club: RawForm Lab",
    category: "Movement",
    date: "Sat Jun 27th",
    time: "10:30 AM IST",
    venue: "Fit District, Indiranagar, Bangalore",
    address: "Metro Pillar Number 55, 5th floor, 100 Feet Rd, Indira Nagar 1st Stage, H Colony, Indiranagar, Bengaluru, Karnataka 560038, India",
    price: 1499,
    seats: 25,
    remainingSeats: 22,
    image: "https://wwpiutgexsehvoqicydp.supabase.co/storage/v1/object/public/event-images/user_3ELaY1WvidCusp6N022FRw0w6bR/1780583942070-d2297891.png",
    description: "Most of us move through life using only a fraction of what our bodies are capable of.\n\nFlow Club returns to Bangalore with a 90-minute movement intensive in collaboration with FitDistrict, designed for anyone curious about moving beyond conventional fitness.\n\nThis session brings together strength, mobility, coordination, recovery, and flow through a combination of Lifestyle Strength Classes (LSC), Joint Control Training (JCT), Animal Flow, and Steel Mace Flow. Rather than focusing on aesthetics or performance alone, the experience explores how strength, control, and movement quality work together.\n\nLed by Akshay Sharma and Suhail \"Coach Fatboy\", this session brings together expertise from across the movement, strength, and fitness spectrum. With years of experience coaching individuals, athletes, and fitness communities, they will guide participants through a carefully curated exploration of strength, mobility, control, and flow in an accessible, beginner-friendly format.\n\nExpect to crawl, balance, rotate, stabilise, and explore movement patterns you may not encounter in everyday training. We'll wrap up the morning with a sauna session, a chance to slow down, recover, and reflect on the experience.\n\nNo prior experience required. Just curiosity and a willingness to move.",
    host: {
      name: "NaCl Flowclub",
      role: "Movement Curators",
      image: "https://wwpiutgexsehvoqicydp.supabase.co/storage/v1/object/public/community-media/avatars/017f3cb8-2013-4bac-8160-5bd57b87fc9d.png"
    },
    timeline: [
      { time: "10:30 AM", event: "Arrival, Check-in & Open Circle" },
      { time: "10:45 AM", event: "Joint Control & Lifestyle Strength drills" },
      { time: "11:15 AM", event: "Animal Flow Transitions & Steel Mace Swing" },
      { time: "11:45 AM", event: "Structured Coordination & Team Flow Play" },
      { time: "12:00 PM", event: "Sauna Social, Ice Tub Plunge & Integration" }
    ]
  },
  {
    id: "steel-mace-flow-breathwork",
    title: "Steel Mace Flow & Breathwork",
    category: "Fitness",
    date: "Nov 5th",
    time: "8:00 AM - 10:00 AM",
    venue: "The Nest Gym, Bandra, Mumbai",
    price: 1200,
    seats: 18,
    remainingSeats: 15,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop",
    description: "Discover the power of rotational strength and flow using the traditional Indian club / steel mace. We combine structured swing sequences with rhythmic diaphragmatic breathwork. Led by local curators, it's a deep session of concentration and dynamic power.",
    host: {
      name: "NaCl Mumbai Hub",
      role: "Strength & Conditioning Hub",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
    },
    timeline: [
      { time: "8:00 AM", event: "Arrival & Mace Weight Selection" },
      { time: "8:15 AM", event: "360 Swing Mechanics & Grip Conditioning" },
      { time: "8:45 AM", event: "Steel Mace Choreographed Flow" },
      { time: "9:30 AM", event: "Breathwork & Grounding Meditation" },
      { time: "9:50 AM", event: "Community Coffee Connection" }
    ]
  },
  {
    id: "animal-flow-mobility-intensive",
    title: "Animal Flow & Mobility Intensive",
    category: "Movement",
    date: "Dec 12th",
    time: "7:00 AM - 9:00 AM",
    venue: "Race Course Walkway, Coimbatore",
    price: 999,
    seats: 15,
    remainingSeats: 12,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop",
    description: "Take your training outdoors. Ground your movements, challenge your coordination, and build core stability with animal flow patterns on the grass. Includes posture workshops and a post-workout breakfast connection.",
    host: {
      name: "NaCl Coimbatore Hub",
      role: "Outdoor & Calisthenics Club",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    },
    timeline: [
      { time: "7:00 AM", event: "Morning Circle & Wrist Prep" },
      { time: "7:15 AM", event: "Static Activations (Beast, Crab, Scorpion)" },
      { time: "7:45 AM", event: "Travelling Forms & Transitions" },
      { time: "8:15 AM", event: "Co-created Movement Flow Jam" },
      { time: "8:45 AM", event: "Organic Breakfast & Sharing" }
    ]
  },
  {
    id: "sunset-wellness-circle-cold-plunge",
    title: "Sunset Wellness Circle & Cold Plunge",
    category: "Wellness",
    date: "Oct 24th",
    time: "5:30 PM - 7:30 PM",
    venue: "The Greenhouse Studio, Cubbon Park, Bangalore",
    price: 799,
    seats: 12,
    remainingSeats: 9,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop",
    description: "A deeply calming circle focusing on nervous system regulation. We begin with guided journaling, transition to soft restorative yoga, and conclude with an optional guided 3-minute cold plunge for mental resilience.",
    host: {
      name: "NaCl Bangalore Hub",
      role: "Wellness Curators",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
    },
    timeline: [
      { time: "5:30 PM", event: "Nervous System Check-in & Tea" },
      { time: "5:45 PM", event: "Breathwork & Somatic Grounding" },
      { time: "6:15 PM", event: "Restorative Stretching under Sunset" },
      { time: "6:45 PM", event: "Cold Plunge Briefing & Plunge Rotation" },
      { time: "7:15 PM", event: "Warm Herbal Infusions & Closing Circle" }
    ]
  }
];

const INITIAL_REGISTRATIONS: RegistrationType[] = [];

const STORAGE_KEYS = {
  EVENTS: "nacl_events",
  REGISTRATIONS: "nacl_registrations",
  USER: "nacl_user_session"
};

// Safe window checks for SSR
const isClient = typeof window !== "undefined";

export function getEvents(): EventType[] {
  if (!isClient) return INITIAL_EVENTS;
  const data = localStorage.getItem(STORAGE_KEYS.EVENTS);
  if (!data) {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(INITIAL_EVENTS));
    return INITIAL_EVENTS;
  }
  return JSON.parse(data);
}

export function saveEvents(events: EventType[]) {
  if (!isClient) return;
  localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
}

export function getEventById(id: string): EventType | undefined {
  const events = getEvents();
  return events.find(e => e.id === id);
}

export function createEvent(event: Omit<EventType, "id" | "remainingSeats">): EventType {
  const events = getEvents();
  const id = event.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const newEvent: EventType = {
    ...event,
    id,
    remainingSeats: event.seats
  };
  events.push(newEvent);
  saveEvents(events);
  return newEvent;
}

export function deleteEvent(id: string) {
  const events = getEvents();
  const filtered = events.filter(e => e.id !== id);
  saveEvents(filtered);
}

export function getRegistrations(): RegistrationType[] {
  if (!isClient) return INITIAL_REGISTRATIONS;
  const data = localStorage.getItem(STORAGE_KEYS.REGISTRATIONS);
  if (!data) {
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(INITIAL_REGISTRATIONS));
    return INITIAL_REGISTRATIONS;
  }
  return JSON.parse(data);
}

export function saveRegistrations(regs: RegistrationType[]) {
  if (!isClient) return;
  localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(regs));
}

export function createRegistration(
  eventId: string,
  userName: string,
  userEmail: string,
  archetype: string,
  ticketType: string = "General Admission"
): { registration: RegistrationType; success: boolean; message: string } {
  const events = getEvents();
  const eventIdx = events.findIndex(e => e.id === eventId);
  
  if (eventIdx === -1) {
    return { success: false, message: "Event not found", registration: {} as any };
  }

  const event = events[eventIdx];
  if (event.remainingSeats <= 0) {
    return { success: false, message: "This event is sold out!", registration: {} as any };
  }

  // Deduct seat
  event.remainingSeats -= 1;
  saveEvents(events);

  const registrations = getRegistrations();
  const id = "reg-" + Math.floor(Math.random() * 900000 + 100000);
  const code = `NACL-${event.category.toUpperCase().slice(0, 3)}-${Math.floor(Math.random() * 9000 + 1000)}`;
  
  const newReg: RegistrationType = {
    id,
    eventId,
    eventTitle: event.title,
    userName,
    userEmail,
    archetype,
    ticketType,
    price: event.price,
    date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    status: "pending",
    qrCode: code
  };

  registrations.push(newReg);
  saveRegistrations(registrations);

  return { success: true, message: "Registration successful!", registration: newReg };
}

export function getUserSession(): UserSession {
  if (!isClient) return { name: "", email: "", isLoggedIn: false };
  const data = localStorage.getItem(STORAGE_KEYS.USER);
  if (!data) {
    const defaultUser: UserSession = { name: "Guest User", email: "guest@nacl.in", isLoggedIn: false };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(defaultUser));
    return defaultUser;
  }
  return JSON.parse(data);
}

export function saveUserSession(session: UserSession) {
  if (!isClient) return;
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(session));
}

export function updateRegistrationStatus(id: string, status: "approved" | "rejected" | "cancelled" | "pending") {
  const regs = getRegistrations();
  const idx = regs.findIndex(r => r.id === id);
  if (idx !== -1) {
    regs[idx].status = status;
    saveRegistrations(regs);
  }
}

