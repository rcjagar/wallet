import React, { useRef, useState } from 'react';
import AudioProgress from '@components/common/AudioProgress';
import Player from './Player';

const AudioPlayer = ({ playing, url = 'https://storage.googleapis.com/media-session/elephants-dream/the-wires.mp3', }) => {
  const playerRef = useRef();
  const [played, setPlayed] = useState();
  const [duration, setDuration] = useState();
  const [progress, setProgress] = useState();

  const onProgress = ({ loadedSeconds, playedSeconds, played }) => {
    setDuration(Math.floor(loadedSeconds));
    setPlayed(Math.floor(playedSeconds));
    setProgress(parseInt(played * 100));
  };

  const handleSeekTo = (percentage) => {
    setProgress(percentage);
    playerRef.current.seekTo(parseFloat(duration * (percentage/100)));
  };

  return (
    <>
      <AudioProgress onChange={handleSeekTo} played={played} duration={duration} progress={progress} />
      <Player ref={playerRef} playing={playing} onProgress={onProgress} width="100%" height="0" url={url} />
    </>
  );
};

export default AudioPlayer;
