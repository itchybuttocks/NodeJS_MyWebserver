/************************************************************
 * File: MyWebServer.js
 * Purpose: webserver with multilanguage and login feature...
 ************************************************************/

'use strict';


// importing modules using ES6 syntax...
import
{
  MyTools
}
from "./js/MyTools.js";
var myTools = new MyTools();


import
{
  MyUserAuthentication,
  MyUserCredentials
}
from "./js/MyUserAuthentication.js";
var myUserAuthentication = new MyUserAuthentication();




// importing modules using ES6 syntax...
import os from "os";
import fs from "fs";
import path from "path";
import process from 'process';


const options =
{
key:
  fs.readFileSync(path.join(myTools.getDirname(), "tls", "key.pem")),
cert:
  fs.readFileSync(path.join(myTools.getDirname(), "tls", "cert.pem"))
};


/*** https-server ***/
import * as io from "socket.io"
import express from 'express';

const app = express();
import
{
  createServer
}
from "https"; // used for external accessing the webserver...

var httpsServer = createServer(options, app);
const socketio = new io.Server(httpsServer);

import session from "express-session";
import bodyParser from "body-parser";
import passport from "passport";
import LocalStrategy from "passport-local";


const sessionMiddleware = session(
{
secret: "1352645656756",
resave: true,
saveUninitialized: true,
});


// import global constants...
import
{
  globals
}
from './js/MyGlobals.js';


/***************************************/


class MyWebServer
{ 
  /**
   * initializes architecture...
   */
  init()
  {
    myLog.debug("init()");

    myLog.debug("architecture: " + os.arch());

    process.chdir(myTools.getDirname()); // required for cronjob call as user 'root'...
    myLog.debug("current directory: " + myTools.getDirname());
  }


  /**
   * starts the web-server...
   */
  startWebServer()
  {
    myLog.debug("startWebServer()");

    process.chdir(myTools.getDirname()); // required for cronjob call as user 'root'...

    this.init();

    myLog.debug("starting the webserver on port " + globals.G_PORT);

    // set the view engine to express-ejs...
    app.set("view engine", "ejs");
    
    // change default path of views for express-ejs...
    app.set("views", path.join(myTools.getDirname(), "views"));

    app.use("/js", express.static("js"));
    app.use("/js_client", express.static("js_client"));
    app.use("/css", express.static("css"));
    app.use("/images", express.static("images"));

    
    /**************************************************************************/

    
    app.use(sessionMiddleware);

    app.use(bodyParser.urlencoded(
    {
    extended: false
    }));

    app.use(passport.session());
    

    /**************************************************************************/


    // redirects default location to file "index.html"...
    app.get("/", function(req, res)
    {
      myLog.debug("app.get() --> /");

      let index = getCookieValue(req.headers.cookie, globals.G_COOKIE_LANGUAGE);
      let language = internationalization(index);
      let iThemeId = getCookieValue(req.headers.cookie, globals.G_COOKIE_THEME);

      if (!req.user)
      {
        return res.render('pages/page-login',
        {
        lang: language,
        theme: iThemeId
        });
      }

      return res.render('pages/page-main',
      {
      lang: language,
      theme: iThemeId
      });
    });


    app.get('/page-example1', function(req, res)
    {
      myLog.debug("app.get() --> /page-example1");

      let index = getCookieValue(req.headers.cookie, globals.G_COOKIE_LANGUAGE);
      let language = internationalization(index);
      let iThemeId = getCookieValue(req.headers.cookie, globals.G_COOKIE_THEME);

      if (!req.user)
      {
        return res.render('pages/page-login',
        {
        lang: language,
        theme: iThemeId
        });
      }

      res.render('pages/page-example1',
      {
      lang: language,
      theme: iThemeId
      });
    });


    app.get('/page-example2', function(req, res)
    {
      myLog.debug("app.get() --> /page-example2");

      let index = getCookieValue(req.headers.cookie, globals.G_COOKIE_LANGUAGE);
      let language = internationalization(index);
      let iThemeId = getCookieValue(req.headers.cookie, globals.G_COOKIE_THEME);

      if (!req.user)
      {
        return res.render('pages/page-login',
        {
        lang: language,
        theme: iThemeId
        });
      }

      res.render('pages/page-example2',
      {
      lang: language,
      theme: iThemeId
      });
    });


    app.get('/page-example3', function(req, res)
    {
      myLog.debug("app.get() --> /page-example3");

      let index = getCookieValue(req.headers.cookie, globals.G_COOKIE_LANGUAGE);
      let language = internationalization(index);
      let iThemeId = getCookieValue(req.headers.cookie, globals.G_COOKIE_THEME);

      if (!req.user)
      {
        return res.render('pages/page-login',
        {
        lang: language,
        theme: iThemeId
        });
      }

      res.render('pages/page-example3',
      {
      lang: language,
      theme: iThemeId
      });
    });


    app.get('/page-languages', function(req, res)
    {
      myLog.debug("app.get() --> /page-languages");

      let index = getCookieValue(req.headers.cookie, globals.G_COOKIE_LANGUAGE);
      let language = internationalization(index);
      let iThemeId = getCookieValue(req.headers.cookie, globals.G_COOKIE_THEME);

      if (!req.user)
      {
        return res.render('pages/page-login',
        {
        lang: language,
        theme: iThemeId
        });
      }

      res.render('pages/page-languages',
      {
      lang: language,
      theme: iThemeId
      });
    });


    app.get('/page-themes', function(req, res)
        {
          myLog.debug("app.get() --> /page-themes");

          let index = getCookieValue(req.headers.cookie, globals.G_COOKIE_LANGUAGE);
          let language = internationalization(index);
          let iThemeId = getCookieValue(req.headers.cookie, globals.G_COOKIE_THEME);

          if (!req.user)
          {
            return res.render('pages/page-login',
            {
            lang: language,
            theme: iThemeId
            });
          }

          res.render('pages/page-themes',
          {
          lang: language,
          theme: iThemeId
          });
        });
        
        
    /***********************************/


    app.get("/page-log-messages", function(req, res)
    {
      myLog.debug("app.get() --> /page-log-messages");

      let index = getCookieValue(req.headers.cookie, globals.G_COOKIE_LANGUAGE);
      let language = internationalization(index);
      let iThemeId = getCookieValue(req.headers.cookie, globals.G_COOKIE_THEME);

      if (!req.user)
      {
        return res.render('pages/page-login',
        {
        lang: language,
        theme: iThemeId
        });
      }

      res.render('pages/page-log-messages',
      {
      lang: language,
      theme: iThemeId
      });
    });


    app.get("/page-system", function(req, res)
    {
      myLog.debug("app.get() --> /page-system");

      let index = getCookieValue(req.headers.cookie, globals.G_COOKIE_LANGUAGE);
      let language = internationalization(index);
      let iThemeId = getCookieValue(req.headers.cookie, globals.G_COOKIE_THEME);

      if (!req.user)
      {
        return res.render('pages/page-login',
        {
        lang: language,
        theme: iThemeId
        });
      }

      res.render('pages/page-system',
      {
      lang: language,
      theme: iThemeId
      });
    });


    /***********************************/


    app.get("/login", (req, res) =>
    {
      myLog("app.get --> page-login");

      let index = getCookieValue(req.headers.cookie, globals.G_COOKIE_LANGUAGE);
      let language = internationalization(index);
      let iThemeId = getCookieValue(req.headers.cookie, globals.G_COOKIE_THEME);

      if (req.user)
      {
        return res.render('pages/page-login',
        {
        lang: language,
        theme: iThemeId
        });
      }

      res.render('pages/page-login',
      {
      lang: language,
      theme: iThemeId
      });
    });


    app.post("/login", passport.authenticate("local",
    {
    lang: "es",
    theme: globals.G_DEFAULT_THEME, // initialize default theme..
    successRedirect: "/",
    failureRedirect: "/",
    }));


    app.get("/page-logout", (req, res) =>
    {
      myLog.debug("app.get() --> /page-logout");

      const sessionId = req.session.id;

      req.session.destroy(() =>
      {
        let index = getCookieValue(req.headers.cookie, globals.G_COOKIE_LANGUAGE);
        let language = internationalization(index);
        let iThemeId = getCookieValue(req.headers.cookie, globals.G_COOKIE_THEME);

        // disconnect all Socket.IO connections linked to this session ID
        socketio.to(`session:$ {sessionId}`).disconnectSockets();

        res.render('pages/page-login',
        {
        lang: language,
        theme: iThemeId
        });
      });
    });


    /***********************************/


    app.get("/page-log-messages", function(req, res)
    {
      myLog.debug("app.get() --> /page-log-messages");

      let index = getCookieValue(req.headers.cookie, globals.G_COOKIE_LANGUAGE);
      let language = internationalization(index);
      let iThemeId = getCookieValue(req.headers.cookie, globals.G_COOKIE_THEME);

      if (!req.user)
      {
        return res.render('pages/page-login',
        {
        lang: language,
        theme: iThemeId
        });
      }

      res.render("pages/page-log-messages",
      {
      lang: language,
      theme: iThemeId
      });
    });
    
                              
    /**************************************************************************/


    passport.use(new LocalStrategy((username, password, done) =>
    {
      let strUserRole = myUserAuthentication.authenticateUserRole(username, password);
      myLog.debug("strUserRole: " + strUserRole);

      if(strUserRole == MyUserCredentials.G_USER_ROLE_ADMIN || strUserRole == MyUserCredentials.G_USER_ROLE_USER)
      {
        myLog.debug("authentication OK");

        return done(null,
        {
          id: 1,
          username
        });
      }
      else
      {
        myLog.debug("wrong credentials");
        return done(null, false);
      }
    }));


    passport.serializeUser((user, cb) =>
    {
      myLog.debug(`serializeUser $ {user.id}`);
      cb(null, user);
    });


    passport.deserializeUser((user, cb) =>
    {
      myLog.debug(`deserializeUser $ {user.id}`);
      cb(null, user);
    });


    /**************************************************************************/

    socketio.engine.use(onlyForHandshake(sessionMiddleware));
    socketio.engine.use(onlyForHandshake(passport.session()));

    socketio.engine.use(onlyForHandshake((req, res, next) =>
    {
      if (req.user)
      {
        next();
      }
      else
      {
        res.writeHead(401);
        res.end();
      }
    }));


    socketio.on("connection", function(socket)
    {
      const req = socket.request;

      socket.join(`session:$ {req.session.id}`);
      socket.join(`user:$ {req.user.id}`);


      socket.on("whoami", (cb) =>
      {
        cb(req.user.username);
      });


      socket.on("eventLogMessages", function()
      {
        myLog.debug("eventLogMessages");

        let fileName = globals.G_LOG_FILE;
        myLog.debug("fileName: " + fileName);

        if (fs.existsSync(fileName) == false)
        {
          myLog.error("error, file '" + fileName + "' not found...");
          return;
        }

        fs.readFile(fileName, 'utf8', function(err, data)
        {
          if (err)
          {
            return myLog.debug(err);
          }

          socketio.emit("eventLogMessagesResponse", data.replace(/\n/g, "<br>"));
        });
      });


      socket.on("eventSystemInfo", function()
      {
        myLog.debug("eventSystemInfo");

        let data = ("hostname: " + os.hostname() + globals.G_EOS);
        data += "arch: " + os.arch() + globals.G_EOS;
        data += "type: " + os.type() + globals.G_EOS;
        data += "platform: " + os.platform() + globals.G_EOS;
        data += "version: " + os.version + globals.G_EOS;
        data += "release: " + os.release() + globals.G_EOS;
        data += "time zone: " + Intl.DateTimeFormat().resolvedOptions().timeZone + globals.G_EOS;
        data += "uptime: " + printUptime(os.uptime()) + globals.G_EOS;
        data += "totalmem: " + printMemory(os.totalmem()) + globals.G_EOS;
        data += "freemem: " + printMemory(os.freemem()) + globals.G_EOS;
        data += "cpus: " + JSON.stringify(os.cpus()) + globals.G_EOS;
        data += "networkInterfaces: " + JSON.stringify(os.networkInterfaces()) + globals.G_EOS;
        data += "userInfo: " + JSON.stringify(os.userInfo()) + globals.G_EOS;
        data += "endianness: " + os.endianness() + globals.G_EOS;

        socketio.emit("eventUpdateSystemInfo", data.replace(/\n/g, "<br>"));
      });


      /************** exit control ***************/
      socket.on("eventExit", function()
      {
        myLog.debug("exit");
        process.exit();
      });
    });


    // https://stackoverflow.com/questions/4328540/how-to-catch-http-client-request-exceptions-in-node-js
    process.on('uncaughtException', function(err)
    {
      myLog.error("error, " + err.message + ", " + err.name + ", " + err.stack);
    });

    process.on('unhandledRejection', (err, p) =>
    {
      myLog.error("error, " + err.message + ", " + err.name + ", " + err.stack);
    });

    /************************************/


    httpsServer.listen(globals.G_PORT, function()
    {
      var myHost = os.hostname();
      myLog.output("webserver is listening at https://" + myHost + ":" + globals.G_PORT);
    });
  }

  /*** class ***/
}


/**********************************************/


/**
 * formats time into days, hours, minutes and seconds...
 */
function printUptime(time)
{
  let ut_sec = time;
  let ut_min = ut_sec / 60;
  let ut_hour = ut_min / 60;
  let ut_day = ut_hour / 24;

  ut_sec = Math.floor(ut_sec);
  ut_min = Math.floor(ut_min);
  ut_hour = Math.floor(ut_hour);
  ut_day = Math.floor(ut_day);

  ut_day = ut_day % 24;
  ut_hour = ut_hour % 60;
  ut_min = ut_min % 60;
  ut_sec = ut_sec % 60;

  return ut_day + " days(s) " + ut_hour + " hour(s) " + ut_min + " minute(s) " + ut_sec + " second(s)";
}


/**
 * converts memory value to GBytes, MBytes, KBytes and Bytes...
 */
function printMemory(memory)
{
  let memory_b = memory;
  let memory_kb = memory / 1024;
  let memory_mb = memory_kb / 1024;
  let memory_gb = memory_mb / 1024;

  memory_kb = Math.floor(memory_kb);
  memory_mb = Math.floor(memory_mb);
  memory_gb = Math.floor(memory_gb);

  memory_mb = memory_mb % 1024;
  memory_kb = memory_kb % 1024;
  memory_b = memory_b % 1024;

  // memory size
  return memory_gb + "GB " + memory_mb + "MB " + memory_kb + "KB " + memory_b + "Bytes";
}



/**
 * returns the file containing the language translation...
 */
function internationalization(index)
{
  myLog.debug("internationalization(" + index + ")");

  if (index == null || index == "")
  {
    index = globals.G_DEFAULT_LANGUAGE; // default language...
  }

  myLog.debug("index: " + index);

  let fileData = null;
  let directory = path.join(myTools.getDirname(), "languages");

  switch (index)
  {
  case "en":
    fileData = JSON.parse(fs.readFileSync(path.join(directory, "en.json")));
    break;

  case "de":
    fileData = JSON.parse(fs.readFileSync(path.join(directory, "de.json")));
    break;

  case "es":
    fileData = JSON.parse(fs.readFileSync(path.join(directory, "es.json")));
    break;

  case "fr":
    fileData = JSON.parse(fs.readFileSync(path.join(directory, "fr.json")));
    break;

  case "id":
    fileData = JSON.parse(fs.readFileSync(path.join(directory, "id.json")));
    break;

  case "it":
    fileData = JSON.parse(fs.readFileSync(path.join(directory, "it.json")));
    break;

  case "pt":
    fileData = JSON.parse(fs.readFileSync(path.join(directory, "pt.json")));
    break;

  case "ua":
    fileData = JSON.parse(fs.readFileSync(path.join(directory, "ua.json")));
    break;

  default:
    fileData = JSON.parse(fs.readFileSync(path.join(directory, "en.json")));
    break;

  }

  return fileData;
}



/**
 * returns the value of the remote cookie identified by name...
 */
function getCookieValue(cookie, name)
{
  myLog.debug("getCookieValue(" + name + ")");

  if (!cookie)
  {
    return "";
  }

  let index = cookie.split(";");

  for (let i = 0; i < index.length; i++)
  {
    let cookieArray = index[i].trim().split("=");

    if (cookieArray[0] == name)
    {
      return cookieArray[1];
    }
  }

  return "";
}



function onlyForHandshake(middleware)
{
  return (req, res, next) =>
  {
    const isHandshake = req._query.sid === undefined;

    if (isHandshake)
    {
      middleware(req, res, next);
    }
    else
    {
      next();
    }
  };
}


/**********************************************/


// exporting using ES6 syntax...
export
{
  MyWebServer
};



