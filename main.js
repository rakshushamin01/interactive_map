const map = document.querySelector("svg");
const countries = document.querySelectorAll("path");
const sidePanel = document.querySelector(".side-panel");
const container = document.querySelector(".side-panel .container");
const closeBtn = document.querySelector(".close-btn");
const loading = document.querySelector(".loading");  
const zoomInBtn = document.querySelector(".zoom-in");  
const zoomOutBtn = document.querySelector(".zoom-out");  
const zoomValueOutput = document.querySelector(".zoom-value");  

//data outputs
const countryNameOutput = document.querySelector(".country-name");  
const countryFlagOutput = document.querySelector(".country-flag"); 
const cityOutput = document.querySelector(".city");   
const areaOutput = document.querySelector(".area");  
const currencyOutput = document.querySelector(".currency");  
const languagesOutput = document.querySelector(".languages");  

//loop thriugh all the countries
countries.forEach(country => {
        //adding mouse enter event to each country (cursor enters a country)
        country.addEventListener("mouseenter", function() {
        //get all classes of element the mouse enters
        const classList = [...this.classList].join('.');
        console.log(classList);
        //add a selector for matching classes 
        const selector = '.' + classList;
        //selecting all peices of land that belong to the same country
        const matchingElements = document.querySelectorAll(selector);
        //adding the hover effect
        matchingElements.forEach(el => el.style.fill = "#c99aff");
    });
    //adding a mouse add event
    country.addEventListener("mouseout",function() {
        const classList = [...this.classList].join('.');
        const selector = '.' + classList;
        const matchingElements = document.querySelectorAll(selector);
        matchingElements.forEach(el => el.style.fill = "#443d4b"); 
    });
    country.addEventListener("click", function(e) {
        loading.innerText = "Loading...";
        container.classList.add("hide");
        loading.classList.remove("hide");
        let clickedCountryName;
        if(e.target.hasAttribute("name")) {
            clickedCountryName = e.target.getAttribute("name");
        } else {
            clickedCountryName = e.target.classList.value;  
        }
        sidePanel.classList.add("side-panel-open");
        fetch(`https://restcountries.com/v3.1/name/${clickedCountryName}?fullText=true`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            console.log(data);
            setTimeout (() => {
                countryNameOutput.innerText = data[0].name.common;
                countryFlagOutput.src = data[0].flags.png;
                cityOutput.innerText = data[0].capital;
                const formatedNumber = data[0].area.toLocaleString('de-DE');
                areaOutput.innerHTML = formatedNumber + ` km<sup>2</sup>`;
                const currencies = data[0].currencies;
                currencyOutput.innerText = "";
                Object.keys(currencies).forEach(key => {
                    currencyOutput.innerHTML += `<li>${currencies[key].name}</li>`;
                });
                const languages = data[0].languages;
                languagesOutput.innerText = "";
                Object.keys(languages).forEach(key => {
                    languagesOutput.innerHTML += `<li>${languages[key]}</li>`;
                });
                countryFlagOutput.onload = () => {
                    container.classList.remove("hide");
                    loading.classList.add("hide");
                };
            }, 500);
        })
        .catch(error => {
                loading.innerText = "No data to show for the selected country";
                console.error("There was a problem with the fetch operation:", error);
        });
    });
});

closeBtn.addEventListener("click", () => {
    sidePanel.classList.remove("side-panel-open");
});

let zoomValue = 100;
zoomOutBtn.disabled = true;

zoomInBtn.addEventListener("click", () => {
    zoomOutBtn.disabled = false;
    zoomValue +=100;
    if(zoomValue < 500){
       zoomInBtn.disabled = false; 
    } else {
        zoomInBtn.disabled = true; 
    }
    map.style.width = zoomValue + "vw";
    map.style.height = zoomValue + "vh";
    zoomValueOutput.innerText = zoomValue + "%";
});

zoomOutBtn.addEventListener("click", () => { 
    zoomInBtn.disabled = false; 
    zoomValue -=100; 
    if(zoomValue > 100){
       zoomOutBtn.disabled = false; 
    } else {
       zoomOutBtn.disabled = true; 
    }
    map.style.width = zoomValue + "vw";
    map.style.height = zoomValue + "vh";
    zoomValueOutput.innerText = zoomValue + "%";
});


let highlightedCountry = null; // Track the currently highlighted country

// Update the click event to track highlighted country
countries.forEach(country => {
    country.addEventListener("click", function(e) {
        // Reset previous highlighted country if exists
        if (highlightedCountry) {
            highlightedCountry.style.fill = "#443d4b"; 
        }

        highlightedCountry = this; // Store the newly clicked country
        highlightedCountry.style.fill = "#c99aff"; // Highlight it

        handleCountryClick({ target: this });
    });
});




function searchCountry() {
    const queryInput = document.getElementById("countrySearch");
    const query = document.getElementById("countrySearch").value.trim().toLowerCase();
    const countries = document.querySelectorAll("svg path[id]");
     let found = false;

    countries.forEach(country => {
        // country.style.fill = "#c99aff";
         const countryName = country.getAttribute("name")?.toLowerCase();
        if (countryName === query) {
            found = true;
             if (highlightedCountry) highlightedCountry.style.fill = "#443d4b";
                highlightedCountry = country;
             country.style.fill = "#c99aff";
              country.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
            //   openSidePanel(country);
               handleCountryClick({ target: country });
        }
    });
        if (!found) alert("Country not found!");
    
     queryInput.value = "";
}
function handleCountryClick(e) {
    loading.innerText = "Loading...";
    container.classList.add("hide");
    loading.classList.remove("hide");

    let clickedCountryName;
    if (e.target.hasAttribute("name")) {
        clickedCountryName = e.target.getAttribute("name");
    } else {
        clickedCountryName = e.target.classList.value;
    }

    sidePanel.classList.add("side-panel-open");

    fetch(`https://restcountries.com/v3.1/name/${clickedCountryName}`)
        .then(response => {
            if (!response.ok) throw new Error("Network response was not ok");
            return response.json();
        })
        .then(data => {
            setTimeout(() => {
                countryNameOutput.innerText = data[0].name.common;
                countryFlagOutput.src = data[0].flags.png;
                cityOutput.innerText = data[0].capital;
                const formattedNumber = data[0].area.toLocaleString("de-DE");
                areaOutput.innerHTML = formattedNumber + ` km<sup>2</sup>`;

                currencyOutput.innerText = "";
                Object.keys(data[0].currencies).forEach(key => {
                    currencyOutput.innerHTML += `<li>${data[0].currencies[key].name}</li>`;
                });

                languagesOutput.innerText = "";
                Object.keys(data[0].languages).forEach(key => {
                    languagesOutput.innerHTML += `<li>${data[0].languages[key]}</li>`;
                });

                countryFlagOutput.onload = () => {
                    container.classList.remove("hide");
                    loading.classList.add("hide");
                };
            }, 500);
        })
        .catch(error => {
            loading.innerText = "No data to show for the selected country";
            console.error("Fetch error:", error);
        });
}

closeBtn.addEventListener("click", () => {
    sidePanel.classList.remove("side-panel-open");
    if (highlightedCountry) {
        highlightedCountry.style.fill = "#443d4b"; // Reset to default
        highlightedCountry = null; // Clear reference
    }
});


/* Close side panel */
function closeSidePanel() {
    document.querySelector(".side-panel").classList.remove("side-panel-open");


};

//     const countries = document.querySelectorAll("svg path[id]");
//       countries.forEach(country => {
//        country.style.fill = "#443d4b";
//    });
//  document.querySelectorAll("svg path[id]").forEach(c => {
//         c.style.fill = "#726c79";  // your default color
//     });