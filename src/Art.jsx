// The picture on the front of a card: tilted photos, or a glowing poster.
export default function Art({ moment }) {
  const { images, shape = 'photo', chips = [], art = {} } = moment

  return (
    <span className="stage">
      <span className="sun" />
      {images ? (
        <span className={`screens ${shape} count-${Math.min(images.length, 3)}`}>
          {images.slice(0, 3).map((image, i) => (
            <span key={image.src} className={`screen screen-${i + 1}`}>
              <img src={image.src} alt={image.alt} />
            </span>
          ))}
        </span>
      ) : (
        <span className="poster">
          {art.emoji && <span className="emoji" aria-hidden="true">{art.emoji}</span>}
          {art.word && <span className="word" style={{ '--letters': Math.max(art.word.length, 3) }}>{art.word}</span>}
          {art.note && <span className="note">{art.note}</span>}
        </span>
      )}
      {chips.slice(0, 3).map((chip, i) => (
        <span key={chip} className={`chip chip-${i + 1}`}>{chip}</span>
      ))}
    </span>
  )
}
