/**************************************
 * File: MyClock.js
 * Purpose: clock for footer...
 *************************************/

'use strict';

function updateClock()
{
  // get the current time...
  var now = new Date();
  var hours = now.getHours();
  var minutes = now.getMinutes();
  var seconds = now.getSeconds();

  // make the hour between 0 and 24...
  hours = (hours % 24);

  // make values like '5' into '05'
  hours = addLeadingZeroWhenNecessary(hours);
  minutes = addLeadingZeroWhenNecessary(minutes);
  seconds = addLeadingZeroWhenNecessary(seconds);

  // assemble the text
  var clockText = hours + ':' + minutes + ':' + seconds + ' ';

  // Update the time display
  document.getElementById("clock").firstChild.nodeValue = clockText;
}



function addLeadingZeroWhenNecessary(value)
{
  return (value < 10 ? '0' : '') + value;
}


// draw the clock right away...
updateClock();

// draw the clock every subsequent second...
setInterval(updateClock, 1000);
