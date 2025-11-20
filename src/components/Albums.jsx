import React from "react";
import {albums} from '../data/songesData';

const Albums = ({setCurrentSong,setIsPlaying,currentImg,setCurrentImg,setCurrentAlbumIndex,setCurrentSongIndex}) => {
  return (
    <div className="albums  container p-4 shadow  position-fixed">
      {/* row-1 */}
      <div className="row my-3">
        <div className="col-12 col-sm-12 col-md-12 col-lg-12">
          <div className="card shadow">
            <img src={currentImg} alt="" className="banner-music-img" />
          </div>
        </div>
      </div>

      {/* row -2 with 3 columns */}
      <div className="row my-2 ">
          {
            albums.map((album, index)=>(
              <div  className="col-12 col-sm-12 col-md-3 col-lg-3 "  key={album.id}>
              <div className="card shadow album my-2" data-aos="fade-up">
                <img src={album.image}
                onClick={()=>{
                  setCurrentAlbumIndex(index)
                  setCurrentSongIndex(0)
                  setCurrentImg(album.songs[0].image)
                  setCurrentSong(album.songs[0].src)
                  setIsPlaying(true)
                }}
                alt="" />
              </div>
            </div>
            ))
          }


      </div>
    </div>
  );
};

export default Albums;
