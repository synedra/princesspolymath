---
title: "Documenting your API with IODocs on Heroku"
published: 2011-10-17
description: "Neil Mansilla over at Mashery has created an awesome new system called IODocs, which can be used to create a system for browsing through OAuth secured APIs.…"
tags: []
category: ""
draft: false
---

Neil Mansilla over at [Mashery](http://www.mashery.com) has created an awesome new system called [IODocs](https://github.com/mashery/iodocs), which can be used to create a system for browsing through OAuth-secured APIs. Being a Developer Advocate at LinkedIn, I decided to try and get this up and running with LinkedIn’s API.  Since it was LinkedIn’s internal hackday on Friday, I decided to go the extra mile and try to build the configuration dynamically from our nascent discovery API system, and run it on one of Heroku’s node.js hosted systems.

Thanks in part to a heavy piece of furniture (which fell on me on Friday, relegating me to bed rest for the weekend) I got it working. You can visit the [LinkedIn API Documentation](http://electric-meadow-1119.herokuapp.com/linkedin) site and use your [LinkedIn API key and secret](https://www.linkedin.com/secure/developer) to browse through the many API resources LinkedIn has to offer.

[![This is a picture](/assets/img/2011/10/companies-300x176.png "companies")](/assets/img/2011/10/companies.png)

Getting the IODocs system running on Heroku required several steps, but once you have them it’s pretty straightforward. So I share them with you here so you can get IODocs running on your own Heroku instance, in the hopes that all of the OAuth APIs out there can leverage this functionality and improve developers’ lives.

Consider this an inclusive set of instructions to the ones they have on the site.

1. Get “Local Workstation Setup” done from <http://devcenter.heroku.com/articles/node-js>
2. Do the initial IODocs setup n <pre>% git clone http://github.com/mashery/iodocs.gitn% cd iodocs/n% npm install
   % echo “web: node app.js” > Procfilen% cp config.json.sample config.jsonn% vi config.json (remove address line)</pre>
3. Add the following block under “var db;” to app.js:
   <pre>if (process.env.REDISTOGO_URL) {n var rtg   = require(“url”).parse(process.env.REDISTOGO_URL);
   db = require(“redis”).createClient(rtg.port, rtg.hostname);
   db.auth(rtg.auth.split(“:”)[1]);n} else {n db = redis.createClient(config.redis.port, config.redis.host);
   db.auth(config.redis.password);n}

And then this in the Load API Configs section, after reading the config file:

var app = module.exports = express.createServer();

var hostname, port, password

if (process.env.REDISTOGO_URL) {n var rtg = require(“url”).parse(process.env.REDISTOGO_URL);
hostname = rtg.hostname;
port = rtg.port;
password = rtg.auth.split(“:”)[1];n} else {n hostname = config.redis.host;
port = config.redis.port;
password = config.redis.password;n}

</pre>

1. Add a LinkedIn block to public/data/apiconfig.json:
   <pre>“linkedin”: {n “name”: “LinkedIn”,
   “protocol”: “http”,
   “baseURL”: “api.linkedin.com”,
   “publicPath”: “”,
   “privatePath”: “/v1”,
   “auth”: “oauth”,
   “oauth”: {n “type”: “three-legged”,
   “requestURL”: “https://api.linkedin.com/uas/oauth/requestToken”,n “signinURL”: “https://api.linkedin.com/uas/oauth/authorize?oauth_token=”,n “accessURL”: “https://api.linkedin.com/uas/oauth/accessToken”,n “version”: “1.0”,
   “crypt”: “HMAC-SHA1”
   },
   “keyParam”:””
   },</pre>
2. Copy [linkedin.json](http://www.princesspolymath.com/linkedin.json) into your public/data folder
3. Set up your git repository for heroku n <pre>% git initn% git add .n% git add -f config.json Procfile public/data/*n% git commit -m “init”</pre>
4. Set up heroku n <pre>% heroku create –stack cedar;n% heroku addons:add redistogo [note: this may require that you add a credit card to your heroku account.  there is no charge, though]n% heroku addons:add logging n% git push heroku master
   % heroku ps:scale web=1</pre>

```
<pre></pre>
```

Once you’ve gotten all this set up, you’re ready to rock.  Heroku will give you the right system name and port, and you can use ‘heroku logs’ to check the logs for the node.js server.

You can set up your own APIs using the config file – the IODocs documentation is fantastic, with OCD-level detail on how to set up configurations for new APIs, and I’m certain you can make it work with whatever you’re trying to use.
