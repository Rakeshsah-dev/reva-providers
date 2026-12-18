// @vega-provider revaArchiveHosted
// @vega-version 0.1.0
"use strict";
const entries=[{"key":"sita","title":"Sita Sings the Blues","year":2008,"language":"English","section":"Films","keywords":"animation musical ramayana sita ramayan सीता रामायण","archive":"Sita_Sings_the_Blues","creator":"Nina Paley","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","rights":"https://www.sitasingstheblues.com/","synopsis":"An animated retelling of the Ramayana interwoven with a modern relationship and vintage jazz.","files":[{"title":"Full film","path":"Sita_Sings_the_Blues_480p_2150kbps.mp4"}]},{"key":"tears","title":"Tears of Steel","year":2012,"language":"English","section":"Films","keywords":"science fiction scifi robots blender short","archive":"Tears-of-Steel","creator":"Blender Foundation / director Ian Hubert","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/","rights":"https://mango.blender.org/about/","synopsis":"In a future Amsterdam, a group tries to change the course of a conflict between people and machines.","files":[{"title":"Full short film","path":"tears_of_steel_720p.mp4"}]},{"key":"bunny","title":"Big Buck Bunny","year":2008,"language":"No dialogue","section":"Films","keywords":"animation comedy blender short bunny खरगोश","archive":"BigBuckBunny1280x720Stereo","creator":"Blender Foundation / director Sacha Goedegebure","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/","rights":"https://www.youtube.com/watch?v=YE7VzlLtp-4","synopsis":"A gentle rabbit confronts three forest bullies in this dialogue-free animated comedy.","files":[{"title":"Full short film","path":"big_buck_bunny_720_stereo.mp4"}]},{"key":"pioneer","title":"Pioneer One","year":2010,"language":"English","section":"Series","keywords":"scifi science fiction mars vodo","archive":"PioneerOneS01E01","creator":"Josh Bernhard and Bracey Smith","license":"CC BY-NC-SA 3.0 (noncommercial use)","licenseUrl":"https://creativecommons.org/licenses/by-nc-sa/3.0/","rights":"https://www.youtube.com/@pioneeronetv","synopsis":"An old Soviet capsule falls to Earth, setting off an investigation. This pilot pack includes the first episode only.","files":[{"title":"Earthfall (Pilot)","path":"Content/Pioneer.One.S01E01.REFIX.Xvid-VODO.mp4","episode":1}]}];
const archive='https://archive.org';
const pageLink=e=>archive+'/details/'+e.archive;
const image=e=>archive+'/services/img/'+e.archive;
const movieKey=e=>pageLink(e);
const clipKey=(e,i)=>download(e,e.files[i]);
const download=(e,f)=>archive+'/download/'+e.archive+'/'+f.path.split('/').map(encodeURIComponent).join('/');
const find=link=>entries.find(e=>movieKey(e)===link);
const post=e=>({title:e.title, link:movieKey(e), image:image(e),provider:'revaArchiveHosted', tag:e.section==='Films'?'Film':'Series',cornerTag:e.language});

exports.getMeta=async({link}={})=>{
 const e=find(link);if(!e){throw new Error('Title not in the curated Archive catalog');}
 const series=e.section==='Series';
 const linkList=series?[{title:'Season 1',seasonNumber:1,episodesLink:movieKey(e)+'?season=1'}]:
 [{title:'Full film',directLinks:e.files.map((f,i)=>({title:f.title,link:clipKey(e,i),type:'movie',quickDownload:true}))}];
 return {title:e.title,image:image(e),poster:image(e),imdbId:'',type:series?'series':'movie',tags:[String(e.year),e.language,e.license],
 synopsis:e.synopsis+' | Credit: '+e.creator+' | '+e.license+': '+e.licenseUrl+' | Source: '+pageLink(e)+' | Rights information: '+e.rights,
 webUrl:pageLink(e),quickDownload:!series,linkList};
};
