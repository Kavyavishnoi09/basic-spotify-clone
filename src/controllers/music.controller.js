const musicModel = require("../models/music.model");
const  uploadFile = require("../services/storage.service.js");
const albumModel=require("../models/album.model.js")

const jwt = require("jsonwebtoken");

async function createMusic(req, res) {
  


    const { title } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        mssg: "No file uploaded",
      });
    }

    const result = await uploadFile(
      file.buffer.toString("base64")
    );

    const music = await musicModel.create({
      uri: result.url,
      title,
      artist: req.user.id,
    });

    return res.status(201).json({
      mssg: "music created successfully",
      music: {
        id: music._id,
        uri: music.uri,
        title: music.title,
        artist: music.artist,
      },
    });
  } 
async function createAlbum(req,res){
 

const {title,musicIds}=req.body;
const album=await albumModel.create({
    title,
    artist:req.user.id,
    musics:musicIds
})

res.status(201).json({
    mssg:"album created successfully",
    album:{
        id:album._id,
        title:album.title,
        artist:album.artist,
        music:album.musics
    }
})
    
  }
  
  async function getAllMusics(req,res){
    const musics = await musicModel.find().skip(2).limit(20).populate("artist");
      return res.status(200).json({
        mssg:"musics fetched successfully ",
        musics :musics,

     })
  }
 async function getAllAlbums(req,res){
    const albums = await albumModel.find().populate("artist");
       return res.status(200).json({
        mssg:"albums fetched successfully ",
        albums :albums,

     })
  }

  async function getAlbumById(req,res){
    const albumId=req.params.albumid;
    const album =await albumModel.findById(albumId).populate("artist","username","email")


    return res.status(200).json({
        mssg :" album fetched successfully",
        album:album

  })
  }
module.exports = { createMusic ,createAlbum,getAllMusics, getAllAlbums,getAlbumById};

 