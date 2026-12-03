
const dayEl = document.getElementById("day");
const hourEl = document.getElementById("hour");
const minuteEl = document.getElementById("minute");
const secondEl = document.getElementById("second");

const newYearTime = new Date("Jan 1, 2027 00:00:00").getTime();

// calls updateCountdown() function at top so page loaded at start */
updateCountdown();

function updateCountdown() {
    // leaving method empty gives current date and time */
    const now = new Date().getTime(); // f12 to dev tools
    //console.log(now);  //  1795876729552 gives time in milliseconds until new year date 
    const gap = newYearTime - now;
    //console.log(gap);   // shows gap reduces when refresh browser as we get closer to new year date
    const second = 1000; // 1000ms = 1 sec
    const minute = second * 60; // 60secs in 1 minute
    const hour = minute * 60;   // 60mins in 1 hour
    const day = hour * 24;      // 1day = 24hours

    const d = Math.floor(gap/day);
    //console.log(d);                              // d=33 using math.floor rounds down the remainder
    const h = Math.floor((gap % day) / hour);      // use % modulus and divide by hour
   // console.log(h);                              // remainder = 9 hours
   const m = Math.floor((gap % hour) / minute);     // remainder = 35 minutes
   const s = Math.floor((gap % minute) / second);

   // put element values into our html

   dayEl.innerText = d;
   hourEl.innerText = h;
   minuteEl.innerText = m;
   secondEl.innerText = s;

   // updates count every second to display ie 1000ms=1s
   // calls updateCountdown function every second
   setTimeout(updateCountdown, 1000);
}