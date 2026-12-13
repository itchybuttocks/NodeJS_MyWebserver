/**************************************
 * File: MyCookie.js
 * Purpose: cookie management...
 *************************************/

'use strict';

function setCookie(cname, cvalue, exdays)
{
  const d = new Date();
  d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
  let expires = "expires=" + d.toGMTString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}



function getCookieTheme(cname)
{
  let name = cname + "=";
  let decodedCookie = decodeURIComponent(document.cookie);
  
  switch(decodedCookie)
  {
    case 1:
    case 2:
    case 3:
    case 4:
      break;
    
    default:
      decodedCookie = 1;
  }
  
  return decodedCookie;
}



function getCookie(cname)
{
  let name = cname + "=";
  let decodedCookie = decodeURIComponent(document.cookie);
  let ca = decodedCookie.split(';');

  for (let i = 0; i < ca.length; i++)
  {
    let c = ca[i];

    while (c.charAt(0) == ' ')
    {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0)
    {
      return c.substring(name.length, c.length);
    }
  }

  return "";
}
