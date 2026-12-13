/**************************************
 * File: page-log-messages.js
 *************************************/

'use strict';


var socket = io.connect();


function pageInit()
{
  socket.emit("eventLogMessages");
}


// display webserver log-messages...
socket.on("eventLogMessagesResponse", function(data)
{
  document.getElementById("data").innerHTML = data;
});
