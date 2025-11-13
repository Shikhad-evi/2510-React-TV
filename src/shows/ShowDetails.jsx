// src/components/ShowDetails.jsx
import { useState } from 'react';
import { EpisodeList } from '../episodes/EpisodeList';
import { EpisodeDetails } from '../episodes/EpisodeDetails';

export function ShowDetails({ show }) {
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  if (!show) {
    return (
      <div className="show-details">
        <p>Please select a show to view its episodes!</p>
      </div>
    );
  }

  return (
    <div className="show-details">
      <h2>{show.name}</h2>
      <p>{show.description}</p>
      <div className="episodes-container">
        <EpisodeList 
          episodes={show.episodes}
          selectedEpisode={selectedEpisode}
          onSelectEpisode={setSelectedEpisode}
        />
        <EpisodeDetails episode={selectedEpisode} />
      </div>
    </div>
  );
}