import { navFeatures } from "./components/nav.js";
import { accordionFeature } from "./components/accordion.js";
import {searchFilter} from './components/searchFilter.js';
import {searchPost} from './components/searchPost.js'
import {ScrollAnimation,backToTopButton} from "./components/scroll.js";
import {recentPost} from './components/recentPost.js'
import { FormValidatorFeature } from "./components/formValidator.js"
import {teamFilter} from './components/teamFilter.js';
// import { ScrollAnimation } from "./components/scroll.js";

navFeatures()
// ScrollAnimation()

document.addEventListener('DOMContentLoaded',(e)=>{
    if(e.target.URL.includes("gallery")){
        console.log("gallery imports loaded")
        backToTopButton()
    }else if(e.target.URL.includes("services")){
        console.log("services imports loaded")
        accordionFeature()
        backToTopButton()
        searchFilter()
        searchPost()
    }else if(e.target.URL.includes("index")){
        console.log("index imports loaded")
        ScrollAnimation();
        backToTopButton();
        recentPost();
    }else if(e.target.URL.includes("team")){
        console.log("team imports loaded")
        backToTopButton()
        teamFilter()
    }else if(e.target.URL.includes("contact")){
        console.log("contact imports loaded")
        FormValidatorFeature()
    }else if(e.target.URL.includes("about")){
        console.log("about imports loaded")
        backToTopButton()
        ScrollAnimation()
    }


    console.log(typeof e.target.URL)
})