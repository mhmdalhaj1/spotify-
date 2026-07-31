function MusicCard({ image, title, description }) {
  return (
    <article className="music-card">
      <div className="image-container">
        <img src={image} alt={title} />

        <button className="play-button">▶</button>
      </div>

      <h3>{title}</h3>

      <p>{description}</p>
    </article>
  );
}

export default MusicCard;