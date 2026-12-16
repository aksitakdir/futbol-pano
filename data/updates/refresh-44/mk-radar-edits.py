import json
e131=[
("Now on loan at Girona, he is doing the unglamorous work of turning a label into a level.","Now on loan at Benfica, his third loan club since the start of last season, he is playing as a No. 10 and turning a label into a level: two goals and four assists in seven league games as of 15 December 2026."),
("a tactical maturity that is rare at 18. He is already scoring in the Champions League, and his game maps onto","a tactical maturity that is rare in a teenager. At 19 he is on loan at Fiorentina, where he has started all 15 of their Serie A games and scored four goals as of 15 December 2026. His game maps onto"),
("carries the goal threat, posting double figures for goals from midfield.","carries the goal threat, with 12 Serie A goals last season from midfield."),
("Club: Manchester City (on loan at Girona)","Club: Benfica (on loan from Manchester City)"),
("Club: Real Madrid","Club: Fiorentina (on loan from Real Madrid)"),
("Stage now: Scoring in the Champions League","Stage now: Starting every week in Serie A"),
("He is a Manchester City player, currently on loan at Girona.","Benfica, on loan from Manchester City for the 2026-27 season."),
]
e132=[
("The card on each player below shows the game's rating. The analysis is what the pitch says. For the wider picture,","The card on each player below shows the FC 26 rating, and the verdicts are the ones we gave in June 2026, at the end of that season. Since then Mastantuono has gone to Fiorentina on loan, Echeverri to Benfica and Subiabre to Tigre. FC 27 settled some of the argument: Mastantuono stayed at 77, Echeverri slipped from 74 to 73, Subiabre rose from 69 to 71 and Máximo Perrone made the biggest jump, from 73 to 78. For where they stand now,"),
("Mastantuono is already scoring in the Champions League for Real Madrid. A teenager doing that at the biggest club in the world is performing above his card, and the next rating refresh will have to chase him.","Mastantuono scored in the Champions League for Real Madrid in his first season there. We thought a teenager doing that was performing above his card. The next refresh disagreed: FC 27 kept him at 77, and he has since gone to Fiorentina on loan to play every week."),
("On loan at Girona, that's exactly the test in front of him — and the rating is one breakout half-season from a jump.","His loan at Girona in the first half of 2026 was that test, and it brought one goal in 17 league games. FC 27 moved him down a point, to 73. He is now on loan at Benfica."),
("River Plate's next jewel has been tracked by Manchester United, City and Liverpool, the same clubs that moved early for the names ahead of him. When Europe's biggest recruitment departments rate a player higher than the video game does, back the recruitment departments.","River Plate's next jewel had been linked with Manchester United, City and Liverpool when we wrote this in June. The move that came was a smaller one: River loaned him to Tigre in August, and he played 111 minutes in the Clausura. FC 27 still raised him two points, to 71."),
("A left-back already in the Premier League with Bournemouth, with the pace and defensive base the modern role demands, sits lower than you'd expect. Full-backs rarely get flattering ratings young, but a defender holding his own in England's top flight at 21 is worth more than the card suggests.","A left-back on Bournemouth's books, with the pace and defensive base the modern role demands, sits lower than you'd expect. Full-backs rarely get flattering ratings young. The case against him is minutes: he played 34 in the Premier League in 2025-26, so the card has had little to go on. FC 27 left him at 68."),
("Verdict: slightly underrated.","Verdict in June: slightly underrated. Corrected in December: too early to say."),
("Julio Soler — A Premier League Full-Back the Game Shrugs At","Julio Soler — A Full-Back Still Waiting for Premier League Minutes"),
("that's exactly the player on loan at Como from Manchester City. No argument: the card matches the footballer.","that's exactly the player Como signed permanently from Manchester City in July 2025. We had no argument with a 73 in June. EA did: after a season of 36 Serie A games, FC 27 moved him up five points, to 78."),
("Already scoring in the Champions League — the card lags","Unchanged at 77 in FC 27"),
("Rated a project; scouted by Europe's elite","Up to 71 in FC 27"),
("In the high 70s — and already outperforming it, scoring in the Champions League for Real Madrid.","He is rated 77 in FC 26, and FC 27 kept him at 77. He is now on loan at Fiorentina from Real Madrid."),
("The game, like scouts, is waiting for him to prove it consistently in Europe; his loan at Girona is that test.","The game was waiting for him to prove it consistently in Europe. FC 27 moved him from 74 to 73, and he is now on loan at Benfica from Manchester City."),
("Which Argentine wonderkid is most underrated in the game?","Which of these players did FC 27 upgrade?"),
("Ian Subiabre — filed as a project despite interest from Manchester United, City and Liverpool.","Máximo Perrone, from 73 to 78, and Ian Subiabre, from 69 to 71. Mastantuono and Julio Soler stayed where they were, and Echeverri dropped a point."),
]
e44=[("Left River for Tigre in mid-season and played","Went from River to Tigre on loan in August and played")]
w=lambda i,e:{"article_id":i,"edits":[{"old":a,"new":b} for a,b in e]}
json.dump([w(131,e131),w(132,e132)],open('data/updates/refresh-44/radar-edits-2026-12-15.json','w'),ensure_ascii=False,indent=1)
json.dump([w(44,e44)],open('data/updates/refresh-44/44-minor-edit-2026-12-15.json','w'),ensure_ascii=False,indent=1)
