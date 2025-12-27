import Header from "./components/Header";
import Home from "./components/Home";
import SongDetails from "./components/SongDetails";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import { useState, useEffect } from "react";

import useFetch from "./hooks/useFetch";
import { GlobalStyle } from "./theme/GlobalStyles";

function App() {
  const [songs, setSongs] = useState([]);
  const [library, setLibrary] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const url = searchQuery
    ? `https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(
        searchQuery
      )}`
    : null;

  const { data, loading, error, refetch } = useFetch(url);

  useEffect(() => {
    if (data && data.album) {
      const transformedSongs = data.album.map((album) => ({
        id: parseInt(album.idAlbum),
        title: album.strAlbum,
        artist: album.strArtist,
        album: album.strAlbum,
        image: album.strAlbumThumb || "https://placehold.co/300?text=No+Image",
      }));
      setSongs(transformedSongs);
    } else if (data && data.album === null) {
      setSongs([]);
    } else if (!data) {
      // Reset if no data (e.g. empty search or error)
      if (!loading) setSongs([]);
    }
  }, [data, loading]);

  const addToLibrary = (song) => {
    if (library.some((s) => s.id === song.id)) {
      alert("Esta canción ya está en tu biblioteca");
      return;
    }
    setLibrary([...library, song]);
  };

  useEffect(() => {
    console.log("La biblioteca se ha actualizado");
  }, [library]);

  return (
    <div className="App">
      <GlobalStyle />
      <Header appTitle="Biblioteca Musical" />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              setSearchQuery={setSearchQuery}
              filteredSongs={songs}
              addToLibrary={addToLibrary}
              library={library}
              loading={loading}
              error={error}
              handleRetry={refetch}
            />
          }
        />
        <Route path="/song/:id" element={<SongDetails />} />
      </Routes>
    </div>
  );
}

export default App;
