"use client";

import { useEffect, useState } from "react";
import {
  Bell, MapPin, ChevronDown, Search, Home, Layers, Heart,
  MessageSquareText, UserRound, ChevronRight, Phone, Globe,
  ContactRound, BookText, Pencil, ArrowLeft, CalendarDays,
  MapPinned, LogIn, Star, Clock3, Menu
} from "lucide-react";

type Tab = "Home" | "Booking" | "Favorite" | "Message" | "Profile";

const tabs: { label: Tab; icon: typeof Home }[] = [
  { label: "Home", icon: Home },
  { label: "Booking", icon: Layers },
  { label: "Favorite", icon: Heart },
  { label: "Message", icon: MessageSquareText },
  { label: "Profile", icon: UserRound },
];

export default function MiniApp() {
  const [activeTab, setActiveTab] = useState<Tab>("Home");
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("Rue Pasteur No. 51, K...");
  const [notice, setNotice] = useState("");
  const [telegramName, setTelegramName] = useState("");

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (!tg) return;
    tg.ready();
    tg.expand();
    const user = tg.initDataUnsafe?.user;
    if (user?.first_name) setTelegramName([user.first_name, user.last_name].filter(Boolean).join(" "));
  }, []);

  const notify = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2400);
  };

  return (
    <main className="app-shell">
      {activeTab === "Home" ? (
        <HomeScreen
          search={search}
          setSearch={setSearch}
          location={location}
          onLocation={() => notify("Location selection can be connected to your location service.")}
          onBell={() => notify("You have no new notifications.")}
          onMascot={() => notify("How can we help you?")}
        />
      ) : activeTab === "Profile" ? (
        <ProfileScreen
          name={telegramName}
          onLogin={() => notify("Connect this button to your login and registration flow.")}
          onItem={(label) => notify(`${label} page is ready to be connected.`)}
        />
      ) : (
        <PlaceholderScreen tab={activeTab} onAction={() => notify(`${activeTab} will be connected to your backend.`)} />
      )}

      <nav className="bottom-nav" aria-label="Main navigation">
        {tabs.map(({ label, icon: Icon }) => {
          const active = activeTab === label;
          return (
            <button
              key={label}
              className={`nav-item ${active ? "active" : ""}`}
              onClick={() => setActiveTab(label)}
              aria-current={active ? "page" : undefined}
            >
              <span className="nav-icon"><Icon size={27} strokeWidth={active ? 2.4 : 2} /></span>
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
      {notice && <div className="toast" role="status">{notice}</div>}
    </main>
  );
}

function HomeScreen({
  search, setSearch, location, onLocation, onBell, onMascot
}: {
  search: string;
  setSearch: (value: string) => void;
  location: string;
  onLocation: () => void;
  onBell: () => void;
  onMascot: () => void;
}) {
  return (
    <>
      <header className="home-header">
        <div className="location-row">
          <button className="location-button" onClick={onLocation}>
            <MapPin size={27} fill="white" strokeWidth={1.8} />
            <span className="location-copy">
              <small>Your Location</small>
              <strong>{location}</strong>
            </span>
            <ChevronDown size={18} />
          </button>
          <button className="notification-button" aria-label="Notifications" onClick={onBell}>
            <Bell size={24} />
          </button>
        </div>
        <label className="search-box">
          <Search size={25} color="#8b8b8b" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="What service are you looking for?"
            aria-label="Search services"
          />
          {search && <button className="clear-search" onClick={() => setSearch("")} aria-label="Clear search">×</button>}
        </label>
      </header>
      <section className="home-content">
        {search.trim() && (
          <div className="search-hint">
            Searching services for <strong>“{search}”</strong>
          </div>
        )}
        <button className="help-fab" onClick={onMascot} aria-label="Open help assistant">
          <span className="mascot-face">🐯</span>
          <span className="help-dot" />
        </button>
      </section>
    </>
  );
}

function ProfileScreen({ name, onLogin, onItem }: { name: string; onLogin: () => void; onItem: (label: string) => void }) {
  const accountItems = [
    { label: "Edit your phone number", icon: Phone },
    { label: "Edit your address", icon: MapPin },
    { label: "Select Language", icon: Globe },
  ];
  const infoItems = [
    { label: "About us", icon: ContactRound },
    { label: "Term and Conditions", icon: BookText },
    { label: "Contact Us", icon: Phone },
  ];

  return (
    <section className="profile-screen">
      <div className="profile-avatar-wrap">
        <div className="profile-avatar">{name ? name.charAt(0).toUpperCase() : "👨🏻"}</div>
        <button className="edit-avatar" aria-label="Edit profile picture" onClick={() => onItem("Profile photo")}><Pencil size={15} /></button>
      </div>
      {name && <p className="telegram-greeting">Hello, {name}</p>}
      <div className="profile-card">
        {accountItems.map(({ label, icon: Icon }) => (
          <button className="profile-row" key={label} onClick={() => onItem(label)}>
            <Icon size={21} fill={label === "Edit your phone number" ? "currentColor" : "none"} />
            <span>{label}</span>
            <ChevronRight size={23} />
          </button>
        ))}
      </div>
      <div className="profile-card info-card">
        {infoItems.map(({ label, icon: Icon }) => (
          <button className="profile-row" key={label} onClick={() => onItem(label)}>
            <Icon size={21} />
            <span>{label}</span>
            <ChevronRight size={23} />
          </button>
        ))}
      </div>
      <p className="version">Version: 1.4.8 (197)</p>
      <button className="login-button" onClick={onLogin}>
        <LogIn size={19} />
        Login &amp; Register
      </button>
    </section>
  );
}

function PlaceholderScreen({ tab, onAction }: { tab: Exclude<Tab, "Home" | "Profile">; onAction: () => void }) {
  const details = {
    Booking: { icon: CalendarDays, title: "My Bookings", description: "Your upcoming and previous bookings will appear here." },
    Favorite: { icon: Heart, title: "Your Favorites", description: "Save services you love and find them here." },
    Message: { icon: MessageSquareText, title: "Messages", description: "Your conversations with service providers will appear here." },
  }[tab];
  const Icon = details.icon;
  return (
    <section className="empty-screen">
      <div className="empty-icon"><Icon size={36} /></div>
      <h1>{details.title}</h1>
      <p>{details.description}</p>
      <button className="outline-button" onClick={onAction}>Explore {tab.toLowerCase()}</button>
    </section>
  );
}
