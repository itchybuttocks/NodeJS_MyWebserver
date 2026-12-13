/**************************************
 * File: page-main.js
 * Purpose: display management...
 *************************************/

'use strict';


var socket = io.connect();


function pageInit()
{
  socket.emit("eventSystemInfo");
}


function buttonExit()
{
  // alert("buttonExit()");
  socket.emit("eventExit");
}



// display system info...
socket.on("eventUpdateSystemInfo", function(data)
{
  document.getElementById("data").innerHTML = data;
});
