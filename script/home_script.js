const mainContainer = document.getElementById("mainContainer");
const homeLink = document.getElementById("homeLink");
const bioLink = document.getElementById("bioLink");
const projectLink = document.getElementById("projectLink");
const contactLink = document.getElementById("contactLink");

const myImage = document.getElementById('myImage');

const gitImg = document.getElementById('gitImg');
const linkedInImg = document.getElementById('linkedInImg');


gitImg.addEventListener('click', (e)=> {
    window.location.href = "https://github.com/marquizallen"
});

linkedInImg.addEventListener('click',(e)=>{
    window.location.href = "https://www.linkedin.com/in/marquiz-panganiban-b567b13b3/"

});



async function loadPage(url) {
    const response = await fetch(url);
    if(!response.ok) {
        throw new Error("Failed to load page");
    }
    const html = await response.text();
    mainContainer.innerHTML = html;
}

async function isBioLoaded() {
    const response = await fetch("biography.html");
    const html = await response.text();

    mainContainer.innerHTML = html;

    if (window.location.pathname === "biography.html") {
        bioLink.classList.add("active");
        console.log("bio loaded");
    } else {
        bioLink.classList.remove("active");
        console.log("bio unloaded");
    }
}



/*
///----///
MAIN PAGES
//=====//
*/
bioLink.addEventListener('click',(e)=>{
    loadPage("biography.html");
    isBioLoaded();
});

projectLink.addEventListener('click', (e)=>{
    loadPage("projects.html");
});

contactLink.addEventListener('click', (e)=>{
    loadPage("contacts.html");
});

homeLink.addEventListener('click',(e)=>{
    mainContainer.replaceChildren(myImage);

});

/**
 * -----------------\
 * PROJECTS PAGES |>>>>
 * -----------------/
 */

document.addEventListener("click",(e)=>{
    const timeframe = e.target.closest("#timeframe");
    if(timeframe) {
        loadPage("html_files/project_divs/timeframe.html");
    }
});

document.addEventListener("click",(e)=>{
    const allStaff= e.target.closest("#allstaff");
    if(allStaff) {
        loadPage("html_files/project_divs/allstaff.html");
        console.log("All Staff");    
    }
});

document.addEventListener("click", (e)=>{
    const loboticket = e.target.closest("#loboticket");
    if(loboticket) {
        loadPage("html_files/project_divs/ticketing.html");
    }
});

document.addEventListener("click",(e)=>{
    const recipe = e.target.closest("#recipes");
    if(recipe){
        loadPage("html_files/project_divs/recipe.html");
    }

});


document.addEventListener("click",(e)=>{
    const miniQuiz = e.target.closest("#mini-quiz");

    if(miniQuiz) {
        window.location.href="https://mini-sports-quiz.onrender.com";
    }
    
});


document.addEventListener("click",(e)=>{
    const volt = e.target.closest("#volt");

    if(volt) {
        window.location.href=" https://marquizallen.github.io/Volt-Pre-Workout-Landing-Page/";
    }
    
});

document.addEventListener("click",(e)=>{
    const rewind = e.target.closest("#rewind");

    if(rewind) {
        window.location.href="https://marquizallen.github.io/rewind-cinema/";
    }
    
});

document.addEventListener("click", (e)=>{
    const explore_allstaff = e.target.closest("#as_exploreButton");

    if(explore_allstaff) {
        window.location.href="https://github.com/marquizallen/allStaff";
    }

});

document.addEventListener("click",(e)=> {
    const explore_timeframe = e.target.closest("#tf_exploreButton");

    if(explore_timeframe) {
        window.location.href="https://github.com/marquizallen/time-frame-repository";    
    }

});

