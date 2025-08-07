import React, { forwardRef } from 'react';
import ReactPlayer from 'react-player';

const Player = forwardRef((props, ref) => {
  return (
    <ReactPlayer
      ref={ref}
      // playing={true}
      volume={1}
      // width="50vw"
      // height="50vh"
      // onReady={() => console.log("ready now")}
      onProgress={console.log}
      {...props}
    />
  );
});

Player.displayName = "Player";

export default Player;
