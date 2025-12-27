import React from "react";
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import {
  Container,
  ImageContainer,
  SongDetails,
  TrackList,
  AddButton,
} from "./Song.styles.ts";

const Song = ({ id, image, title, artist, album, onAdd }) => {
  const { data } = useFetch(
    id ? `https://www.theaudiodb.com/api/v1/json/2/track.php?m=${id}` : null
  );

  const tracks = data && data.track ? data.track : [];

  return (
    <Container>
      <>
        <ImageContainer
          src={image || "https://placehold.co/300?text=No+Image"}
          alt={title}
        />
      </>

      <SongDetails>
        <h2>{title}</h2>
        <h3>Artista: {artist}</h3>

        <TrackList>
          <h4>Canciones</h4>
          <ul>
            {tracks.length > 0 ? (
              tracks.map((track) => (
                <li key={track.idTrack}>
                  <Link className="track-link" to={`/song/${track.idTrack}`}>
                    {track.intTrackNumber}. {track.strTrack}
                  </Link>
                </li>
              ))
            ) : (
              <li>Cargando canciones...</li>
            )}
          </ul>
        </TrackList>

        {onAdd && (
          <AddButton onClick={onAdd}>Agregar a mi biblioteca</AddButton>
        )}
      </SongDetails>
    </Container>
  );
};

export default Song;
