/**************************************
 * File: MyLog.js
 * Purpose: message logging...
 *************************************/

'use strict';


// importing modules using ES6 syntax...
import os from "os";
import fs from "fs";
import
{
  format
}
from "date-and-time"; // since version>=4.1.0

// import global constants...
import
{
  globals
}
from "./MyGlobals.js";



/**************************************/


/**
 * this is a singleton class, 
 * only one instance is created...
 */
class MyLog
{
  constructor(file)
  {
    // singleton pattern...
    if (MyLog.instance)
    {
      return MyLog.instance;
    }

    MyLog.instance = this;

    // initialize local variables...
    
    // setting the name of the log-file...
    if(typeof file === 'undefined')
    {
      this.sourceFile = "MyLog.log";
    }
    else
    {
      this.sourceFile = file;
    }
    
    this.sourceFileSize = 0; // initial size of log-file...
    this.maxFileSize = globals.G_LOGFILE_MAXSIZE; // maximum size of log-file in bytes...
    this.targetFile = this.sourceFile + globals.G_LOGFILE_EXTENSION_ADDON; // backup log-file used as message buffer...
    this.dateFormat = globals.G_DATE_FORMAT; // set default date-format for log-messages...

    /*****/
    this.consoleEnable = false;
    this.fileEnable = false;
    this.levelOutput = false;
    this.levelDebug = false;
    this.levelWarning = false;
    this.levelError = false;

    this.init();
  }



  /**
   * initializes default values according to the current architecture...
   */
  init()
  {
    let architecture = os.arch();

    // set default values depending on the architecture...
    if (architecture.includes("arm") == true)
    {
      this.consoleEnable = true;
      this.fileEnable = false; // avoid exessive writings of RaspberrPi's sd-card...
      this.levelDebug = false;
      this.levelWarning = false;
      this.levelError = true;
      this.levelOutput = true;
      this.arm = true;
    }
    else
    {
      this.consoleEnable = true;
      this.fileEnable = false;
      this.levelOutput = true;
      this.levelDebug = false;
      this.levelWarning = true;
      this.levelError = true;
      this.arm = false;
    }

    this.sourceFileSize = this.getFileSize(this.sourceFile); // get the file-size of the log-file...
  }


  debug(message)
  {
    if (!message || this.levelDebug == false)
    {
      return;
    }

    // get the location of the debug message...
    let error = new Error();
    let stack1 = error.stack.split(globals.G_EOS)[2];
    let stack2 = stack1.replace(")", "");
    let tag = stack2.split(":").reverse();
    let line = tag[1];
    let filename = tag[2].split("/").reverse()[0];
    let time = format(new Date(), this.dateFormat);
    let logMessage = time + " D " + filename + ":" + line + " " + message;

    if (this.consoleEnable == true)
    {
      console.log(logMessage);
    }

    this.writeLogfile(logMessage);
  }


  warning(message)
  {
    if (this.levelWarning == false)
    {
      return;
    }

    let error = new Error();
    let stack1 = error.stack.split(globals.G_EOS)[2];
    let stack2 = stack1.replace(")", "");
    let tag = stack2.split(":").reverse();
    let line = tag[1];
    let filename = tag[2].split("/").reverse()[0];
    let time = format(new Date(), this.dateFormat);
    let logMessage = time + " W " + filename + ":" + line + " " + message;

    if (this.consoleEnable == true)
    {
      console.log(logMessage);
    }

    this.writeLogfile(logMessage);
  }


  error(message)
  {
    if (this.levelError == false)
    {
      return;
    }

    // to get the appropriate source of debug message,
    // do not nest the following calls, they must be strictly invoked here,
    // otherwise the name of the source file of the error message will be wrong...
    let error = new Error();
    let stack1 = error.stack.split(globals.G_EOS)[2];
    let stack2 = stack1.replace(")", "");
    let tag = stack2.split(":").reverse();
    let line = tag[1];
    let filename = tag[2].split("/").reverse()[0];
    let time = format(new Date(), this.dateFormat);
    let logMessage = time + " E " + filename + ":" + line + " " + message;

    if (this.consoleEnable == true)
    {
      console.log(logMessage);
    }

    this.writeLogfile(logMessage);
  }


  /**
   * gets detailed debug info from an error instance and
   * splits the message to console and file...
   */
  output(message)
  {
    if (this.levelOutput == false)
    {
      return;
    }

    // to get the appropriate source of debug message,
    // do not nest the following calls, they must be strictly invoked here,
    // otherwise the name of the source file of the error message will be wrong...
    let error = new Error();
    let stack1 = error.stack.split(globals.G_EOS)[2];
    let stack2 = stack1.replace(")", "");
    let tag = stack2.split(":").reverse();
    let line = tag[1];
    let filename = tag[2].split("/").reverse()[0];
    let time = format(new Date(), this.dateFormat);
    let logMessage = time + " O " + filename + ":" + line + " " + message;

    if (this.consoleEnable == true)
    {
      console.log(logMessage);
    }

    this.writeLogfile(logMessage);
  }


  /**
   * writes the message synchron to the log-file...
   */
  writeLogfile(logMessage)
  {
    // console.log("writeLogfile()");

    if (this.fileEnable == false)
    {
      return;
    }

    logMessage = logMessage + globals.G_EOS;
    this.sourceFileSize += logMessage.length;

    if (this.sourceFileSize > this.maxFileSize)
    {
      this.copyFile(this.sourceFile, this.targetFile); // copy source-file to target-file and cleanup source-file...
    }

    fs.appendFileSync(this.sourceFile, logMessage, "utf8");
  }


  /**
   * copies the content of the source-file to the target-file and empties the source-file
   */
  copyFile(source, target)
  {
    //console.log("copyFile(" + source + ", " + target + ")");

    if (fs.existsSync(target) == true)
    {
      fs.writeFileSync(target, ""); // empty  target file...
    }

    fs.copyFileSync(source, target); // copy source-file to target-file...
    fs.writeFileSync(source, "");    // empty source-file...
    this.sourceFileSize = 0;         // set the size of the empty source-file to zero...
  }


  /**
   * returns the size of a file,
   * returns zero if file does not exist...
   */
  getFileSize(filename)
  {
    if (fs.existsSync(filename) == false)
    {
      return 0;
    }

    let stats = fs.statSync(filename);
    return stats.size;
  }


  /*****************************************************/


  setDateFormat(format)
  {
    this.dateFormat = format;
  }


  setLevelOutput(level)
  {
    this.levelOutput = level;
  }


  setLevelDebug(level)
  {
    this.levelDebug = level;
  }


  getLevelDebug()
  {
    return this.levelDebug;
  }


  getArm()
  {
    return this.arm;
  }


  setLevelWarning(level)
  {
    this.levelWarning = level;
  }


  setLevelError(level)
  {
    this.levelError = level;
  }


  setFileEnable(mode)
  {
    this.fileEnable = mode;
  }


  setConsoleEnable(mode)
  {
    this.consoleEnable = mode;
  }


  setFileName(filename)
  {
    this.sourceFile = filename;
  }


  setMaxFileSize(size)
  {
    if(size > globals.G_LOGFILE_MAXSIZE)
    {
      this.maxFileSize = globals.G_LOGFILE_MAXSIZE;
    }
    else if(size < globals.G_LOGFILE_MINSIZE)
    {
      this.maxFileSize = globals.G_LOGFILE_MINSIZE;
    }

    this.maxFileSize = size;
  }
}


/**********************************************/


// exporting module using ES6 syntax...
export
{
  MyLog
};
