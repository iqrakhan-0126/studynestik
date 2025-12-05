import React,{useRef} from 'react'
import './VedioPlayer.css'
import videoSrc from '../../assets/vedio.mp4';

const VedioPlayer = ({playState,setPlayState}) => {

 const player = useRef(null);


 const closePlayer = (e)=>{
  if(e.target=== player.current){
     setPlayState(false);
  }
 }

  return (
    <div className={`video-player ${playState?'':'hide'}`} ref={player} onClick={closePlayer}>
        <video src={videoSrc} autoPlay muted controls></video>
    </div>
  )
}

export default VedioPlayer