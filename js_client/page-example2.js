/**************************************
 * File: page-example2.js
 *************************************/

'use strict';


var socket = io.connect();


function pageInit()
{
  socket.emit("eventExample2");
}


