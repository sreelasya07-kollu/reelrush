import TitleTile from "./TitleTile";

function TitleGrid({ titles, isSaved, onOpen, onToggleSaved, emptyText }) {
  if (!titles.length) {
    return (
      <div className="empty-state">
        <h3>Nothing in this reel</h3>
        <p>{emptyText}</p>
      </div>
    );
  }

  return (
    <div className="title-grid">
      {titles.map((title) => (
        <TitleTile
          key={title.id}
          title={title}
          saved={isSaved(title.id)}
          onOpen={onOpen}
          onToggleSaved={onToggleSaved}
        />
      ))}
    </div>
  );
}

export default TitleGrid;
