---
status: draft
date: 2026-12-26
author: Kevin Roose
cover: agi-chronicles-62e5255f2686.png
title: The AGI Chronicles
---

Blazed through this book in a few days ([Readwise Reader](<https://readwise.io/read>) TTS is great). It's the story of how OpenAI, Google and Anthropic got into a race to build AGI, from the [Transformer paper](<https://arxiv.org/abs/1706.03762>) in 2017 up until pretty much now. I knew the vague pieces of how we ended up here, and it was good to finally get a clear picture, and know who the names are you always hear.

The book is split into three parts. The first covers the early days at OpenAI and Google, up until the Anthropic founders leave OpenAI. The second is the ChatGPT era, which ends with Sam Altman getting fired and coming back. The last part, which I found the least interesting, is about all the money and politics that came after, with giant data centres, DeepSeek, Trump, and Anthropic's fight with the Pentagon.

I really enjoyed the first few chapters about GPT-1, how Google underrated Transformers, Ilya Sutskever taking the paper to Alec Radford, him building GPT-1, and Bill Gates thinking it was a toy. I found Alec to be an interesting guy to follow. He was 23 with no degree, a proper builder, and I found this resonating and pretty inspiring (I didn't go to university either).

I also liked hearing about the rivalry between OpenAI and Anthropic, and how it emerged. Dario Amodei started trusting Sam Altman less and less, so he left and formed Anthropic with his sister Daniela, Jack Clark, Chris Olah, Jared Kaplan and three others.

People in the SF bubble really underestimated the response their technology would get outside of their circles. The day before ChatGPT came out, people at OpenAI were betting on how many users it would get, and most of them said between ten and fifty thousand (Sama had the highest guess at a million). Hackers had already been playing around with GPT-3 since 2020, but [to everyone else it seemed like a toy](<https://x.com/paulg/status/1284733103391612928>), so I kinda get why they guessed so low. But suddenly it got huge buzz from Japan, then Europe, and then it blew up into what we know today, making it synonymous with LLMs.

What's interesting is how much overlap this story has with [my time at Google](<https://parsamesg.com/journey#the-google-years>), and how it was all happening underneath my feet. There's a whole chapter on how Google panicked after ChatGPT came out, but on the Chrome side it was generally just another day, so I can only imagine how hectic it was for the people working on it.

Even Sergey Brin came out of retirement to go full founder mode.

![](/blog/unc-still-got-it.webp)

I remember the day we got access to Bard internally. It was cool, but people were [bashing how rushed the launch was](<https://www.cnbc.com/2023/02/10/google-employees-slam-ceo-sundar-pichai-for-rushed-bard-announcement.html>) on Memegen (Google's internal social platform).

![Sundar Pichai](../../assets/blog/sundar.jpg)

*randomly bumped into Sundar in the lift*

![Demis Hassabis](../../assets/blog/demis.jpg)

*Demis at TGIF*

Then there's the part where Sam Altman gets fired, which was even messier internally. Ilya was the one who told him over a video call, then most of the company threatened to leave for Microsoft, and even Ilya signed the same letter as them. The board had already brought in Emmett Shear as interim CEO, but he only lasted about three days and never got his laptop.

![Who invited my man, bro thinks he's on the team](../../assets/blog/bro-thinks-hes-on-the-team.jpg)

*Emmett Shear*

A few days later Sam was back (reminds me of [a certain leather jacket enthusiast](<https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director>)). I remember the Eight Sleep CEO tweeting about how badly SF was sleeping because of it, and then [getting backlash](<https://404media.co/ceo-reminds-everyone-eightsleep-pod-collects-sleep-data-to-make-zeitgeisty-point-about-openai-drama>) for collecting the data.

For a book that's written for everyone, it explains the technical side pretty well, and the part about reasoning models is a good example. A normal LLM writes one token at a time and can't go back to fix what it's already said, so OpenAI gave the model a hidden scratchpad to think on before it answers, then used reinforcement learning to reward the steps that led to the right answer. It was so simple that other researchers had missed it. The book also covers scaling laws, and how the labs realised they'd been training their models on way too little data, and distillation, which is squeezing a big model into a smaller one that's cheaper to run.

I would say one criticism is that it ended up being a bit dramatised. The book puts the researchers on such a pedestal, like they're Gods or something, and makes it seem like they'd release a model tomorrow and the whole world was gonna change overnight. Like sure, but I don't think nonna in Naples is gonna feel the AGI for a long time. It's easy to forget that when everyone around you is talking about the same thing.

I also found the chapter about consciousness quite boring, and Kevin himself says that he'd always avoided the topic for being too vague and theoretical. But I guess the way Anthropic approached fine-tuning Claude was interesting, having Amanda Askell, the philosopher, approach it as a philosophy problem instead of a technical one. That pattern of seeing things in a different lens comes up throughout the book, like with the reasoning models, and there's lots to learn from it.

If you know the vague pieces like I did, or you keep hearing these names and don't really know who they are, I think you'd get a lot out of it. In general it was an interesting book.

Two books that came up a lot were [*Superintelligence*](<https://en.wikipedia.org/wiki/Superintelligence:_Paths,_Dangers,_Strategies>) and [*The Singularity Is Near*](<https://en.wikipedia.org/wiki/The_Singularity_Is_Near>), since they seemed relevant to building AGI. [*The Making of the Atomic Bomb*](<https://en.wikipedia.org/wiki/The_Making_of_the_Atomic_Bomb>) came up too, which interests me a lot, so I think I'll read that next year.
