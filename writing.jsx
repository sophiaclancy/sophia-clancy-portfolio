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
        <p>There are bugs all over this site. Ants trace along my projects, a colony lives in the footer, and Casper paces the sidebar like he&rsquo;s waiting on an email. People ask why, which is fair, and the short answer is that bugs taught me how to watch people.</p>
        <p>Casper came first. He was a ghost mantis I got during quarantine, which was the ideal time to adopt a pet whose whole personality is standing still. Ghost mantises hold a pose for what feels like hours, sway like a dead leaf, and strike once. When the rest of the world had stopped too, he was good company.</p>
        <figure className="wr-fig"><img src="assets/writing/ghost-mantis.webp" alt="A dark, leaf-shaped ghost mantis standing on an open hand" loading="lazy" /></figure>
        <p>Years later I worked as a behavior technician, and the same thing showed up in the kids I worked with. Some of them couldn&rsquo;t sit still for a minute, yet a bug on the table could hold them for ten or twenty. (I&rsquo;d like to see a productivity app pull that off.) My best guess is that a bug doesn&rsquo;t want anything from you. It moves simply enough that you can follow it, and following it is calming.</p>
        <h2>Every dining hall is an ant farm</h2>
        <p>The ants came later, in a dining hall at noon. Watch one long enough and it stops looking like a crowd. Everyone walks in with a personal plan, which is roughly to grab a tray, find your people and make it to class on time, and everyone is pretty sure the plan is their own. From above, though, the room looks like an ant farm. The same lines form at the same stations every day, people cut the same paths between the tables, and the same groups land in the same corners, as if someone assigned seats and then never told anybody.</p>
        <p>Nobody organizes any of it, and it works. There&rsquo;s no sign telling you where each group sits or which tables are for studying, and yet after a while everyone knows, the same way an ant knows which way the trail goes without ever seeing the whole map. Each person is making one small choice, and the choices stack into something that looks planned.</p>
        <p>It also works with total strangers, which I think is kind of wild. Very few animals can share space with that many strangers. Ants can, because they don&rsquo;t need to recognize each other, and smelling like the colony is enough. People run on similar signals in the way we talk, dress and act (slang and outfits instead of smell, usually), and those signals let a campus, a city or a group chat hang together without everyone knowing everyone.</p>
        <figure className="wr-fig"><img src="assets/writing/weaver-ants.webp" alt="Weaver ants linking their bodies into a chain to pull two leaves together" loading="lazy" /><figcaption>Weaver ants chaining together to pull leaves into a nest. <a href="https://lighthouse.mq.edu.au/article/august-2025/ants" target="_blank" rel="noopener">Macquarie University Lighthouse &#8599;</a></figcaption></figure>
        <p>Once you see this, it&rsquo;s hard to unsee. Families, schools, cities, jobs and apps all push us around a little, so a lot of what we call personal habit is a response to where the door is, what the default is and what everyone else is doing. That could sound bleak, but I actually find it kind of hopeful, because environments can be redesigned, and colonies show it can happen without anyone in charge. I read about ants with no queen and no leader, and even in groups of six they divided up the work on their own. Six ants, zero meetings.</p>
        <p>None of this makes people ants. Each of us brings our own taste and stubbornness and at least one weird hobby (mantises, in my case) into systems we didn&rsquo;t choose. Both are true, and the real skill is figuring out which one you&rsquo;re looking at.</p>
        <h2>How it shows up in my work</h2>
        <p>That&rsquo;s pretty much my whole design process. I watch first and treat patterns like clues, noticing where people pile up, cut corners or give up. Then I ask whether the system caused it or the person did. If it&rsquo;s the system, I change the trail. If it&rsquo;s the person, I leave them room.</p>
        <p>The same lens shapes how I think about teams, which work best with a good setup, and products, which are rooms full of strangers reading small signals about whether they belong. It shapes how I think about AI most of all. Some things are trail, and a tool can carry them. Some things are the person, and those should stay human.</p>
      </React.Fragment>
    );
  }
  function SideQuest() {
    return (
      <React.Fragment>
        <p>This semester I took Mind, Machine, and Meaning with Dr. Sahar Yousef, a cognitive science class about living intentionally in the digital age, which mostly meant learning exactly how the apps on my phone were built to keep me on them. The final was a semester-long side quest. You pick your own flavor of doomscrolling and replace it with something screen-free that builds a skill.</p>
        <p>I picked art. I also put a Brick on my phone, a little device that locks whatever apps I choose until I physically tap the phone against it, and yes, I still use it.</p>
        <p>I went in thinking it&rsquo;d be a willpower thing, and it turned into a design project where I was the user. Most of my week goes into making things easier, whether that&rsquo;s studying how people behave, designing AI tools or finding steps to cut out of someone&rsquo;s day. Yet the things that mean the most to me are almost never efficient, like painting, traveling alone, a long conversation or a concert. So I kept coming back to a question I don&rsquo;t think products ask enough. Which parts of life are actually worth optimizing, and which ones should we just leave alone?</p>
        <h2>Scrolling is a design problem</h2>
        <p>When I worked as a behavior technician, the first thing I learned was the ABC model, short for antecedent, behavior, consequence. Something in the environment sets a behavior up, the behavior happens, and whatever follows makes it more or less likely next time. Telling a kid to try harder does almost nothing. Changing what comes before and after does almost everything.</p>
        <p>So I mapped my own phone habit like a user flow. The trigger is everywhere (boredom, a pause between classes, an awkward second in line, the phone already in my hand), which feels a little rude. The reward is unpredictable on purpose. Sometimes the next video is great and usually it&rsquo;s nothing, and that kind of variable reward keeps a behavior going longer than anything else, which is the same trick slot machines run on.</p>
        <p>Seeing it as a loop instead of a personal failing helped way more than feeling guilty ever did. In research, when a lot of people make the same &ldquo;mistake,&rdquo; it&rsquo;s almost always the design. Billions of people didn&rsquo;t all lose their self-control at the same time. They&rsquo;re responding to an environment the way people respond to environments, and environments can be redesigned.</p>
        <figure className="wr-fig"><img src="assets/about/clancystuff/paint-grass.webp" alt="Paints, brushes, and a colorful painting spread out on the grass" loading="lazy" /></figure>
        <p>So I treated it like any other project and looked for the smallest change that would shift the default. The Brick adds friction in exactly one spot, which is having to get up and walk over to it, and most of the time those few seconds were enough for me to realize I didn&rsquo;t want the app at all. I wanted something to do with my hands.</p>
        <p>The other half was making the better option the easy one. The paints live in my bag now, so when I have twenty free minutes, painting takes about as much effort as opening my phone. Same trigger, new path, and no extra discipline required, which is good, because I don&rsquo;t have any.</p>
        <h2>What painting taught me</h2>
        <p>The thing I got most curious about was how taste forms, because nobody actually decides it. Habits, trends and norms pile up from small choices that everybody copies, and a feed speeds that loop up, since what&rsquo;s popular gets shown and what gets shown gets popular. Nobody in the loop is doing anything wrong. The system is very good at the one thing it measures, kind of like an ant mill, where ants follow each other in a circle because the trail tells them to. Spend enough time in that loop and your taste starts to look like everyone else&rsquo;s, and the hard part becomes belonging to something without disappearing into it.</p>
        <p>Painting ended up being really good practice for that. You have to decide what&rsquo;s worth looking at, which details matter and how you see them, and nobody hands you any of it, which is the opposite of a feed where someone already decided what you&rsquo;ll see next.</p>
        <p>It also got social, which I didn&rsquo;t expect. I started painting at the park and pulling friends into it, nobody had to be good, and we&rsquo;d sit in the grass half painting and half talking for way longer than we meant to. Sending each other reels is connection, kind of, but it&rsquo;s connection through stuff someone else made that we each watch alone. Painting next to someone means paying attention to the same slow thing at the same time, with the conversation happening in the gaps while your hands are busy.</p>
        <p>Boredom changed too. It used to be a problem my phone solved instantly, and now it&rsquo;s more of a cue, because the paints are in my bag and someone is usually down.</p>
        <figure className="wr-fig"><img src="assets/writing/painting.webp" alt="A blue painting in progress on a rug, with brushes, scissors, and acrylic paint" loading="lazy" /></figure>
        <p>A lot of college is about becoming someone, whether that&rsquo;s the internship, the portfolio (hi), the club or the skill that gets you hired, and I&rsquo;m very much in that and honestly like it. Painting doesn&rsquo;t get me anywhere, and I think that&rsquo;s why it worked. It was one of the only things in my week that didn&rsquo;t have to turn into an accomplishment.</p>
        <p>I&rsquo;m also not cured. Some weeks I barely painted and was right back to scrolling in bed, which was useful in its own way. It showed me which parts of the setup held up and which only worked when I was already having a good week, and that&rsquo;s pretty much what testing a prototype feels like.</p>
        <h2>What this means for how I design</h2>
        <p>I&rsquo;m really excited about AI and I build with it, but a lot of products are designed to remove every bit of friction, because less friction means more engagement and engagement is what gets measured. I think there are two kinds of friction, and we mix them up. One is waste, like digging for a file or filling out the same form twice, and you should automate that without a second thought. The other is how we grow. Learning to paint is frustrating, traveling alone is uncertain and forming your own opinion takes effort, and if we design away every hard part, we also design away the process of becoming ourselves.</p>
        <p>So now I ask myself a few questions early in a project. What is this actually optimizing for, would the person using it agree with that metric, and which parts should the system carry and which should stay theirs? The best tools I can think of help people make things instead of just making things for them.</p>
        <p className="wr-end">The Brick stays and the paints stay in my bag, so if you ever want to paint in the park, hmu.</p>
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
