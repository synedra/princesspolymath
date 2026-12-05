---
title: "Watching Craigslist Feeds using Safari or Mac Mail"
published: 2011-01-11
description: "Around June 28 of last year, Craigslist made a change to their feed structure which caused applications using Apple’s WebKit to be unable to load them.…"
tags: []
category: ""
draft: false
---

Around June 28 of last year, Craigslist made a change to their feed structure which caused applications using Apple’s WebKit to be unable to load them. Safari doesn’t work (neither version 4 or 5), Mac Mail doesn’t work… This problem has been discussed on the Apple Support Forms [here](http://discussions.apple.com/thread.jspa?threadID=2492529&start=0&tstart=0) and [here](http://discussions.apple.com/thread.jspa?threadID=2491900&start=15&tstart=0). While this problem is specific to Apple applications, it seems to only be occurring with a few different feed sources, one of them Craigslist.

There are a couple of ways to get around this problem, each of which uses the same general theory. If the structure of the RSS feed is not possible to read in your RSS reader, then use a different structure. What you need to do is pipe the feed through another feed aggregator, such as Yahoo! Pipes or Google Reader – and then add this feed to your reader.

**Google Reader (requires a Google Reader Account)**

- Go to http://reader.google.com
- Add the Craigslist feed to your Google Reader list
- Select “Browse for stuff” in the navigation bar
- Click “Create a bundle”
- Drag the feed from your list into the bundle, and add it to your shared items
- Save the bundle and then copy the link from the “Add a Link” link to use in your RSS reader

**Yahoo! Pipes (requires a Yahoo! Account)**

- Go to http://pipes.yahoo.com
- Click “Create a Pipe”
- Choose “Fetch Feed”
- Type the Craigslist feed URL in the Fetch Feed box
- Connect the boxes by dragging from the “dot” at the bottom of the Fetch Feed box to the Pipe Output
- Click “Save”
- Add the “Pipe Web Address” for your pipe in your RSS reader (or in Safari)

I’m sure there are countless other ways to achieve the same goal, but these are relatively simple and use tools available to all of us for free. Someday perhaps Apple will fix the issue in WebKit, or the feeds at Craigslist will be adjusted so that they work, but in the meantime you can stay on top of the listings you want to see without having to constantly visit the site.
