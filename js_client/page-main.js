/**************************************
 * File: page-main.js
 * Purpose: display management...
 *************************************/

'use strict';


var socket = io.connect();


function pageInit()
{
  socket.emit("eventMain");
}
