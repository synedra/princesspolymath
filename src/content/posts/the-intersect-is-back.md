---
title: "The Intersect Is Back"
published: 2026-12-10
description: "Sixteen years ago I made an iPad app for finding movies by stacking filters on top of each other. I've built it again, and this time it has vector search, a chatbot, board games and books."
image: "../../assets/images/the-intersect-hero.png"
tags: []
category: "Blog"
draft: false
---

Way back in 2010 I [wrote a post](/posts/the-intersect-has-launched/) about an iPad app I'd made called The Intersect for Netflix. Here's what 2010 me had to say about it:

> Being a Netflix subscriber, one of the things I find frustrating is that I cannot make intersecting queries to find movies I want to see, or to help me remember a movie I vaguely recall a few data points about.

That app was built with the Freebase and Netflix APIs, and neither one of those is around anymore (a moment of silence for Freebase, please). I still want the same experience though, so this year I sat down and built the whole thing again.

It's called [The Intersect](https://theintersect.netlify.app), it runs in your browser, and these days it knows about movies, TV shows, board games and books. 

There are three different ways to find things in there, and they work in three pretty different ways under the covers. Let's check them out.

## Stack up the filters

This is the original idea from the iPad app, and it's still the heart of the whole thing. Start typing in the search box and pick something from the suggestions – an actor, a genre, a keyword – and it turns into a chip. Then add another one. Every chip you add is an AND, so your list gets shorter and more specific each time.

Tom Hanks plus Science Fiction? When I ran it today I got four movies: *Finch*, *Cloud Atlas*, *The Circle* and *Electric City*. Tom Hanks plus Meg Ryan plus Comedy gets you *You've Got Mail*, *Sleepless in Seattle* and *Joe Versus the Volcano*.

You can also tell it which streaming services you have and which languages you want, so "sci-fi with Tom Hanks" turns into "sci-fi with Tom Hanks that I can actually watch tonight," which is really the question I was asking in the first place. Over on the Board Games tab the chips are categories and mechanics instead of genres and actors, but it's the same idea.

The actor and genre chips are plain old database filters, and that's exactly what you want there – if I ask for movies with both Tom Hanks and Meg Ryan in them, I want all of them, and I don't want anything else.

The search box itself is smarter than that, though. Type a phrase into it instead of picking a chip and it runs a vector search, the same as the Vibe button does, with your chips still applied.

## Describe the vibe

Filters are great when you know your data points, but sometimes all I've got is a vague idea of what I'm in the mood for.

Like, say, scary clowns!

Type that into the search box and you get *It*, *Creepy Clowns*, *Fear of Clowns*, *Fear of Clowns 2* (of course there's a sequel) and something called *Clowntergeist*, which I promise I did not make up.

This is vector search (yes, the thing I made a [LinkedIn Learning course](https://www.linkedin.com/learning/hands-on-generative-ai-getting-started-with-vector-search/what-is-vector-search) about). When a movie goes into the database, I take its title, tagline, overview, genres, keywords, director and top cast and turn all of that into an embedding, which is a list of numbers – 1,536 of them in this case – that represents what the thing is *about*. Things that mean similar things end up with similar numbers.  Like addresses for places on a map.

When you search, your words get turned into numbers the same way, and the database hands back whatever is closest. Nobody had to tag those movies with "scary clowns" for this to work. The query itself is pretty short:

```js
const queryEmbedding = await generateEmbedding(query);

const results = await collection.find(filter, {
  sort: { $vector: queryEmbedding },
  limit: 100,
  includeSimilarity: true
}).toArray();
```

See that `filter` in there? Those are your chips from the last section. So you can stack up filters *and* describe a vibe in the same search, which is what you get for keeping the data and the vectors in the same database.

If you can't think of anything to type, hit the ✨ Vibe button. It gives you some moods to pick from (Cozy, Mind-bending, Edge-of-your-seat) and a few examples to get you started. I tried "slow-burn thriller set in winter" and *The Shining* showed up, which seems about right. On the TV tab, "epic fantasy with political intrigue" got me *The Dragon Prince*, *Arcane*, *The Wheel of Time* and *Dune: Prophecy*.

The embeddings lean pretty heavily on the title, so when I typed in a whole sentence like "movies that will make me cry" I got a pile of obscure movies that just happened to have those words in their names. Not super helpful. So now when your search reads like a sentence, The Intersect looks through the reasonably well-known titles first, and only goes digging in the whole catalog if it comes up short.

Oh, and one more thing I really like. Open up any movie and you'll see a list of similar titles – for *Sleepless in Seattle* it suggests *When Harry Met Sally...* and *While You Were Sleeping*. I don't even have to call OpenAI for that one. The movie already has an embedding, so I just use that as the search:

```js
const similar = await collection.find({}, {
  sort: { $vector: sourceVector },
  limit: 6,
  includeSimilarity: true
}).toArray();
```

How cool is that?

## Or just ask it

There's a little chat bubble down in the corner of the page, and you can ask it questions.

**Who played the Scarecrow in The Dark Knight?**

> Cillian Murphy played Scarecrow in The Dark Knight.

It also pointed me at *Batman Begins*, and at a book called *Batman: Scarecrow Tales*, because the chat looks through all four collections at once. You can ask it "What movies star Tom Hanks and Meg Ryan?" or "What board games are like Pandemic?" and it'll give it a shot.

Ok, so how does it know? This is the generative AI part, and the pattern it uses is called retrieval-augmented generation, or RAG, which is a fancy way of saying "go look it up before you answer." Here's what happens when you ask a question:

1. Your question gets turned into an embedding, just like a vibe search.
2. That gets run against the movies, the TV shows, the board games and the books, and the closest matches come back.
3. Meanwhile, the model takes a quick first look at your question to pick out any titles and people you mentioned, and those get looked up directly.
4. Everything that got found is handed to the model along with your question.

And the model has some pretty strict instructions about what it's allowed to do with all of that. This is straight out of the code:

> Use only the provided context from the app datasets: movies, TV shows, books, and board games. If the answer is not in the context, say you don't know based on current data.

That last sentence is the one I care about the most. I don't want the model telling you whatever it vaguely remembers about movies from the internet – I want it to read what came out of my database and explain it to you nicely. If the answer isn't in The Intersect, it'll tell you it doesn't know.

## My Intersect

If you log in with your TMDB account, you get your own little corner of the app. You can keep a watchlist for movies and shows, a wishlist for board games and a want-to-read list for books, and you can rate things. If you already have ratings and a watchlist over on TMDB you can import those, so you don't have to start from scratch.

Once you've rated or saved a few things you get a "Recommended for you" list, and guess what? It's vectors again. Everything you rated highly pulls your taste in one direction, and everything you didn't like pushes it away (about half as hard). What comes out is one embedding that represents *you*, and I search with that. It even tells you why it picked each thing, like "Because you liked Sleepless in Seattle."

## How it got built

Ok, I've been holding out on you. I didn't type any of this in by hand – The Intersect was written entirely with [Claude Code](https://claude.com/product/claude-code). I showed Claude a quick movie of how the app should work, and I had a working version in an hour.

An hour!

It's grown a lot since then, but it all started with that one hour.

## What's in the box

For those of you who want to know how it's put together:

- The front end is plain old JavaScript with Vite. No framework.
- The back end is a handful of Netlify Functions.
- The database is [DataStax Astra DB](https://astra.datastax.com/), which keeps the data and the vectors in the same place.
- OpenAI does the embeddings and the chat.
- The data comes from [TMDB](https://www.themoviedb.org/) for movies and TV, [BoardGameGeek](https://boardgamegeek.com/) for board games and [Hardcover](https://hardcover.app/) for books. A GitHub Action wakes up every day and pulls in the new movies, shows and books.

## What's next

Right now the recommendations only know about you. The next thing I want to do is use the social and ratings graph – all those people, all those ratings, and how they connect to each other – to generate customized suggestions for everybody. I'll write that up when it's real.

## So, in summary

Filters for when you know exactly what you want, vectors for when you only sort of know, and a chatbot for when you'd rather just ask. Those are three different kinds of questions, and no one kind of search is good at all of them, so The Intersect has all three.

And it only took me sixteen years to get my intersecting queries back.

So go play with it! Stack up some chips, describe a vibe, ask it something weird, and let me know what you find. Especially if it's *Clowntergeist*.
