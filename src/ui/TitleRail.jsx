import TitleTile from "./TitleTile";

function TitleRail({
  kicker,
  heading,
  titles,
  isSaved,
  onOpen,
  onToggleSaved,
}) {
  if (!titles.length) return null;

  return (
    <section className="title-rail">
      <div className="rail-head">
        <p className="kicker">{kicker}</p>
        <h2>{heading}</h2>
      </div>
      <div className="rail-track">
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
    </section>
  );
}

export default TitleRail;
