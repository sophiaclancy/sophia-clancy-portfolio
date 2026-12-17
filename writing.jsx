// writing.jsx: Writing tab. The list (Writing.html) and essays (window.ESSAY set by each essay page).
// Words are Sophia's thinking in her voice; facts only from what she's told us.
(function () {
  const WRITING = [
    { slug: "side-quest", href: "Side-Quest.html", title: "In defense of friction", date: "Dec 16, 2026",
      dek: "My final for Dr. Sahar Yousef\u2019s Mind, Machine, and Meaning class, and what a semester of painting instead of scrolling taught me about friction, defaults, and designing for people instead of metrics." },
    { slug: "why-bugs", href: "Why-Bugs.html", title: "Why the bug imagery?", date: "Nov 19, 2026",
      dek: "Mantises, dining halls that look like ant farms, and where the line is between being a person and being part of a system." }
  ];

  function WhyBugs() {
    return (
      <React.Fragment>
        <p>If you&rsquo;ve clicked around here, you&rsquo;ve probably noticed the bugs. Ants walking along my projects, a whole ant farm in the footer, Casper pacing the bottom of the sidebar. They&rsquo;re decoration, sure, but they&rsquo;re also kind of how I see things. Mostly they remind me to stay curious about why people do what they do.</p>

        <h2>Casper</h2>
        <p>Casper was a ghost mantis I got during quarantine. Everything was on pause, and he was the most patient thing in my room. Ghost mantises barely move. They hold one pose forever, swaying a little like a dead leaf, and then they strike once. I&rsquo;ve collected mantises ever since.</p>
        <figure className="wr-fig"><img src="assets/writing/ghost-mantis.webp" alt="A dark, leaf-shaped ghost mantis standing on an open hand" loading="lazy" /></figure>

        <h2>Kids and bugs</h2>
        <p>Years later I was working as a behavior technician, and I saw the same pull in the kids I worked with. Some of them normally couldn&rsquo;t sit still for more than a minute. Put a bug in front of them and they were locked in for ten, twenty minutes, just watching it walk. There&rsquo;s something grounding about simple movement. Nothing is asking anything of you. You just watch, and things start to make sense.</p>

        <h2>Every campus is an ant farm</h2>
        <p>Ants are the other half of it. I think about them every time I walk into a dining hall at noon. Everyone is on their own mission: grab a tray, find a friend, make it to class. But zoom out and it looks exactly like an ant farm. Lines form in the same spots every day. People take the same paths across campus. The same groups end up at the same tables. Nobody planned it, and it still runs like clockwork.</p>
        <p>The wild part is that most of the people in that room are strangers, and nobody cares. Ants are one of the only other animals that can pull that off. They don&rsquo;t need to know each other. If you smell like the colony, you&rsquo;re in. We do the same thing with how we talk and dress and act, all these little signals that say you belong here.</p>
        <p>A campus is a colony. So is a city, and so is a group chat.</p>
        <figure className="wr-fig"><img src="assets/writing/weaver-ants.webp" alt="Weaver ants linking their bodies into a chain to pull two leaves together" loading="lazy" /><figcaption>Weaver ants chaining together to pull leaves into a nest. <a href="https://lighthouse.mq.edu.au/article/august-2025/ants" target="_blank" rel="noopener">Macquarie University Lighthouse &#8599;</a></figcaption></figure>

        <h2>There&rsquo;s no escaping systems</h2>
        <p>The world runs on systems, and there&rsquo;s no getting out of that. We&rsquo;re placed into families, schools, cities, jobs, and apps, and each one nudges how we move. A lot of what we call personal habit is really a response to the system around us: where the door is, what the default setting is, what everyone else is doing. Honestly, I find that kind of hopeful. If a lot of behavior comes from the setup, then the setup is something we can redesign.</p>
        <p>And a good system doesn&rsquo;t need a boss. I read about ants with no queen and no leader, and even in a group of six they started splitting up the work on their own. Nobody was in charge. The setup did most of the work.</p>

        <h2>Where I draw the line</h2>
        <p>But I don&rsquo;t think that makes us just ants, and this is the part I keep coming back to. Each of us is also a whole person, growing in our own direction, with our own taste and stubbornness and weird hobbies. We&rsquo;re individuals blossoming inside systems we didn&rsquo;t choose. I think both are true at once, and the interesting stuff happens in the space between them.</p>

        <h2>How that shows up in my work</h2>
        <p>So that&rsquo;s how I work. I watch first, and I treat patterns like clues instead of complaints. I look for the pattern before I look for a solution: where people pile up, where they take a shortcut, where they give up. Then I ask which parts of that pattern come from the system and which come from the person. If it&rsquo;s the system, I can change the trail. If it&rsquo;s the person, I try to leave them room.</p>
        <p>It&rsquo;s also how I think about teams. I&rsquo;d rather build a good setup than be the person holding everything together. And every product is kind of a room full of strangers too, so I pay attention to the little signals that tell someone whether it&rsquo;s for them.</p>
        <p>It&rsquo;s also how I think about AI. Some things are trail, and a tool can carry them. Some things are the person, and those should stay human.</p>

        <p className="wr-end">So that&rsquo;s why the bugs. They remind me to watch before I build, and that every tiny thing running around is part of something bigger.</p>
      </React.Fragment>
    );
  }
  function SideQuest() {
    return (
      <React.Fragment>
        <p>This semester I took Mind, Machine, and Meaning with Dr. Sahar Yousef, a cognitive science class about living intentionally in the digital age. We spent the semester on attention, screen time, and how products are built to keep us on them. Our final was a semester-long side quest. Find your own flavor of doomscrolling and replace it with something screen-free that builds a skill.</p>
        <p>I picked art. I also put a Brick on my phone, which locks the apps I choose until I physically tap my phone against it. I still use it.</p>
        <p>I went in thinking this was a willpower experiment. It ended up feeling a lot more like a design project, with me as the user. Most of my week goes into making things easier. I study how people behave, I design AI tools, I look for steps to cut out of someone&rsquo;s day. But the things that mean the most to me are almost never efficient. Painting, traveling alone, a long conversation, a concert. So I got curious about a question I don&rsquo;t think products ask enough. Which parts of life are worth optimizing, and which ones should we leave alone?</p>

        <h2>Scrolling isn&rsquo;t a character flaw</h2>
        <p>When I worked as a behavior technician, the first thing I learned was the ABC model. Antecedent, behavior, consequence. Something in the environment sets a behavior up, the behavior happens, and whatever follows makes it more or less likely next time. You don&rsquo;t change a kid&rsquo;s behavior by telling them to try harder. You change what comes before it and what comes after it.</p>
        <p>So I mapped my own phone habit the same way I&rsquo;d map a user flow. The trigger is everywhere. Boredom, a pause between classes, an awkward second in line, the phone already in my hand. The reward is unpredictable on purpose. Sometimes the next video is great and usually it&rsquo;s nothing, and that kind of variable reward is exactly what keeps a behavior going the longest. Slot machines run on it. So do feeds.</p>
        <p>Seeing it as a loop instead of a personal failing changed everything for me. In research, when a lot of people make the same &ldquo;mistake,&rdquo; it&rsquo;s almost never the people. It&rsquo;s the design. Billions of people didn&rsquo;t all lose their self-control at the same time. They&rsquo;re responding to an environment the way people respond to environments, and that&rsquo;s actually good news, because environments can be redesigned.</p>

        <figure className="wr-fig"><img src="assets/about/clancystuff/paint-grass.webp" alt="Paints, brushes, and a colorful painting spread out on the grass" loading="lazy" /></figure>

        <h2>Small changes, on purpose</h2>
        <p>So I tried to treat it like any other project. Don&rsquo;t fight the whole system, find the smallest change that shifts the default. The Brick adds friction in exactly one spot, which is having to get up and walk over to it. That&rsquo;s it. Most of the time those few seconds are enough for me to realize I didn&rsquo;t even want the app. I just wanted something to do with my hands.</p>
        <p>The other half was making the better option the easy one. The paints live in my bag now, so when I have twenty free minutes, painting takes about as much effort as opening my phone. Same trigger, new path. I didn&rsquo;t get more disciplined. I just changed what was within reach.</p>

        <h2>Following the trail</h2>
        <p>The part I got most curious about was how taste forms. Habits, trends, and norms usually aren&rsquo;t decided by anyone. They pile up from small choices that everybody copies, and a feed speeds that loop up. What&rsquo;s popular gets shown, and what gets shown gets popular. Nobody in the loop is doing anything wrong. The system is just really good at the one thing it&rsquo;s measuring, kind of like an ant mill, where ants follow each other in a circle because the trail tells them to.</p>
        <p>Spend enough time in that loop and your taste starts to look like everyone else&rsquo;s. What you pay attention to over and over slowly turns into who you are, so attention is one of the few real choices you get inside a system you didn&rsquo;t pick. The hard part is belonging to something without disappearing into it.</p>

        <h2>Making something with people</h2>
        <p>Painting turned out to be a pretty good way to practice that. When you paint something, you have to decide what&rsquo;s worth looking at, which details matter, and how you see them. Nobody hands you that. It&rsquo;s the opposite of a feed, where someone else already decided what you&rsquo;ll see next.</p>
        <p>The part I didn&rsquo;t expect was how social it got. I started painting at the park and pulling friends into it. Nobody had to be good. We&rsquo;d sit in the grass half painting, half talking, for way longer than we meant to. Sending each other reels is connection, kind of, but it&rsquo;s connection through stuff someone else made, and we each watch it alone. Painting next to someone, you&rsquo;re paying attention to the same slow thing at the same time, and the conversation happens in the gaps while your hands are busy.</p>
        <p>It also changed what boredom felt like. Boredom used to be a problem my phone solved instantly. Now it&rsquo;s more like a cue for something better. The paints are in my bag, someone is usually down, and empty time turns into ideas instead of disappearing.</p>

        <figure className="wr-fig"><img src="assets/writing/painting.webp" alt="A blue painting in progress on a rug, with brushes, scissors, and acrylic paint" loading="lazy" /></figure>

        <h2>Doing things for nothing</h2>
        <p>A lot of college is about becoming someone. Get the internship, build the portfolio, lead the club, learn the skill that gets you hired. I&rsquo;m very much in that, and I like it. But painting doesn&rsquo;t get me anywhere, and I think that&rsquo;s why it worked. It was one of the only things in my week that didn&rsquo;t have to turn into an accomplishment. Not every interest needs to become a career, and not every afternoon needs to be productive to be worth it.</p>
        <p>I&rsquo;m not anti-phone, and I&rsquo;m not cured. Some weeks I barely painted and was right back to scrolling in bed. But that was useful too. It showed me which parts of the setup held up and which ones only worked when I was already having a good week, which is basically what testing a prototype feels like.</p>

        <h2>What this means for how I design</h2>
        <p>I&rsquo;m excited about AI, and I build with it. But a lot of products are designed to remove every bit of friction, because less friction means more engagement, and engagement is what gets measured. I think there are two kinds of friction, and we mix them up. One kind is just waste, like digging for a file or filling out the same form twice. Automate that. The other kind is how we grow. Learning to paint is frustrating. Traveling alone is uncertain. Forming your own opinion takes effort. If we design away every hard part, we also design away the process of becoming ourselves.</p>
        <p>So now I try to ask a few questions early in a project. What is this actually optimizing for? Would the person using it agree with that metric? Which parts should the system carry, and which parts should stay theirs? The best tools I can think of give people more ability to make things, instead of making things for them.</p>
        <p>I think that&rsquo;s the real takeaway from the side quest. You can&rsquo;t willpower your way out of a system, but you can redesign a small part of it. Change the default, add friction where it protects something, take it away where it&rsquo;s just in the way, and leave room for the person.</p>

        <p className="wr-end">So the Brick stays, and the paints stay in my bag. If you ever want to paint in the park, hmu.</p>
      </React.Fragment>
    );
  }

  const BODIES = { "why-bugs": WhyBugs, "side-quest": SideQuest };

  function WritingMain() {
    const slug = window.ESSAY, e = WRITING.find((w) => w.slug === slug), Body = e && BODIES[slug];
    if (e && Body) {
      return (
        <article className="wr wr-essay">
          <a className="wr-back" href="Writing.html">&larr; All writing</a>
          <p className="wr-kick">A small aside</p>
          <h1 className="wr-h1">{e.title}</h1>
          <p className="wr-date">{e.date}</p>
          <div className="wr-body"><Body /></div>
          <p className="wr-foot"><a href="Writing.html">&larr; All writing</a><a href="About.html">About me &rarr;</a></p>
        </article>
      );
    }
    return (
      <div className="wr wr-list">
        <h1 className="wr-h1"><button type="button" className="wr-food" aria-label="Food (drop some snacks for the ants)">Food<span className="wr-food-hint" aria-hidden="true">🍗</span></button> for thought</h1>
        <p className="wr-sub">and the occasional brain dump.</p>
        <ul className="wr-items">
          {WRITING.map((w) => (
            <li key={w.slug}><a href={w.href}>
              <span className="wr-t">{w.title}</span><span className="wr-d">{w.date}</span>
              <span className="wr-dek">{w.dek}</span>
            </a></li>
          ))}
        </ul>
      </div>
    );
  }
  Object.assign(window, { WritingMain, WRITING });
})();
