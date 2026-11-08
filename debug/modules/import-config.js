// import-config.js
//
// The testing utility programs in the /debug/ folder will
// extract test values directly from the irc-hybrid-client server configuration.
//
// The local servers.json will be parsed to obtain values for comparisons during testing.
//
'use strict';

const fs = require('fs');

// Note: loading config will import the .env file into
// the process.env object for use in configuration
const config = require('../../../irc-hybrid-client/server/config/index.mjs');
// console.log('config', JSON.stringify(config, null, 2));

let servers = [];
try {
  servers = JSON.parse(fs.readFileSync('./servers.json', 'utf8'));
} catch (e) {
  console.log(e.message);
  process.exit(1);
}
// console.log('servers', JSON.stringify(servers, null, 2));


if (servers.length < 1) {
  console.log('Error, no servers defined in servers.json');
  process.exit(1);
}

// The following environment variables may be used to
// override the configuration settings for the purpose
// of performing ad-hoc testing without having to
// modify config files for each iteration
//
const testEnv = {};

testEnv.ircWebURL = '';
if (process.env.TESTENV_WEB_URL) {
  testEnv.ircWebURL = process.env.TESTENV_WEB_URL;
}
testEnv.localUsername = '';
if (process.env.TESTENV_WEB_USERNAME) {
  testEnv.localUsername = process.env.TESTENV_WEB_USERNAME;
}
testEnv.localPassword = '';
if (process.env.TESTENV_WEB_PASSWORD) {
  testEnv.localPassword = process.env.TESTENV_WEB_PASSWORD;
}
testEnv.ircServerIndex = 0;
if (process.env.TESTENV_IRC_SERVERINDEX) {
  testEnv.ircServerIndex = parseInt(process.env.TESTENV_IRC_SERVERINDEX);
}
testEnv.ircRegisterDelay = 5;
if (process.env.TESTENV_IRC_REGISTERDELAY) {
  testEnv.ircRegisterDelay = parseInt(process.env.TESTENV_IRC_REGISTERDELAY);
}
testEnv.ircNickname = 'debug-nick';
if (process.env.TESTENV_IRC_NICKNAME) {
  testEnv.ircNickname = process.env.TESTENV_IRC_NICKNAME;
}
testEnv.ircRealname = 'test';
if (process.env.TESTENV_IRC_REALNAME) {
  testEnv.ircRealname = process.env.TESTENV_IRC_REALNAME;
}
testEnv.ircConnectMode = '+i';
if (process.env.TESTENV_IRC_CONNECTMODE) {
  testEnv.ircConnectMode = process.env.TESTENV_IRC_CONNECTMODE;
}
testEnv.ircChannel = '#test';
if (process.env.TESTENV_IRC_CHANNEL) {
  testEnv.ircChannel = process.env.TESTENV_IRC_CHANNEL;
}
testEnv.cookieRequireExpireTest = false;
if (process.env.TESTENV_COOKIE_REQ_EXP_TEST && process.env.TESTENV_COOKIE_REQ_EXP_TEST.toLowerCase() === 'yes') {
  testEnv.cookieRequireExpireTest = true;
}
testEnv.socks5RequireTest = false;
if (process.env.TESTENV_SOCKS5_REQUIRE_TEST && process.env.TESTENV_SOCKS5_REQUIRE_TEST.toLowerCase() === 'yes') {
  testEnv.socks5RequireTest = true;
}
// IRC server index of server that contains socks5 proxy
testEnv.socks5ServerIndex = 1;
if (process.env.TESTENV_SOCKS5_SERVERINDEX) {
  testEnv.socks5ServerIndex = parseInt(process.env.TESTENV_SOCKS5_SERVERINDEX);
}
// Expected IRC client host/address when connecting direct without proxy 
testEnv.socks5DirectHost = '';
if (process.env.TESTENV_SOCKS5_DIRECT_HOST) {
  testEnv.socks5DirectHost = process.env.TESTENV_SOCKS5_DIRECT_HOST;
}
// Expected Socks5 Proxy host/address when connecting via Socks5 Proxy
testEnv.socks5ProxyHost = '';
if (process.env.TESTENV_SOCKS5_PROXY_HOST) {
  testEnv.socks5ProxyHost = process.env.TESTENV_SOCKS5_PROXY_HOST;
}

// console.log('testEnv', JSON.stringify(testEnv, null, 2));

if ((testEnv.ircWebURL.length === 0) ||
  (testEnv.localUsername.length === 0) ||
  (testEnv.localPassword.length === 0)) {
  console.log(`
---------------------------------------
Testing Configuration Error

The irc-hybrid-client .env file must include credentials
for the testing instance of the irc-hybrid-client web server
including the web server URL, web login username and web login password.

Example .env file:

TESTENV_WEB_URL=http://localhost:3003
TESTENV_WEB_USERNAME=user1
TESTENV_WEB_PASSWORD=mysecret

---------------------------------------
`); // close console.log

  process.exit(1);
}

//
// (OPTIONAL) Remote authentication using collab-auth
//
testEnv.remoteAuthUsername = '';
if (process.env.TESTENV_REMOTE_AUTH_USERNAME) {
  testEnv.remoteAuthUsername = process.env.TESTENV_REMOTE_AUTH_USERNAME;
}

testEnv.remoteAuthPassword = '';
if (process.env.TESTENV_REMOTE_AUTH_PASSWORD) {
  testEnv.remoteAuthPassword = process.env.TESTENV_REMOTE_AUTH_PASSWORD;
}

testEnv.remoteAuthTrustedClient = null;
if (process.env.TESTENV_REMOTE_TRUSTED_CLIENT) {
  testEnv.remoteAuthTrustedClient = (process.env.TESTENV_REMOTE_TRUSTED_CLIENT === 'true') || false;
}

module.exports = { config, servers, testEnv };
