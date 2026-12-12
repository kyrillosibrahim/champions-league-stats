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

// Api Champions Leig
const token = "YOUR_FOOTBALL_DATA_TOKEN";
function Getstander() {
    axios.get("https://api.football-data.org/v4/competitions/CL/standings", {
        headers: {
            "X-Auth-Token": token
        }
    }).then((response) => {
        let cart = "";
        for (let a = 0; a <response.data.standings[0].table.length; a++) {           
            const topClass = a < 9 ? "upto" : a < 24 && a >= 9 ? "uptosemi" : "";
            cart += `      
               <div class="row  text-white text-center py-2" ${topClass} id="result_Empty" style="font-size: 12px;">
                <div class="col-5">
                    <div class="row align-items-center">
                    <div class="col-1">${response.data.standings[0].table[a].position}</div>
                    <div class="col-2 d-flex justify-content-center">
                        <img src=${response.data.standings[0].table[a].team.crest} alt="النصر" class="rounded-circle" style="width: 25px; height: 25px;">
                    </div>
                    <div class="col-9 text-start d-flex align-items-center">${response.data.standings[0].table[a].team.name}</div>
                    </div>
                </div>
                <div class="col-1">${response.data.standings[0].table[a].playedGames}</div>
                <div class="col-1">${response.data.standings[0].table[a].goalsFor}:${response.data.standings[0].table[a].goalsAgainst}</div>
                <div class="col-1">${response.data.standings[0].table[a].goalDifference}</div>   
                <div class="col-1">${response.data.standings[0].table[a].points}</div>   
                <div class="col-1">${response.data.standings[0].table[a].won}</div> 
                <div class="col-1">${response.data.standings[0].table[a].draw}</div>
                <div class="col-1">${response.data.standings[0].table[a].lost}</div>
                </div>                
                </div>`;

        }
       document.getElementById("result_Empty").innerHTML=cart;
    }).catch((error) => {
        console.error("Error fetching standings:", error);
    });
}
Getstander();


// Api Champions Leig Top 10 Score
function Gettop10() {
    axios.get("https://api.football-data.org/v4/competitions/CL/scorers", {
        headers: {
            "X-Auth-Token": token
        }
    }).then((response) => {
        let cart = "";
        for (let a = 0; a <response.data.filters.limit; a++) {           
            cart += `      
                <div class="row  text-white text-center py-3 " id="Top10">
                <div class="col-4 col-md-4">
                    <div class="row">
                    <div class="col-4">${a+1}</div>
                    <div class="col-8">${response.data.scorers[a].player.name}</div>
                    </div>
                </div>

                <div class="col-2 col-md-2 d-none d-md-flex">
                ${response.data.scorers[a].player.nationality}
                </div>

                <div class="col-5 col-md-3">
                    <div class="row justify-content-center align-items-center">
                    <div class="col-4">
                        <img src=${response.data.scorers[a].team.crest} alt="" class="rounded-circle" style="width: 25px; height: 25px;">
                    </div>
                    <div class="col-8">
                    ${response.data.scorers[a].team.name}
                    </div>
                    </div>
                </div>

                <div class="col-3 col-md-3">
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
    axios.get("https://api.football-data.org/v4/competitions/CL/matches?dateFrom=2025-02-10&dateTo=2025-06-16", {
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
            <div class="col-12 rounded-2 rounded  maincolor shadow-lg  mt-5">
                <div class="row text-white  text-center py-3 mb-3">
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
                    <div class="row text-white text-center py-2 ">
                        <div class="col-2 col-md-4 fw-bold">
                            ${match.homeTeam.name==null
                            ? match.homeTeam.name="Not yet determined"
                            : match.homeTeam.name
                            }
                        </div>
                        <div class="col-2 col-md-1">
                            <img src=
                            ${match.homeTeam.crest==null
                             ?match.area.flag
                             :match.homeTeam.crest
                            }
                             alt="" class="rounded-circle" style="width: 50px; height: 50px;">
                        </div>
                        <div class="col-3 col-md-2 m-auto fw-bold">
                        ${match.score.fullTime.home == null
                            ? new Date(match.utcDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                            :(match.score.penalties)!=null
                            ?`( ${match.score.penalties.home} )    ${match.score.extraTime.home+match.score.regularTime.home} : ${match.score.extraTime.away+match.score.regularTime.away}   ( ${match.score.penalties.away} ) `
                            :`${match.score.fullTime.home} : ${match.score.fullTime.away}` 
                        }    
                        </div>
                        <div class="col-1 col-md-1">
                            <img src=
                            ${match.awayTeam.crest==null
                             ?match.area.flag
                             :match.awayTeam.crest
                            }
                            alt="" class="rounded-circle" style="width: 50px; height: 50px;">
                        </div>
                        <div class="col-4 fw-bold mb-5">
                            ${match.awayTeam.name==null
                            ? match.awayTeam.name="Not yet determined"
                            : match.awayTeam.name
                            }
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