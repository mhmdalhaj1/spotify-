import { useState } from "react";
import MusicCard from "../components/MusicCard";

function Home() {
  const [showAllFocus, setShowAllFocus] = useState(false);
  const [showAllPlaylists, setShowAllPlaylists] = useState(false);

  const focusCards = [
    {
      title: "Peaceful Piano",
      description: "Peaceful piano to help you slow down, breathe and relax.",
      image:
        "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Deep Focus",
      description: "Keep calm and focus with peaceful background music.",
      image:
        "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Instrumental Study",
      description: "Focus with soft and calm instrumental music.",
      image:
        "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Focus Flow",
      description: "Uptempo instrumental hip hop beats for better focus.",
      image:
        "https://images.unsplash.com/photo-1485579149621-3123dd979885?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Beats to think to",
      description: "Focus with deep techno and electronic sounds.",
      image:
        "https://images.unsplash.com/photo-1524650359799-842906ca1c06?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Reading Adventure",
      description: "Gentle music for reading and studying.",
      image:
        "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Workday Lounge",
      description: "Relaxing background music for your working day.",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Calm Vibes",
      description: "Slow sounds that help you stay calm.",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Coding Mode",
      description: "Electronic music for coding and programming.",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Morning Focus",
      description: "Start your morning with peaceful focus music.",
      image:
        "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=500&q=80",
    },
  ];

  const spotifyPlaylists = [
    {
      title: "Today's Top Hits",
      description: "The biggest songs and popular artists right now.",
      image:
        "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "RapCaviar",
      description: "New rap songs and the biggest names in hip hop.",
      image:
        "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "All Out 2010s",
      description: "The biggest songs from the 2010s.",
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Rock Classics",
      description: "Rock legends and classic songs that never get old.",
      image:
        "https://images.unsplash.com/photo-1521337581100-8ca9a73a5f79?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Chill Hits",
      description: "Kick back and relax with these chill songs.",
      image:
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Pop Rising",
      description: "The newest and most exciting pop songs.",
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Mood Booster",
      description: "Happy songs that can improve your mood.",
      image:
        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Party Hits",
      description: "Popular party songs for a fun night.",
      image:
        "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Acoustic Hits",
      description: "Relax with popular acoustic songs.",
      image:
        "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Daily Mix",
      description: "A mix of music based on what you enjoy.",
      image:
        "https://images.unsplash.com/photo-1524650359799-842906ca1c06?auto=format&fit=crop&w=500&q=80",
    },
  ];

  const visibleFocusCards = showAllFocus
    ? focusCards
    : focusCards.slice(0, 5);

  const visibleSpotifyPlaylists = showAllPlaylists
    ? spotifyPlaylists
    : spotifyPlaylists.slice(0, 5);

  return (
    <main className="home-page">
      <section className="music-section">
        <div className="section-heading">
          <h2>Focus</h2>

          <button
            className="show-all-button"
            onClick={() => setShowAllFocus(!showAllFocus)}
          >
            {showAllFocus ? "Show less" : "Show all"}
          </button>
        </div>

        <div className="cards-grid">
          {visibleFocusCards.map((card) => (
            <MusicCard
              key={card.title}
              image={card.image}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </section>

      <section className="music-section">
        <div className="section-heading">
          <h2>Spotify Playlists</h2>

          <button
            className="show-all-button"
            onClick={() => setShowAllPlaylists(!showAllPlaylists)}
          >
            {showAllPlaylists ? "Show less" : "Show all"}
          </button>
        </div>

        <div className="cards-grid">
          {visibleSpotifyPlaylists.map((card) => (
            <MusicCard
              key={card.title}
              image={card.image}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;