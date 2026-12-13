/**************************************
 * File: page-example1.js
 *************************************/

'use strict';


var socket = io.connect();


function pageInit()
{
  socket.emit("eventExample1");
}


