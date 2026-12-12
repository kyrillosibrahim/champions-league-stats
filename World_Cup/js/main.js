// hover Navbar
var navparbutton = Array.from(document.querySelectorAll(".containner .main-nav > li > a"));
var removhover = document.getElementsByClassName("activetnavbar");
// for( x of removhover){
//     x.classList.remove("activetnavbar");
// }
for (var i = 0; i < navparbutton.length; i++) {

    navparbutton[i].addEventListener('click', function () {
        for (x of removhover) {
            x.classList.remove("activetnavbar");
        }
        this.classList.add("activetnavbar");
    }
    )
}
window.onscroll = function () {
    // Scrolling Up
    let up = document.getElementById("uppage");
    if (window.scrollY > 400) {
        up.style.display = 'flex'
    }
    else {
        up.style.display = 'none'
    }
    up.addEventListener('click', function () {
        window.scrollTo({
            left: 0,
            top: 0,
            behavior: "smooth",

        })
    })

}









// Api wc Leig
const token = "YOUR_FOOTBALL_DATA_TOKEN";
function Getstander() {
    axios.get("https://api.football-data.org/v4/competitions/WC/standings", {
        headers: {
            "X-Auth-Token": token
        }
    }).then((response) => {
    let cart = "";
    cart += `<div class="row">`;

    for(gr of response.data.standings){
        cart+=`
            <div class="col-6 mb-4" >
            <div class="col-12 rounded-4 rounded-bottom-0  shadow maincolor  py-1 ">
                <b class="text-white ms-4 m-2 d-block" style="font-size: 15px;">
                ${gr.group}
                </b>
            </div>
            <div class="col-12 mainor text-white  py-1 " style="font-size: 12px;">
                <div class="row ms-md-3 ms-2 fw-bold">
                <div class="col-md-4 pe-5 col-2">
                    <div class="row align-items-center">
                    <div class="col-2 d-none d-md-flex"></div>
                    <div class="col-md-2 col-6 fw-bold">Team</div>
                    <div class="col-md-8 col-6 text-start"></div>
                    </div>
                </div>
               <div class="col-md-2 col-1">P</div>
               <div class="col-md-2 col-1">W</div>
               <div class="col-md-2 col-1">D</div>
               <div class="col-md-2 col-1">L</div>
                </div>
            </div>    
        `
        for(tp of gr.table){
            cart += `      
            <div class="col-12 bg-body-secondary text-dark  py-2 border" style="font-size: 12px;">
                <div class="row ms-md-3 ms-2 fw-bold">
                <div class="col-md-4  col-4">
                    <div class="row align-items-center">
                    <div class="col-2 d-none d-md-flex">${tp.position}</div>
                    <div class="col-md-2 col-2 d-flex justify-content-center">
                        <img src=${tp.team.crest} alt="النصر" class="rounded-circle" style="width: 25px; height: 25px;">
                    </div>
                    <div class="col-md-8 col-6 text-md-start">${tp.team.tla}</div>
                    </div>
                </div>
                <div class="col-md-2 col-1">${tp.points}</div>
                <div class="col-md-2 col-1">${tp.won}</div>
                <div class="col-md-2 col-1">${tp.draw}</div>
                <div class="col-md-2 col-1">${tp.lost}</div>
                </div>
            </div>

            `;  
        }
        cart += `</div>`; 
    }
    
    cart += `</div>`; 
    document.getElementById("result_Empty").innerHTML = cart;
    }).catch((error) => {
        console.error("Error fetching standings:", error);
    });
}
Getstander();

// Api Champions Leig Top 10 Score
function Gettop10() {
    axios.get("https://api.football-data.org/v4/competitions/WC/scorers", {
        headers: {
            "X-Auth-Token": token
        }
    }).then((response) => {
        let cart = "";
        for (let a = 0; a <response.data.filters.limit; a++) {           
            cart += `      
                <div class="row fw-bold  text-dark text-center py-3 " id="Top10">
                <div class="col-4 border">
                    <div class="row">
                    <div class="col-4 mainor">${a+1}</div>
                    <div class="col-8">${response.data.scorers[a].player.name}</div>
                    </div>
                </div>

                <div class="col-2  border mainor">
                ${response.data.scorers[a].player.nationality}
                </div>

                <div class="col-3 border">
                    <div class="row justify-content-center align-items-center">
                    <div class="col-4">
                        <img src=${response.data.scorers[a].team.crest} alt="" class="rounded-circle" style="width: 25px; height: 25px;">
                    </div>
                    </div>
                </div>

                <div class="col-3 border">
                     ${response.data.scorers[a].goals} ( ${response.data.scorers[a].penalties+0} )
                </div>
                </div>
            `;

        }
       document.getElementById("Top10").innerHTML=cart;
    }).catch((error) => {
        console.error("Error fetching standings:", error);
    });
}
Gettop10();


// matches
function matches() {
    axios.get("https://api.football-data.org/v4/competitions/WC/matches", {
        headers: {
            "X-Auth-Token": token
        }
    }).then((response) => {
        let matches = response.data.matches;
        let groupedMatches = {};
        
        // add date and stag from opject
        for (let match of matches) {
            let date = match.utcDate.split("T")[0];
            let stage = match.stage;
        
            if (!groupedMatches[date]) {
                groupedMatches[date] = {
                    stage: stage,
                    matches: []
                };
            }
        
            groupedMatches[date].matches.push(match);
        }

    //    Creat Hedeer 
    let output = "";

    for (let date in groupedMatches) {
        // data of match day
        let stage = groupedMatches[date].stage;
        let matchesOfDay = groupedMatches[date].matches;
    
    
        // Edit date
        let formattedDate = new Date(date).toLocaleDateString("en-GB");
    
        // stage and date
        output += `
            <div class="col-12  rounded-4 rounded-bottom-0   mt-5   text-white text-center text-md-start ">
                <div class="row rounded shadow py-3 maincolor ">
                    <div class="col-md-2 col-4">${stage}</div>
                    <div class="col-md-8 col-4"></div>
                    <div class="col-md-2 col-4">${formattedDate}</div>
                </div>
            </div>
        `;
    
        // all match in this day
        for (let match of matchesOfDay) {
            output += `
                <div class="col-12">
                    <div class="row text-dark bg-body-tertiary border text-center py-2 ">
                        <div class="col-2 col-md-4 fw-bold m-auto">
                            ${match.homeTeam.name}
                        </div>
                        <div class="col-2 col-md-1">
                            <img src=
                            ${match.homeTeam.crest}
                             alt="" class="rounded-circle" style="width: 50px; height: 50px;">
                        </div>
                        <div class="col-3 col-md-2 m-auto fw-bold">
                         ${(match.score.penalties)!=null
                          ?`( ${match.score.penalties.home} )    ${match.score.extraTime.home+match.score.regularTime.home} : ${match.score.extraTime.away+match.score.regularTime.away}   ( ${match.score.penalties.away} ) `
                          :`${match.score.fullTime.home} : ${match.score.fullTime.away}` 
                         }    
                        </div>
                        <div class="col-1 col-md-1">
                            <img src=
                            ${match.awayTeam.crest}
                            alt="" class="rounded-circle" style="width: 50px; height: 50px;">
                        </div>
                        <div class="col-4 fw-bold m-auto">
                            ${match.awayTeam.name}
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    document.getElementById("tab").innerHTML = output;

    }).catch((error) => {
        console.error("Error fetching standings:", error);
    });
}
matches();


// button click in Nav Bar
function clickNavBar(){
    let CL=document.getElementById("Champions_League");
    let La=document.getElementById("La_Liga");
    let PL=document.getElementById("Premier_League");
    let WC=document.getElementById("World_Cup");
    let loading=document.getElementById("loading");
   CL.addEventListener('click',()=>{
       loading.style.display="inline"
       setTimeout(()=>{
       loading.style.display="none"
       window.location.replace("file:///D:/Front-%20End/Projects/CL%20%20UEFA%20Champions%20League/index.html")
       clearTimeout()
       },1000)
   })
   La.addEventListener('click',()=>{
       loading.style.display="inline"
       setTimeout(()=>{
       loading.style.display="none"
       window.location.replace("file:///D:/Front-%20End/Projects/CL%20%20UEFA%20Champions%20League/LaLiga/index.html")
       clearTimeout()
       },1000)
   })
   PL.addEventListener('click',()=>{
       loading.style.display="inline"
       setTimeout(()=>{
       loading.style.display="none"
       window.location.replace("file:///D:/Front-%20End/Projects/CL%20%20UEFA%20Champions%20League/Primieer-Liga/index.html")
       clearTimeout()
       },1000)
   })
   WC.addEventListener('click',()=>{
       loading.style.display="inline"
       setTimeout(()=>{
       loading.style.display="none"
       window.location.replace("file:///D:/Front-%20End/Projects/CL%20%20UEFA%20Champions%20League/World_Cup/index.html")
       clearTimeout()
       },1000)
   })
   
   
   }
   clickNavBar()