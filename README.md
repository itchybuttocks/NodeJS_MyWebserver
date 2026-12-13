# Webserver Framework 'MyWebserver' for NodeJS


## Description

'MyWebserver' is a useful and complete webserver framework for on Linux distributions like RasberryPi-OS and Debian.
it is based on the NodeJS module "express", which is an efficient and stable multiple-access web-server using low cpu load and low memory.
the project 'MyWebserver' can be considered as an application framework for a wide range of useful server applications in private or business network environments.


main features of 'MyWebserver':
* is a complete multiple access, stand alone webserver.
* includes express, socket.io, https, w3.css, ejs.
* uses cookie management for user specific language and theme settings..
* supports color switching of web-pages using multiple predefined w3.css-themes.
* includes multilevel message logging. 
* checks port usage during startup to support autostart with cronjob and systemctl.
* supports multiple languages.
* implements login authentication for multiple users.
* uses an ejs-header with menubar and submenus.
* contains web-pages for system-info, log-messages and example-views.
* requires low cpu load during runtime.
* if required, generates comprehensive log-messages in console or log-file, to be used for analysis and trouble shooting.

this article describes the installation of 'MyWebserver' on a Linux distribution.
use 'MyWebserver' for your software developments at own risk.

```
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
USE OR OTHER DEALINGS IN THE SOFTWARE.
```

## Dependencies

'MyWebserver' is using the following NodeJS modules (reference to file "package.json"):
* date-and-time
* ejs
* express
* express-session
* passport
* passport-local
* socket.io
* tcp-port-used


## Installation

this article explains the installation of 'MyWebserver' on a Linux distribution.
to install the required NodeJS modules, an access to the internet is required.


### checking NodeJS
make sure NodeJS is available on the host using the following commands:
```
> /usr/bin/node -v
...
> /usr/bin/npm -v
...
```

### installing 'MyWebserver'
next create a home directory for 'MyWebserver' and clone this project into it.
within the project directory install all required modules listed in file "package.json".
```
> ssh linux-user@hostname

# create the home directory or 'MyWebserver' (e. g. /opt/node-www/MyWebserver).
# the directory '/opt/node-www/' can be used for additional nodejs web-server applications.
> mkdir -p /opt/node-www/MyWebserver

# extract or copy all project files into the home directory.
...

# next install the required modules for MyWebserver.
> cd /opt/node-www/MyWebserver/

# after invoking the following command all modules 
# defined in file "package.json" are going to be installed:
> npm install
...
```


### starting 'MyWebserver' manually
```
> ssh linux-user@hostname
> cd /opt/node-www/MyWebserver
> ./Main.js
...
webserver is listening at https://hostname:9090
...
```


### accessing 'MyWebserver' in web-browser

if 'MyWebserver' has started successfully, it displays its URL in the log-message.
open a web-browser and enter the url (e. g. <https://hostname:9090>).

in the login-webpage enter username 'admin' and password 'admin'.
the values for port, username and password are defined in file ./MyWebserver/js/MyGlobals.js.


## Screenshots

### login page:

<img src="screenshots/page-login.png">

### main page:

<img src="screenshots/page-main.png">

### language selection:

<img src="screenshots/page-language.png">

### theme color selection:

<img src="screenshots/page-theme.png">

### example page2:

<img src="screenshots/page-example.png">



## Customizing 'MyWebserver'

### autostarting 'MyWebserver' using systemctl
```
# commands to setup 'MyWebserver' in systemctl to be used as a daemon
> su
> cp /opt/node-www/MyWebserver/MyWebserver.service /etc/systemd/system/MyWebserver.service
> chmod 644 /etc/systemd/system/MyWebserver.service

# setup, enable and start the service 'MyWebserver':
> systemctl enable MyWebserver
> systemctl daemon-reload
> systemctl start MyWebserver
> systemctl list-unit-files | grep MyWebserver
...

# commands to stop, restart and check 'MyWebserver' with systemctl:
> su
> systemctl stop MyWebserver
> systemctl restart MyWebserver
> systemctl status MyWebserver
> systemctl | grep MyWebserver

###########################

# removing service 'MyWebserver' (fallback option)
> su
> systemctl stop MyWebserver
> systemctl disable MyWebserver
> rm /etc/systemd/system/MyWebserver
> systemctl list-unit-files | grep MyWebserver
...
```


### autostarting 'MyWebserver' using crontab
```
> su
> crontab -e
...
* * * * *      /opt/node-www/MyWebserver/Main.js &
...
```


### managing user accounts in 'MyWebserver'
to add, remove or change user accounts in 'MyWebserver', edit file "users.json"
```
> cd /opt/node-www/MyWebserver
> vi users.json
...
```


### changing the port number of 'MyWebserver'
to change the port number used by 'MyWebserver' edit file "MyGLobals.json"
```
> cd /opt/node-www/MyWebserver/js
> vi MyGlobals.json
...
G_PORT: 9090,
...
```


### generating your own private TLS certificate for 'MyWebserver'
if required, generate your own TLS certificate and replace the following certificate files within 'MyWebserver':
* '/opt/node-www/MyWebserver/tls/cert.pem' 
* '/opt/node-www/MyWebserver/tls/cert.pem'



### ensuring a secure login to 'MyWebserver'
to ensure a secure login procedure, deactivate 'auto-login' in the web-browser.
for example, to disable 'auto-login' in Firefox set 'signon.autofillForms==false' in 'about:config'.



## Trouble Shooting

if another version of 'socket.io' is used, the file 'socket.io.js' needs to be updated in 'MyWebserver':
```
# a new version of socket.io' has been installed within 'node_modules'...
> ssh linux-user@hostname
> cd /opt/node-www/MyWebserver
> cp ./node_modules/client-dist/socket.io.js ./js_client/
# restart 'MyWebserver'...
```



## Acknowledgments

https://w3schools.dev/w3css/6/w3.css

my inspirations:
* the features of NodeJS powerful webserver module "express".

