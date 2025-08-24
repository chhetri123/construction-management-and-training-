const mongoose = require("mongoose");


//HomePage Schema

const HomeSchema= new mongoose.Schema({
    title:String,
    description:String,
    image:String

},{
    timestamps:true
})

//Who We Are Schema
const AboutSchema= new mongoose.Schema({
    title:String,
    vision:String,
    mission:String

},{
    timestamps:true
})

//What We Offer Schema
const OfferSchema= new mongoose.Schema({
    title:String,
banners: [
      {
        image_name: String,
        offer_image: String,
      },
    ],

},{
    timestamps:true
})

//Our Projects Schema
const ProjectSchema= new mongoose.Schema({
    title:String,
  banners: [
      {
        image_name: String,
        project_image: String,
        tag:[String]
      },
    ],

},{
    timestamps:true
})

// Testimonial Schema

const TestimonilSchema= new mongoose.Schema({
    name:String,
    position:String,
    description:String,
    image:String

},{
    timestamps:true
})

// MODELS

const Home= mongoose.model("constructionHome", HomeSchema)
const About= mongoose.model("constructionAbout",AboutSchema)
const Offer= mongoose.model("constructionOffer",OfferSchema)
const Project= mongoose.model("constructionProject", ProjectSchema)
const Testimonial=mongoose.model("constructionTestimonial",TestimonilSchema)

module.exports={
    Home,About, Offer, Project,Testimonial
}