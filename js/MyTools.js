/**************************************
 * File: MyTools.js
 * Purpose: providing general tools...
 *************************************/


'use strict';


// importing modules using ES6 syntax...
import
{
  fileURLToPath
}
from 'url';

import
{
  dirname,
  join
}
from 'path';


class MyTools
{
  constructor()
  {
    // singleton pattern
    if (MyTools.instance)
    {
      return MyTools.instance;
    }

    MyTools.instance = this;
  }


  getDirname()
  {
    let strFilename = fileURLToPath(import.meta.url);
    let strDirname = dirname(strFilename);
    return join(strDirname, "..");
  }
  
  
  
  /**
    * checks if text is a valid json string...
    */
   isJsonString(text)
   {
     try
     {
       JSON.parse(text);
     }
     catch (e)
     {
       return false;
     }

     return true;
   }

  /*** class ***/
}


/**********************************************/


// exporting module using ES6 syntax...
export
{
  MyTools
};
