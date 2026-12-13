/**************************************
 * File: page-example3.js
 *************************************/

'use strict';


var socket = io.connect();


function pageInit()
{
  socket.emit("eventExample3");
}


