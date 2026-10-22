---
title: What I've Learned So Far as a New Developer
date: 2026-10-22
description: Recently graduated developer in Auckland sharing what I've learnt from a real client project, picking up .NET, and getting better at reading code before writing it.
cover: /blog/what-ive-learned-so-far/cover.png
---

Last month I finished my Bachelor of Applied IT (Software Development) at Whitecliffe here in Auckland, and I've now got my 3-year post-study work visa sorted too. It feels like a good time to start writing things down. Partly so I remember what I've learnt, and partly because I wish I'd read more posts like this when I was starting out.

## The salon project

For my industry placement I've been building a booking and business management system for XS Hair & Beauty, a salon in Auckland. I'm still working on it, and I'm also looking after their website, which is already fully built and live.

When I started, I thought I'd be coding from day one. That didn't happen. The first few weeks were all planning. Requirements, diagrams, database design, wireframes. To be honest I found it a bit boring at the time and just wanted to get into the code.

But it helped a lot. I had to actually understand how the salon works, how bookings and services and customers all link together, before building anything. If I'd skipped that, I would've ended up rewriting half of it later.

## Picking up C# and .NET

Most of what I've built uses React, Node, Express and MongoDB. This year I also did a C# and ASP.NET Core course and built a task management API with it. EF Core, JWT login, user roles and unit tests with xUnit.

The testing part changed how I write code more than I expected. When you know you have to write tests for something, you naturally start making your functions smaller and simpler.

Also a small one that cost me more time than I'd like to admit. Don't name a class `Task` in C#. It clashes with the built-in `Task` type and the errors are not very helpful.

## Reading before writing

I've also been working on a bigger project with a Next.js and TypeScript frontend and a .NET backend. The best tip I got there was to follow how the data already moves through the app before adding anything new. It sounds obvious, but I used to just jump in and start changing things.

The other one was keeping all the database code in one place, behind simple functions. That way you can use fake data while you build and switch to the real database later without touching the rest of the app.

## What I'm working on now

Right now I'm getting better at TypeScript, testing, CI/CD and the basics of cloud. I'm also trying to get out and meet more people in the tech industry here, which is a lot harder for me than writing code, but I'm getting there.

I'll keep posting about the salon project and whatever else I pick up along the way. If you're a new developer in NZ too, feel free to reach out. Always happy to chat.

Dhruv
