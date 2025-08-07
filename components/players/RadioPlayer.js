import React from 'react';
import AudioPlayer from "react-h5-audio-player";

const RadioPlayer = ({ play, src, ...props }) => {

  return (
    <AudioPlayer
      className="player"
      src={src}
      {...props}
    />
  );
};

export default RadioPlayer;
