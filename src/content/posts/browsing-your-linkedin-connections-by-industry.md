---
title: "Browsing your LinkedIn Connections by Industry"
published: 2011-03-09
description: "I presented at the Semantic Web Meetup in San Francisco about this topic, slides for that talk can be found here. A friend of mine, who runs a rather cool…"
tags: []
category: ""
draft: false
---

I presented at the [Semantic Web Meetup](http://www.meetup.com/The-San-Francisco-Semantic-Web-Meetup/events/16940644/) in San Francisco about this topic, slides for that talk can be found [here](/assets/img/2011/06/semantic-Presentation.pdf).

A friend of mine, who runs a [rather cool website](http://www.dailyendeavor.com), asked me to help him understand how to create an industry-based query to see which of your connections are in a particular industry.  As this was a slightly trickier-than-usual problem, I put together an example for him to use, and I’ll go over how it works here.

But first, the obligatory working demo:

And the [code](http://www.princesspolymath.com/dailyendeav/industry.html). Note there are a couple of support files you’ll need to snag as well.

In order to keep this post manageable, I’ll mention that most of the pieces for this are included in my [StreamIn’](http://www.princesspolymath.com/princess_polymath/?p=347) tutorial. So if you’re interested in understanding how the basic framework works, take a look there. We’re basically going to break out on “Add Share Stream”.

### Industries

One of the reasons that this example is somewhat tricky is that the API doesn’t currently have a way to give you a list of industries, and how they’re related, but we do have a [web document](http://developer.linkedin.com/docs/DOC-1011) (which is fairly static) with that information. So I grabbed the HTML from that page, fiddled with it in my editor, and created a JSON document with a hash of industries (and the groups they map to) and groups (and the industries they contain). You can see that file [here](http://www.princesspolymath.com/dailyendeav/industries.js). Loading that file as a javascript script gives the page access to hashes of this information.

### Autocomplete

Hey, since we’ve made this handy hash, it’s a cinch to provide a jQuery autocomplete for the industries.

```
var data = Object.keys(industry_names);
	$("input#Industry").autocomplete({
	   source: data,
	   select: function() { getConnections() }
	});
```

Titles is not really a bounded set of this type, so I’ll just let the user input that freestyle.

### Getting the connections

The logic I wanted to use was… find all my 1st or 2nd degree connections in the industry who match the title. If there are fewer than 25 of those, do another search for all of the industries in the industry group. You can see how that stacks in the code, so I’ll just talk through the actual call for the first search.

```
$("#connections").html("");
	var industrynum = industry_names[$("#Industry").val()]["code"]
	var title = $("#Title").val();
	path = "/people-search:(people:(id,first-name,last-name,public-profile-url,
                  three-current-positions:(title,company:(name,industry)),distance,picture-url))?
                  sort=distance&facet=industry," + industrynum + "&title=" + title + "&current-
                  title=true&facet=network,F,S&count=25"
```

So, clear the div we’re gong to use. Grab the code from the industry hash based on what’s in the Industry user input field. Pull the title from the Title input field.

In this case we’re using the [People Search resource](http://developer.linkedin.com/docs/DOC-1191) with some [field selectors](http://developer.linkedin.com/docs/DOC-1014) to request specific [profile fields](http://developer.linkedin.com/docs/DOC-1061) for the users who are returned. That’s this part:

```
people-search:(people:(
                     id,first-name,last-name,public-profile-url,
                     three-current-positions:(title,company:(name,industry)),
                     distance,picture-url))
```

Why three-current-positions? Because I can’t just ask for one current position, and this list will be smaller and faster than all the positions.

We also need some very specific filters on our search, so we’re using facets (also covered on the [People Search](http://developer.linkedin.com/docs/DOC-1191) page) to get us only the members in our network who have the right title and industry. Let’s go over those things individually:

- sort=distance : distance from me, i.e. degree (first or second)
- facet=industry,xx : I want only users who are working in this industry (like Entertainment or Internet)
- title=yyy : This is a fuzzy string match. Doesn’t have to match exactly.
- current_title=true : Don’t tell me about their past positions. I want people doing this right now
- facet=network,F,S : First and Second degree connections only.
- count=25 : I don’t have all day and I’m only going to show 25 total results in any case.

All right, now that that’s settled, let’s make the call. The Raw API call we’re making reaches directly through to the back end REST API.

```
IN.API.Raw(path)
	  .result(function(result) {
	    var count = result.people.values.length;
	    var html = $("#connections").html();
	  	for (var index in result.people.values) {
	  		var person = result.people.values[index]
	  		html += "<div class=\"connectionitem\">";
	  		if (person["pictureUrl"]) {
		  		html += "<img src= \"" + person["pictureUrl"] +
                                              "\"  width=40 align=right/>";
			}
			var distance = (person["distance"] === 1 ? '1st' : '2nd')
	  		html += "<a href=\"" + person["publicProfileUrl"] + "\"><h3>" +
                                      person["firstName"] + " " + person["lastName"] +
                                      " (" + distance + ")</h3></a>";
	  		html += person["threeCurrentPositions"]["values"][0]["title"] +
                                    ", " + person["threeCurrentPositions"]["values"][0]["company"]["name"] +
                                   " (" + person["threeCurrentPositions"]["values"][0]["company"]["industry"] +
                                   ") </div>";
	  	}
	  	$("#connections").html(html)
	  });
```

Just as in the other tutorials, the JSAPI method (in this case IN.API.Raw()) is called with chained methods indicating how it should be executed. In this case, we just want to perform a GET on the resource, and process the results, so .results is the only thing we’re setting.

Just like in the StreamIn’ tutorial, the results are iterated over person by person and a collection of connectionitems is gathered together, made pretty, and plopped in the “connections” div.
