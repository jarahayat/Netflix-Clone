window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");
  setTimeout(() => {
    loader.style.display = "none";
  }, 2000);
});

// HERO WATCH BUTTON ACTION
const watchBtn = document.querySelector(".watch-btn");
watchBtn.addEventListener("click", () => {
  alert("Niche scroll karein aur kisi bhi movie ke Play button par click karein!");
});

// DARK MODE TOGGLE
const themeBtn = document.querySelector(".theme-btn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  if(document.body.classList.contains("light")){
    themeBtn.innerHTML = "☀️";
  } else {
    themeBtn.innerHTML = "🌙";
  }
});

// SEARCH FILTER
const searchBox = document.querySelector(".search-box");
const movieCards = document.querySelectorAll(".movie-card");

searchBox.addEventListener("keyup", () => {
  const searchValue = searchBox.value.toLowerCase();
  movieCards.forEach(card => {
    const movieName = card.querySelector("h3").innerText.toLowerCase();
    if(movieName.includes(searchValue)){
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});



const trailerLinks = {
  "rrr": "https://youtu.be/GY4BgdUSpbE?si=riTgJbZISyIkThX4",
  "leo": "https://youtu.be/3P-t4WRoW5c?si=ZD1XAmtJziRRhszw",
  "jawan": "https://youtu.be/Uu2QK9Z9X5E?si=adlPgSS9cN4AgXll",
  "pushpa 2": "https://youtu.be/wboGYls1Bns?si=nuFq9KTJRNjq5tUz",
  "kgf": "https://youtu.be/-KfsY-qwBS0?si=el2wX2vEKIxLE0K2",
  "salaar": "https://youtu.be/bUR_FKt7Iso?si=9OD3eUqHYvmu-ghV",
  "gamechanger": "https://youtu.be/QSu9-DBjMPI?si=HKRD259V6xQzAzPE",
  "animal": "https://youtu.be/EywX_uxreYA?si=6tbwPkUmvAhhFc-K"
};

// Poore card ki jagah sirf "Play Button" par event listener lagate hain
const playButtons = document.querySelectorAll(".movie-info button");

playButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    // Click hone par yeh page ko reload hone se rokega
    e.stopPropagation(); 
    
    // Button ke upar jo h3 hai, usse movie ka naam nikal rahe hain
    const card = button.closest(".movie-card");
    const movieName = card.querySelector("h3").innerText.toLowerCase().trim();
    
    if (trailerLinks[movieName]) {
      // Yeh line bina kisi configuration error ke YouTube open karegi
      window.open(trailerLinks[movieName], "_blank");
    } else {
      alert("Trailer link nahi mila!");
    }
  });
});

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener('submit', function(event) {
   event.preventDefault(); 

   const serviceID = 'service_uefoaz5'; 
   const templateID = 'template_sd8g6fe';

   const params = {
       // Dhyaan rakhein: Ye names wahi honi chahiye jo aapke EmailJS template mein {{ }} ke andar hain
       name: document.getElementById("user_name").value,
       email: document.getElementById("user_email").value,
       message: document.getElementById("message").value,
   };

   emailjs.send(serviceID, templateID, params)
    .then(() => {
        alert('Your message was sent successfully!');
        contactForm.reset(); 
    }, (err) => {
        alert("Something went wrong: " + JSON.stringify(err));
    });
});