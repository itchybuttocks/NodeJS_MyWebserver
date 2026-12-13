//#!/usr/bin/node

/*****************************************************
 * File: MyUserAuthentication.js
 * Purpose: starting the webserver...
 ****************************************************/

'use strict';


const MyUserCredentials =
{
  G_USER_FILE: "users.json",
  G_USER_ROLE_ERROR: "error",
  G_USER_ROLE_UNKOWN: "unknown",
  G_USER_ROLE_ADMIN: "admin",
  G_USER_ROLE_USER: "user"
}



// importing modules using ES6 syntax...
import fs from "fs";
import path from "path";


import
{
  MyTools
}
from "./MyTools.js";
var myTools = new MyTools();


var LOCAL_TEST = false;

/**************************/




class MyUserAuthentication
{
  userMap = null;
  iCount = 0;
  
  constructor()
  {
    this.iCount = this.readUserlist();
  }
 
  
  readUserlist()
    {
      myLog.debug("readUserlist()");
      
      let filename = path.join(myTools.getDirname(), MyUserCredentials.G_USER_FILE);

      if (fs.existsSync(filename) == false)
      {
        myLog.error("error, file '" + filename + "' not found...");
        return this.iCount;
      }

      // reading the file synchronous...
      let data = fs.readFileSync(filename);

      if (myTools.isJsonString(data) == false)
      {
        myLog.error("error, wrong format in file '" + filename + "'...");
        return this.iCount;
      }

      let associativeArray = JSON.parse(data);
      this.userMap = new Map(Object.entries(associativeArray)); // convert array into map...
      this.iCount = this.userMap.size;

      return this.iCount;
    }
    
    
    /**
     * returns the assigned user role.
     * returns G_USER_ROLE_UNKOWN if username and password are wrong.
     */
    authenticateUserRole(username, password)
    {
      if(this.iCount == 0)
      {
        return MyUserCredentials.G_USER_ROLE_ERROR;
      }
        
      for (var entry of this.userMap.entries())
      {
        let key = entry[0];
        let item = entry[1];
          
        if(key == username && item.password == password)
        {
          return item.role;
        }
      }
 
      return MyUserCredentials.G_USER_ROLE_UNKOWN;
    }
}


/************************/



if (LOCAL_TEST == true)
{
  // internal testing...
  myLog.setLevelDebug(true);
  myLog.setFileEnable(false);
  
  let MyUserAuthentication = new MyUserAuthentication();
  let iCount = MyUserAuthentication.readUserlist();
  myLog.debug("iCount: " + iCount);
  
  if(iCount > 0)
  {  
    let strUserrole=MyUserAuthentication.authenticateUserRole("admin","admin");
    myLog.debug("strUserrole admin: " + strUserrole);
  
    strUserrole=MyUserAuthentication.authenticateUserRole("user1","user1");
    myLog.debug("strUserrole user1: " + strUserrole);
  }
}


/**********************************************/


// exporting module using ES6 syntax...
export
{
  MyUserAuthentication,
  MyUserCredentials
};

