import React from "react";
import Song from "./Song";
import { LibraryContainer } from "./Library.styles.ts";

const Library = ({ songs }) => {
  return (
    <LibraryContainer>
      <h2>Library</h2>
      {songs.map((song) => (
        <Song key={song.id} {...song} />
      ))}
    </LibraryContainer>
  );
};

export default Library;
