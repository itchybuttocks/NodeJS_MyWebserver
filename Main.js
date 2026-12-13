#!/usr/bin/node

/*****************************************************
 * File: Main.js
 * Purpose: starting the webserver...
 ****************************************************/

'use strict';


// importing modules using ES6 syntax...
import tcpPortUsed from "tcp-port-used";

// import global constants...
import
{
  globals
}
from "./js/MyGlobals.js";

/**
 * this function makes sure, only one webserver instance is started...
 * if the port is occupied it does nothing, otherwise it will start the webserver...
 */
tcpPortUsed.check(globals.G_PORT, "127.0.0.1").then(function(portActive)
{
  if (portActive == true)
  {
    console.log("port " + globals.G_PORT + " in use...");
  }
  else
  {
    startProgram();
  }
}, function(err)
{
  console.error("error: ", err.message);
});



async function startProgram()
{
  let
  {
    MyLog
  } = await import("./js/MyLog.js"); // dynamic import of a class using ES6...

  // declaring a global instance 'myLog'...
  global.myLog = new MyLog(globals.G_LOG_FILE);
  global.myLog.setFileEnable(true);
  global.myLog.setConsoleEnable(true);
  global.myLog.setLevelDebug(true);
  global.myLog.setLevelError(true);
  global.myLog.setLevelWarning(true);
  global.myLog.setLevelOutput(true);

  global.myLog.output("startProgram()");

  /**************************************/

  let
  {
    MyWebServer
  } = await import("./MyWebServer.js"); // dynamic import of a class using ES6...

  global.myLog.output("starting web-server...");
  let myWebServer = new MyWebServer();
  myWebServer.startWebServer();
}


