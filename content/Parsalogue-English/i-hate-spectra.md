---
title: I hate spectra – at least the common interpretation
description: Linear algebraic interpretation of spectra in day to day speech. Presents spectra as lower dimensional representation of a high-dimensional space. Presents left-wing vs right-wing as a orthogonal projection onto a difference vector
date: 2026-12-01
rss: true
lang: en
---

# Introduction

It's 10 pm. You want to buy a new laptop. The obvious thing to do is to reach out to your geek friend for help. You'll see him tomorrow morning.

It's morning now. You see your friend and ask for their advice. Their eyes glare with joy(you're already regretting your decision). Your friend talks you through graphical cards, gaming laptops, monitor resolution, RAM then he reaches the matter of what operating system(OS) to choose.

> "If MacOS is on one end of OS spectrum, and Linux is on the other end, then windows would be in the middle" says your friend to compare MacOS, Windows and Linux[^axler]."

![[edited Apple_Windows Linux.png|Apple, Windows and Linux logos]]

Figure 1: Apple, Windows and Linux logos. Image source([+](https://devologyx.io/macos-vs-windows-vs-linux/))

[^axler]: The author acknowledges the different Linux distros out there. If someone tells you "I use Linux by the way", they're either patronising you or don't know what they're talking about(The author acknowledges a third hypothetical scenario. The someone in question is trying to avoid pedantry and are actually considerate about you. The author has yet to observe any empirical evidence to consider this hypothetical scenario). The author wrote this footnote in third person as  he was under heavy influence of Linear Algebra Done Right by Sheldon Axler([+](https://linear.axler.net/)) at time of writing it.

Humans adore collapsing everything onto a single line. Onto a spectrum. It suits our lazy minds and made our lives as cavemen easier. If humankind has been forcefully linearising everything since its genesis, there shouldn't be a problem with it. Right? Well, there are a few things that can go wrong(and usually will go wrong), if we ignore certain nuances.

# You don't talk a lot. You're ~~shy~~ introverted. 

First of all, forcing everything onto a line can bias our minds. Many consider shyness to be the same as introversion, opposite to extraversion. Is that true though? He who is introverted is also shy, and vice versa? Collapsing things onto a single spectrum robs us from nuances and fine distinctions. Introversion entails one's preference of solitude over being in a crowd. An introverted person doesn't necessarily hate when they are in a party. But if they could choose, they'd rather be solitary. If you hate crowds, if you feel anxious while you're surrounded by people, then you're shy. Therefore, one can be introverted but not shy. What's opposite to shyness then? What shall we put on the other side of this spectrum? Raymond Cattell presents social boldness as a candidate in his 16 personality factor model[^motamem_catell].

[^motamem_catell]: I got the idea of this example from motamem.org([+](https://motamem.org/%d8%aa%d9%81%d8%a7%d9%88%d8%aa-%d8%ae%d8%ac%d8%a7%d9%84%d8%aa%db%8c-%d8%a8%d9%88%d8%af%d9%86-%d9%88-%d8%af%d8%b1%d9%88%d9%86%da%af%d8%b1%d8%a7%db%8c%db%8c-%da%86%db%8c%d8%b3%d8%aa/)).


<video controls playsinline preload="none" poster="../parsalogue-english/media/i-hate-spectra/social-boldness.png" src="../parsalogue-english/media/i-hate-spectra/social-boldness.mp4" aria-label="A two-dimensional plot of extraversion and social boldness"></video>

# MacOSness
What about the MacOS vs Linux vs Windows example? I wouldn't say our friend necessarily triggered an apocalypse, or that he bamboozled us into buying NFTs when he made that comparison. But things would immediately go sideways if our conversation had a more delicate nature. Introversion/extraversion, and shyness/social boldness are atomised characteristics. You don't need to reduce them to finer entities to study them. You can easily compare a person's social boldness to another. If you make a video game with an attribute screen for its characters, you can easily change a character's warmth(i.e. quality of being introverted or extraverted) independent of their social boldness. But can you modify an operating system's Linuxness? What about MacOSness? This hypothetical spectrum that we made, on one end MacOS on the other Linux and in the middle windows, doesn't seem like an atomised characteristic. MacOS is a collection of various characteristics. So are Linux and Windows. Many characteristics change simultaneously along MacOS/Linux dimension. Therefore, the way we're model the world around us may not be able to represent certain things. 

MacOS is a restrictive OS, Windows is a bit more open, and Linux is your blind servant who will pierce their own heart if you command them to do so. MacOS looks aesthetically pleasing, windows is meh, and the average person thinks Linux is a scary black terminal(the average person is digitally illusional). Let's have a look at a famous Linux distro, Linux Mint[^linux_distros]:

[^linux_distros]: There is not such thing as the Linux operating system. There are different Linux distributions. Distro is shorthand for distribution. An OS is like a car. Windows and MacOS are different cars. Different Linux distros are also different cars. But all linux cars use the same engine, linux kernel. Porsche Cayenne and Lamborghini Urus use the same engine yet are totally different cars. Same goes for linux distros.

![[cinnamon.png|Linux Mint Cinnamon desktop]]

Figure 2: Linux Mint Cinnamon desktop environment. Image Source([+](https://devologyx.io/macos-vs-windows-vs-linux/))

Linux Mint's default desktop environment is nice looking. It looks a lot like Windows(I installed Linux Mint on my laptop. Forgot to tell my father. He used it for a while before noticing something is different). Now where you put Linux Mint on our spectrum? Near restrictive nice-looking MacOS, in the middle with windows Jack of all trades, master of none or you'd put it next to the non-restrictive yet ugly Linux which only exists in the mind of the average person? Aesthetics and restrictiveness are independent characteristics. Yet in the MacOSness/Linux-ness spectrum we made, they are correlated. You can't move along MacOSness/Linux-ness dimension without changing characteristics. Political Left-wing & Right-wing terminology suffers from the same problem. Everybody knows about the imaginary left-wing politician and the imaginary right-wing politician. Yet almost nobody is purely left-winged or right-winged in every aspect. It's an spectrum we use, to simplify daily conversations. However the non-existent pure left-winged and right-winged politicians begin to deviate from reality quite fast as left-wingedness and right-wingedness are collections of thousands of characteristics and opinions on various subjects. 



![[Ubuntu Server.png|Ubuntu Server terminal]]

Figure 3: What the average person thinks of when they hear Linux. Image Source([+](https://ubuntu.com/tutorials/install-ubuntu-server-1604#1-overview))
# Are we doomed?

Spectra are useful. Exorbitantly useful that is. Our linearphilic can't simply abandon it. It's as if one removes their eyeball because it has a blindspot. How can we compensate? Is there a different interpretation of the notion of spectrum and dimensions which warns us about such biases? An interpretation which gives us words to discuss nuances of spectra and dimensions. You're welcomed to ponder this question yourself. You may come up with an interpretation of yours which illuminates all subtleties and fine hidden details. I've done so myself. Thus I believe the answer is "No, we're not doomed".

# What's a Vector?

"What's a vector?" asked a poor soul. "A vector is an element of a vector space" replied the wise yet sadistic mathematician who has conjured depression onto many other souls(mainly of undergrad math students).

![[original Windows_Apple_Linux.png|Meme about the definition of a vector space]]

Figure 4: a vector is an element of a vector space. From r/mathmemes ([+](https://www.reddit.com/r/mathmemes/comments/1kotjak/a_vector_space_is_a_set_whose_elements_are_vectors/))

Don't care about this bizarre voodoo mumbo jumbo definition of vectors for now. The naïve definition will suffice for now(but if you want to ever do something serious, you'll have to get your hands dirty with mathematicians voodoo). 


<img src="../parsalogue-english/media/i-hate-spectra/darkness.png" alt="Darkness before the axes appear" loading="lazy">


You're soaked in complete darkness.

Let there be a line and call it x-axis

<video controls playsinline preload="none" poster="../parsalogue-english/media/i-hate-spectra/vectors-0001-x-axis.png" src="../parsalogue-english/media/i-hate-spectra/vectors-0001-x-axis.mp4" aria-label="The x-axis"></video>

Let there be another line and call it y-axis

<video controls playsinline preload="none" poster="../parsalogue-english/media/i-hate-spectra/vectors-0002-y-axis.png" src="../parsalogue-english/media/i-hate-spectra/vectors-0002-y-axis.mp4" aria-label="The y-axis"></video>


Familiar, isn't it? The point at which these two axes intersect is called the origin. They form a plane. You can draw arrows on that plane. These arrows have a certain direction and size. Physicists call these arrows with a certain direction and size vectors. In two dimensions vectors are represented with two numbers. One stating the distance the vector travel along x-axis, the other stating the distance the vectors travels along y-axis. The vectors can move around our plane but let's fix the tail of our vectors on the origin, for sake of explanations and making our lives easier. 


<video controls playsinline preload="none" poster="../parsalogue-english/media/i-hate-spectra/vectors-0003-rest.png" src="../parsalogue-english/media/i-hate-spectra/vectors-0003-rest.mp4" aria-label="Vectors on a plane"></video>


You can add vectors together. You can multiply a number by a vector to scale it up or down. 


<video controls playsinline preload="none" poster="../parsalogue-english/media/i-hate-spectra/vectoroperations.png" src="../parsalogue-english/media/i-hate-spectra/vectoroperations.mp4" aria-label="Vector addition and scaling"></video>


X-axis and y-axis can be anything we desire. For instance, x-axis may be how aesthetically pleasing an operating system is and y-axis can be how restrictive it is. Then we can represent our beloved operating systems by vectors on this plane. That seems useful. 


<video controls playsinline preload="none" poster="../parsalogue-english/media/i-hate-spectra/operatingsystems.png" src="../parsalogue-english/media/i-hate-spectra/operatingsystems.mp4" aria-label="Operating systems on an aesthetics and restrictiveness plane"></video>


Or maybe we are biologists investigating predator-prey relationships. Then x-axis can be the population of a prey species such as rabbits, and y-axis can be the population of their predator, foxes. Then we can represent each pair of (rabbit population, fox population) with a vector on our plane. That's also how a computer scientist would think of vectors. A fancy word for a list of numbers. List of populations of rabbits and foxes. List of characteristics of an operating system.

What's the point of representing population of rabbits and foxes in vector form? Well linear algebra(branch of mathematics concerning vectors) provides extremely useful tools to analyse vectors. When you interpret something as a vector, suddenly you have an armoury at hand. For example, we can model the predation of rabbits by foxes and the interactions of these two populations as a change in the population vector. If population of foxes is low, predation rate is low too, thus rabbit population thrives. If rabbit population thrives, foxes can hunt more rabbits thus fox population thrives. If fox population thrives, more rabbits will be predated so they will decrease in numbers. If there are less rabbits, foxes will die because they have no food anymore. Look at the plot below. 


<video controls playsinline preload="none" poster="../parsalogue-english/media/i-hate-spectra/predatorpreyvectors.png" src="../parsalogue-english/media/i-hate-spectra/predatorpreyvectors.mp4" aria-label="Rabbit and fox populations in a phase plot"></video>


fox attribution: <a href="https://www.flaticon.com/free-icons/red" title="red icons">Red icons created by Park Jisun - Flaticon</a>

rabbit attribution: <a href="https://www.flaticon.com/free-icons/rabbit" title="rabbit icons">Rabbit icons created by Mihimihi - Flaticon</a>

The periodic behaviour of our model is now much more apparent. I think you are now seeing how useful these vector thingies can be. 

# Dimensionality Reduction – Standard Basis
Let's get back to our MacOSness/Linux-ness example. There are 4 vectors on our 2-dimensional plane: 
1. MacOS - aesthetically pleasant yet restrictive
2. Windows - jack of all trades, master of none
3. The imaginary non-existent Linux - ugly yet non-restrictive
4. Linux Mint

Let's say you're talking to someone about aesthetics only. Collapse everything onto a single spectrum: ugly vs beautiful. Then you are basically getting rid of y-axis of our plane, you only care about the x values of our vectors. It's as if all our vectors collapsed onto the x-axis line.


<video controls playsinline preload="none" poster="../parsalogue-english/media/i-hate-spectra/aestheticsprojection.png" src="../parsalogue-english/media/i-hate-spectra/aestheticsprojection.mp4" aria-label="Projecting operating system vectors onto the aesthetics axis"></video>


I want you to think of the spectra we use in our everyday speech as such collapses. An operating system lives in a **multi**-dimensional **space**. Whenever we put everything onto a spectrum, we're examining an aspect of our vectors(i.e. operating systems). We're getting a partial view. Our vectors aren't limited to live in 2-dimensions. Let's add *dual boot compatibility* as a third dimension. Most game developers, make their games with only Windows in mind. Thus Linux & MacOS aren't compatible with most games(there are ways to bypass compatibility issue, but I ignore them for the sake of argument). The new diagram looks like this:


<video controls playsinline preload="none" poster="../parsalogue-english/media/i-hate-spectra/operatingsystems3d.png" src="../parsalogue-english/media/i-hate-spectra/operatingsystems3d.mp4" aria-label="Operating systems in three dimensions"></video>


If we forcefully collapse the new 3d world of our beloved operating system's onto a 2d plane, we'd reproduce the previous, narrower yet more simplified 2d perspective. We can reduce the dimensions of a representation to make it simpler at cost of sacrificing information. Shall we stop at 3d? No. We can travel to higher dimensions. It's just a little bit harder to represent a 4d space on a 2d screen. What shall we add as the fourth characteristic? *Dual boot compatibility* seems a nice choice. When you dual boot your device it means you've installed two different operating systems on it. For example, you can have Windows along side Linux Mint on the same device. I told you before, Linux is your blind servant who will pierce their own heart if you command them to do so. Obviously they don't have a problem with a companion. You can easily install multiple Linux distributions on the same device(There are hundreds of Linux distro out there. Linux Mint is a famous one. Arch, Fedora, SteamOS, Ubuntu, NixOS are other examples). Windows also responds well to dual booting as long as it's the first operating system you install. If you install it last, it'll just wipe out the settings set by other operating systems. MacOS tortures the user if they want to dual boot[^dual_restrictive]. How are we going to represent our new 4d space? We can use colour coding:

[^dual_restrictive]: MacOS is itself restrictive. However MacOS is generally installed on MacBooks. Thus not only the software, so is the hardware restrictive. You can't talk about MacOS independent of MacBooks.


<img src="../parsalogue-english/media/i-hate-spectra/operating-systems-fourth-dimension.png" alt="Operating system vectors with the fourth dimension represented by colour" loading="lazy">


You might have noticed already. Dual boot compatibility is correlated with restrictiveness. Look at the plot. As restrictiveness increases, dual boot compatibility decreases. We added a new dimension(dual boot compatibility) which is dependent on a dimension we already had(restrictiveness). It's better to measure our vectors using characteristics which are independent from each other. After all, every single additional dimension introduces new degrees of complexity. So let's save the complexity we can spare for more informative dimensions. 
# High-dimensional space

As I said, an operating system lives in a **multi**-dimensional **space**. A multi-dimensional space with many dimensions. If you use enough dimensions, you can represent the entirety of an object. For instance, a $10^{100}$ dimensional space might represent every single property of an operating system. But we can't analyse a $10^{100}$ dimensional space, that's more dimensions than atoms in observable universe. Therefore we make models, simplified representations of reality. We reduce the number of dimensions, sacrifice information to make our lives easier. That's how you should look at a spectrum. Everything lives in a high-dimensional space. Every time someone speaks of a spectrum they are presenting a reduced representation of it. 

# Left-wingedness/Right-wingedness & MacOSness: what are these spectra then?

Let's go back to our simple 2d restrictiveness/aesthetics plane. 


<img src="../parsalogue-english/media/i-hate-spectra/operating-systems-plane.png" alt="The two-dimensional restrictiveness and aesthetics plane" loading="lazy">


We now know what dimensionality reduction is and we can think of spectra as collapsing our high-dimensional space into lower dimensional ones. But where is MacOSness? Remember how we first defined MacOSness? 

> If MacOS is on one end of OS spectrum, and Linux is on the other end, then windows would be in the middle

Let's draw a vector from tip of Stereotypical Linux(I'll call it SL from now on) to tip of MacOS. Call it *Steve*. If you add Steve to SL vector, they'll sum to MacOS. Steve is the direction from SL to MacOS in our space. If a vector, for example Windows, is pointing to same direction as Steve, then they are more MacOS-ish than SL-ish. If a vector is pointing to the opposite direction to Steve, for example Linux Mint, then they are more SL-ish than MacOS-ish. Doesn't Steve sound similar to our x-axis and y-axis? Let's collapse everything onto Steve. 


<video controls playsinline preload="none" poster="../parsalogue-english/media/i-hate-spectra/operatingsystemsduality.png" src="../parsalogue-english/media/i-hate-spectra/operatingsystemsduality.mp4" aria-label="Projecting operating system vectors onto Steve"></video>


The length of collapsed vectors show the degree to which the original vectors aligned with Steve. Remember when we reduced restrictiveness/aesthetics plane to aesthetics only? It was the same thing. We only used a vector pointing towards positive aesthetics instead of Steve. 

The same goes for right-wingedness/left-wingedness. Politicians live on a high-dimensional space preferably composed of atomised independent dimensions. A group of politicians are referred to as right and another group as left cuz french revolted blah blah royalties, anti royalties blah blah blah. Nowadays *the left politician* and *the right politician* are archetypes. The right-left spectrum is a simplified representation of the high-dimensional space of politicians. It's like peeking through a keyhole inside a room trying to find out what's inside. When you use right-left to describe a politician you are measuring them alongside right-left vector in the original high-dimensional vector space.

# Mathematicians' voodoo – Inner Product Spaces & Orthogonal Projection
<span class="article-continuation">To be continued</span>

Post Script:

I made all the math animations by Manim. The same tool 3b1b uses to make his videos(well I use Manim Coomunity Edition, but Grant Sanderson uses his own original manim library). The math animations, however, lacked something. They didn't convey the same reverence that 3b1b videos did. An aspect was missing. The obvious thing to do was to pause and ponder why? I come to the conclusion that a major difference was absence of music. Maybe go back to the maths animations, but this time listen to [3b1b songs](https://open.spotify.com/album/1dVyjwS8FBqXhRunaG5W5u?si=3TeAlreHRy6wDEj6v2F8og). I could feel the awe only when the animations got paired with the music.
