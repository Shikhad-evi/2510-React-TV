
export function ShowSelection({ shows, setSelectedShow }) {
  const handleShowClick = (show) => {
    setSelectedShow(show);
  };

  return (
    <nav className="show-selection">
      {shows.map(show => (
        <a
          key={show.id}
          className="show"
          onClick={() => handleShowClick(show)}
          style={{ cursor: 'pointer' }}
        >
          {show.name}
        </a>
      ))}
    </nav>
  );
}