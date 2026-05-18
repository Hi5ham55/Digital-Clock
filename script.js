
const clockEl = document.getElementById('clock');
const dateEl  = document.getElementById('date');

// This function runs every second to update the display
function updateClock() {

  // Step 1: Get the current date and time
  const now = new Date();

  // Step 2: Get hours, minutes, and seconds
  let hours   = now.getHours();   // 0 to 23
  let minutes = now.getMinutes(); // 0 to 59
  let seconds = now.getSeconds(); // 0 to 59

 
  // Step 4: Combine into HH:MM:SS format and show it
  clockEl.textContent = hours + ':' + minutes + ':' + seconds;

  // Step 5: Show the current date
  const days   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  const dayName   = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const date      = now.getDate();
  const year      = now.getFullYear();

  dateEl.textContent = dayName + ', ' + date + ' ' + monthName + ' ' + year;
}

updateClock();

setInterval(updateClock, 1000);    