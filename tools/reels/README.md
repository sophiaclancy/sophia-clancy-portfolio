# Demo reels

The case-study demos (assets/reels/*.mp4) and the Contexto homepage card (assets/contexto/cx-mail.mp4) are recordings
of the real prototypes' self-playing tours. Video decodes off the main thread, so the pages never stall the way live
prototype iframes did. case-notability.js maps each tour to its file (REELS).

Re-record one after changing a prototype (no-cache server running on :8080):

    swiftc -O tools/reels/enc3.swift -o /tmp/enc3
    node tools/reels/vrec.mjs tools/node_modules "http://127.0.0.1:8080/prototypes/asus/index.html?embed&tour=kickoff" 616 385 0,0,0 /tmp/asus-kickoff 30
    /tmp/enc3 /tmp/asus-kickoff/cycle assets/reels/asus-kickoff.mp4 $(cat /tmp/asus-kickoff/size.txt) 30

Args: prototype URL, the frame's CSS size on the case study, its backdrop color (r,g,b), out dir, max seconds.
It records at 2x, finds the loop point, and keeps exactly one seamless cycle.
Backdrops: ASUS 0,0,0 · Notability films 227,236,251 · Notability step strip 244,244,242 · Contexto 228,235,221
