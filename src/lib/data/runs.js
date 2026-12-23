// What is written about each of the computer's runs: the run's own page at /data/<run> and its post on /data.
// The numbers on those pages come from sim.json (tools/export_sim.py); the words here come from the operator's records in
// the workspace repo (its journal and decision files, and tools/commander-sim/charts.py's ABOUT text). A rate written
// here must match the run's standings.json. A run with nothing here still shows, with its numbers.
//
// Each field is a list of blocks: a string is a paragraph; { list: [...] } is a list; { table: { head, rows } } a table.
// `names` says what to call a list in that run, where its name alone would mislead.
// `title` is the run's heading, `when` when it played (PT), `for` one line on what it was for.

// Where things stand, at the top of /data. The question was asked in decisions/2026-12-01-1545-burrow-eight-to-print.md
// in workspace. For the eight he answered it on 3 December (tools/commander-sim/measure/balance1/README.md), and they
// were ordered on 6 December and in hand, counted, by 10 December; the later adds are still open. `answer` is his answer, in his words where he gave them.
export const SO_FAR = {
	question: 'How close to even should the sixteen decks be, under either commander, and how do we get them there?',
	asked: '1 December 2026',
	// his goal for it, in his words (1 December 2026, about 12:40pm PT). The [not] is read in: his message ended
	// "perfect balance is the goal, experiencing magic from an easy baseline is".
	goal: 'I want them to all be relatively balanced, but I’m ok if one alt is stronger than the other, and folks should have some flexibility in their decks. Perfect balance is [not] the goal; experiencing Magic from an easy baseline is.',
	waiting: null,
	answer:
		'For the eight, on 3 December 2026, after one round of trades: “this balance is ok for me honestly, if the mice are a problem at a real table they’ll get focused down, and I think frogs are underperforming so much due to the way they’re played. no more rounds lets get the order in”. The eight were ordered on 6 December as that round left them, and the cards were in hand by 10 December, so the eight are settled as printed. The eight later adds are not evened out yet.',
	// how it will be settled: the working plan, step by step. The band is a working target, not his number.
	plan: [
		{
			title: 'A band, not a point',
			points: [
				'At a table of four an even deck wins 25%. The working target is for every deck, as it prints, to sit roughly between 18% and 32%: about one game in five to one in three. That is as close as one rate from about 150 games can tell apart anyway (±7 points).',
				'A deck inside the band is left alone, even if it is not at 25%. Its cards, its animal and its plan matter more than the last few points.'
			]
		},
		{
			title: 'The eight first: done, and printed',
			points: [
				'A league of the eight as they printed on 1 December (theeight1, 417 games) spread 25 points, from the mice at 38% to the frogs at 13%. The foxes’ toned-down list went into their sleeve the next day.',
				'On 2 December I set the rule for evening them out: “no new cards to be added, goal is to balance the lists against each other with the cards we’re going to be printing”. So every trade since then swaps a card in a deck’s hundred for one in its own sideboard.',
				'One round of those trades (balance1, 567 games) brought the foxes, the squirrels and the raccoons to between 23% and 27%. The mice went up to 45%, and the turtles, otters and frogs moved little: 20%, 18% and 15%. I took it as it stands, and the eight were ordered on 6 December with those lists. The cards were in hand by 10 December, so those are the lists as printed.'
			]
		},
		{
			title: 'Then the eight later adds, the same way',
			points: [
				'The bears, cats, wolves, rabbits, diggers, bats, birds and rats get a league of their own as they print. Most have had only short reads so far, and the bats, birds and rats have new lists since they were cut.',
				'The birds and bats were cut for being too strong in a set where almost nothing else flies. As later adds they are checked against the same band.'
			]
		},
		{
			title: 'Both commanders, within the band, not equal',
			points: [
				'Each deck’s second-commander list plays beside its own list, never at the same table. One may be stronger than the other; that is fine, so long as both sit in the band.',
				'All eight second commanders of the eight have played in the field they print for (sixteen2, 3 December). Six came within 5 points of their deck’s first commander. Mabel, Valley Hero trails the mice’s first Mabel by 18 points (21% against 39%), and Muerra trails Bello by 7 (22% against 29%).',
				'Three of them had their packages tried three ways on 2 December. Mabel, Valley Hero and Alania, Divergent Storm each took a new package; Laughing Jasper Flint kept the one he had.',
				'Among the later adds, Goreclaw ran away with the bears on 30 November (41% against 36%), and the wolves played much the same under either commander. The second commanders of the cats, rabbits, diggers, bats, birds and rats have not been played yet.'
			]
		},
		{
			title: 'Small fixes, and room to play',
			points: [
				'A deck outside the band gets the fewest trades that bring it in: a few cards, not a rebuild, keeping its animal and its one easy idea.',
				'The cards traded out ride in the sideboard, beside each second commander’s package, so every box still has choices in it for whoever wants them.',
				'Real games with real people are the last word. The computer blocks rarely and picks on whoever is weakest.'
			]
		}
	],
	// the leagues read side by side: all sixteen (30 November), the eight under both commanders (3 December), and the
	// eight as ordered. The table's last column is each deck's second commander in the newest league that played it.
	columns: ['sixteen1', 'sixteen2', 'balance1'],
	options: [],
	// what the runs before the night of 30 November settled, newest first
	settled: [
		{
			list: [
				'Which eight (1 December, 11:09am PT). The raccoons, foxes, frogs, mice, otters, squirrels, lizards and turtles, in my words: “push bears and cats to later and replace them with lizards and turtles. That gives every deck a range of ways to be played.” The bears and cats became later adds, and the bats, birds and rats came back as later adds that morning. The foxes’ toned-down list went into their sleeve on 2 December. The otters’ lifted list did not: it needed twelve new cards, and on 2 December I ruled new cards out.',
				'Which stronger lists work (lift1 and lift2, 27 and 28 November). The raccoons, foxes and bears gained most from theirs and played as those decks from then on; the squirrels’ lift held up on a second try; nothing helped the rats.',
				'Which four were cut (28 November). The birds (40%, then 35%) and the bats (37%, then 31%) were too strong for a set where almost nothing else flies; the rats were weak and play like the squirrels; the circus was the least animal of the twelve, and the computer could not play it.',
				'How the eight sit on their own (eight2 and eight3, 28 and 29 November). With the cut decks gone from the table, six of the eight sat between 25% and 31%; the frogs and otters trailed. The mice’s sleeve became the list with swords on 29 November.',
				'The frogs’ commander. Forge had to be patched before the computer would cast Clement and use his trigger (clement1). With the real Clement the frogs still finished last in eight4, at 10%.',
				'The otters. Card draw (eight4) and cards that finish games (otters1) did not lift them, and they stay as they print. The bigger lift that took them to 19% and 20% overnight is a candidate list, not their sleeve.',
				'The five later adds. Each had short first leagues on 30 November, 36 to 60 games a deck, too few to place them: good to about ±13 points. The three overnight leagues were their first proper read.'
			]
		}
	]
};

export const RUN_TEXT = {
	balance1: {
		title: 'The eight, pulled toward even',
		when: '3 December 2026, from 10:41am PT into the afternoon',
		for: 'One round of trades between each deck’s hundred and its own sideboard, to pull the eight toward 25%. These are the lists that were printed.',
		why: [
			'The league before this one had the eight spread over 28 points. That morning I said: “go ahead with the balancing swaps, but we don’t need commanders to be equal to eachother, just trying to pull everything towards that 25% for the default decks”.',
			'My rule from the night before held: “no new cards to be added, goal is to balance the lists against each other with the cards we’re going to be printing”. So every trade swaps a card in a deck’s hundred for one in the same deck’s sideboard, and no card needed a new picture.'
		],
		played: [
			'The eight, each under its first commander. Seven had trades: the mice 7, the foxes 4, the squirrels 3, the raccoons 2, the otters 6, the turtles 2 and the frogs 8. The lizards, in the middle already, played as they were.',
			'A strong deck gave up generic power for the tricks and lighter cards in its sideboard; a weak one took the best of its sideboard. No trade touched a card that a second commander’s package takes out or brings in, so every second commander still builds on the new hundred.'
		],
		showed: [
			'The foxes, the squirrels and the raccoons came down to between 23% and 27%: the foxes from 35% to 24%, the squirrels from 32% to 27%, the raccoons from 29% to 23%.',
			'The mice went up, from 39% to 45%. Their engine is their equipment, which this round left alone because Mabel, Valley Hero’s package trades it out.',
			'The turtles (20%), the otters (18%) and the frogs (15%) moved little. The lizards won 28%.',
			'I took it as it stands: “this balance is ok for me honestly, if the mice are a problem at a real table they’ll get focused down, and I think frogs are underperforming so much due to the way they’re played. no more rounds lets get the order in”.'
		],
		next: ['These eight lists went into the print files that afternoon. The cards were ordered on 6 December and were in hand by 10 December.']
	},

	sixteen2: {
		title: 'The eight, under both commanders',
		when: '3 December 2026, 12:07am to 7:43am PT',
		for: 'Each of the eight as it printed, under its first commander and under its second, on one scale for the first time.',
		why: [
			'I asked for it the evening before: “the 8 main decks and 8 alts, the printed decks. and alts should never be in the same game as primary commander, testing only quads that can actually happen as printed”.',
			'Until then the eight had played each other, and their second commanders had played each other, but the two had never shared a table. This league is the measure the balancing started from.'
		],
		played: [
			'Sixteen lists: each of the eight under its first commander and under its second, as the cards printed that day. A table never had the same deck twice, so every table was one that four people with four of the boxes could sit down to.',
			'The foxes’ first-commander list is the toned-down one, in their sleeve since the day before. Mabel, Valley Hero has her new package. Alania still has her old two-card package: her new one was chosen later that day.'
		],
		showed: [
			'The spread was 28 points, from the mice under their first Mabel at 39% to the frogs under Clement at 11%.',
			'Above an even share: the mice under their first Mabel, the foxes under either commander (35% and 36%) and the squirrels under either (32% both). Below it: the frogs under either (11% and 16%), the turtles under either (18% both) and the otters under Bria (20%).',
			'Within a deck the two commanders mostly play alike: six of the eight are within 5 points of each other. The raccoons’ gap is 7 (Bello 29%, Muerra 22%). The mice’s is the only large one: 39% against 21% for Mabel, Valley Hero, who was cast in only 83% of her games.'
		],
		next: ['One round of trades to pull the eight’s first commanders toward 25%, played that morning.']
	},

	alania1: {
		title: 'Three packages for Alania',
		when: '2 December 2026, 6:59pm to 12:05am PT',
		for: 'The otters under their second commander, Alania, Divergent Storm, with three new packages beside the one she had.',
		why: [
			'When the second commanders played each other, Alania’s otters won 7%. Reading the games showed why: the computer never used her. She copies a spell only if an opponent draws a card, and the computer never lets an opponent draw. Her trigger came up 1,325 times and was turned down 1,324 times.',
			'So the computer was first taught to take the copy, giving the card to the opponent with the least life. Then three new packages were built for her.'
		],
		played: [
			'The otters five ways: under Bria as they printed; under Alania with the two-card package she had; and under Alania with each new package. Around them, the other seven decks under their second commanders, as in the league before.',
			{
				list: [
					'Gifts: cards that pay you back when an opponent draws the card each copy hands them.',
					'Copies: spells worth more than a card when doubled, in place of the cheapest card draw.',
					'Twins: changelings and other Otters, since the copy of an Otter spell is another Otter.'
				]
			}
		],
		showed: [
			'All three new packages beat the old one: gifts 28%, copies 24%, twins 23%, against 17% for the package she had. The otters under Bria won 14% in this field.',
			'Each package played about 120 games, so each rate is good to about ±8 points.'
		],
		next: ['On 3 December I chose gifts, and that is the package that printed. The sideboard cards only the other two packages used were left out of the order.'],
		names: {
			'otters-gifts': 'led by Alania, with the “gifts” package, which printed',
			'otters-copies': 'led by Alania, with the “copies” package',
			'otters-twins': 'led by Alania, with the “twins” package',
			'otters-alt': 'led by Alania, with the package she had then'
		}
	},

	jasper1: {
		title: 'Three packages for Laughing Jasper Flint',
		when: '2 December 2026, 2:52pm to 6:58pm PT',
		for: 'The lizards under their second commander, Laughing Jasper Flint, with three reworked packages beside the one he had.',
		played: [
			'The lizards five ways: under Gev as they print; under Jasper with the package he had; and under Jasper with each of three reworks, named changelings, treasure and both. Around them, the other seven decks under their second commanders.'
		],
		showed: [
			'None of the new packages beat the one he had: it won 29%, against 25% for both, 24% for treasure and 23% for changelings. The lizards under Gev won 28%.',
			'Each of the five played about 90 games, so each rate is good to about ±9 points.'
		],
		next: ['Jasper kept his package.'],
		names: {
			'lizards-both': 'led by Jasper, with the “both” package',
			'lizards-treasure': 'led by Jasper, with the “treasure” package',
			'lizards-changelings': 'led by Jasper, with the “changelings” package',
			'lizards-alt': 'led by Jasper, with the package he had, which he kept'
		}
	},

	mabel1: {
		title: 'Three packages for Mabel, Valley Hero',
		when: '2 December 2026, 10:36am to 2:52pm PT',
		for: 'The mice under their second commander, Mabel, Valley Hero, with three reworked packages beside the one she had.',
		why: [
			'Mabel, Valley Hero had fallen flat twice: 16% beside the mice’s 31% on 1 December, and 21% among the second commanders that night. I asked for a session “to help mabels package”.'
		],
		played: [
			'The mice five ways: under their first Mabel as they printed; under Mabel, Valley Hero with the package she had; and under her with each of three reworks. Wide is token makers and bodies; counters is cards that put +1/+1 counters on everything; mix is the best bodies with two of the counters cards. Around them, the other seven decks as they printed, the foxes toned down.'
		],
		showed: [
			'The mice as they printed won 38%. Under Mabel, Valley Hero: wide 29%, counters 26%, the package she had 24%, mix 23%.',
			'She was cast in only 75 to 80% of her games, against 97 to 100% for every other commander.',
			'Each of the five played about 85 games, so each rate is good to about ±10 points.'
		],
		next: ['Mabel, Valley Hero took the wide package.'],
		names: {
			'mice-wide': 'led by Mabel, Valley Hero, with the “wide” package, which she took',
			'mice-counters': 'led by Mabel, Valley Hero, with the “counters” package',
			'mice-mix': 'led by Mabel, Valley Hero, with the “mix” package',
			'mice-alt': 'led by Mabel, Valley Hero, with the package she had then'
		}
	},

	'alts-eight1': {
		title: 'The eight’s second commanders',
		when: '1 December 2026, 10:23pm to 1:58am PT',
		for: 'Each of the eight led by its second commander, playing only each other.',
		why: ['I asked that evening: “can you also try the alternative commanders (just run them all against themselves)”.'],
		played: [
			'Eight lists, each of the eight as its decklist card prints its second commander, with that commander’s package in. It was the first time Laughing Jasper Flint and Gretchen Titchwillow had been played.'
		],
		showed: [
			'Rune-Tail’s foxes ran away with it at 46%. Muerra’s raccoons won 34% and Hazel’s squirrels 30%. Mabel, Valley Hero and Berta won 21% each, and Jasper and Gretchen 20% each.',
			'Alania’s otters won 7%. The computer never used her: she copies a spell only if an opponent draws a card, and it never lets an opponent draw. The league of her packages, the next evening, fixed that first.'
		],
		next: ['Mabel, Valley Hero, Laughing Jasper Flint and Alania each had three reworked packages tried the next day.']
	},

	theeight1: {
		title: 'The eight, as set on 1 December',
		when: 'The night of 1 December 2026, ending 3:18am PT on the 2nd',
		for: 'The eight with the lizards and turtles in, as they printed that day; beside them the foxes toned down, the otters lifted and the frogs under Grolnok.',
		why: [
			'That morning I had changed the eight: “push bears and cats to later and replace them with lizards and turtles. That gives every deck a range of ways to be played.” This was the first league of those eight together.',
			'Two sleeves were still open: the foxes’ toned-down list and the otters’ lifted list. And the frogs had a second try under another commander, Grolnok, the Omnivore.'
		],
		played: [
			'Eleven lists: the eight as they printed, and beside them the foxes toned down, the otters lifted and the frogs under Grolnok. Two versions of one deck never met at a table.',
			'After 282 games it paused so that I could play the otters and the frogs myself. The frogs under Grolnok had won 11% of their 105 games, no better than under Clement, and I dropped them: “grolnok is too weak so we don’t need that deck”. The rest played on without them.'
		],
		showed: [
			'The spread was 25 points. The mice won 38% and the foxes 37%; the raccoons 32%, the squirrels 31% and the lizards 28%; the turtles and the otters 15% each, and the frogs 13%.',
			'Toned down, the foxes won 32%. Lifted, the otters won 19%.'
		],
		next: [
			'The foxes’ toned-down list went into their sleeve on 2 December. The otters’ lifted list did not: it needed twelve new cards, and on 2 December I ruled new cards out.'
		],
		names: { 'otters-up': 'lifted list', 'frogs-grolnok': 'led by Grolnok, the Omnivore; dropped' }
	},

	pick1: {
		title: 'The eight, beside their second commanders',
		when: '1 December 2026, 3:39am to 7:50am PT',
		for: 'Round three of the night: the eight left standing, each beside the same deck led by its second commander.',
		why: [
			'Two rounds had left eight decks standing. This round played them together, in the field they would print for, and beside each one the same deck led by its second commander, which I had asked to see measured that evening. A deck and its own second-commander list never met at one table.',
			'Which eight: once the cats and the birds left the pool, the evenest eight by the fitted strengths ran from 29% down to 19% (the squirrels, wolves, rabbits, raccoons, frogs, otters, lizards and rats), but it dropped the bears, the mice and the foxes, whose pictures and print files are done. The eight that kept the most of those was the core eight with the wolves in for the cats, predicted at 32% down to 18%. Both spreads sit inside a single rate’s ±7 points, so this round took the one that prints sooner.'
		],
		played: [
			'The bears, the raccoons, the mice and the squirrels as they print; the wolves as they print, with Overrun in; the foxes toned down and the frogs and otters lifted, each the list from round two. Beside each, its second-commander list. The foxes’, frogs’ and otters’ second-commander lists carry their deck’s trades from round two.',
			'Planeswalkers live only in sideboards (I said so again that night: “planeswalkers still only live in sideboards also”). The wolves’ second-commander list had Arlinn, Voice of the Pack in it, from an older wolves hundred, so it played with a Forest in his place.',
			'It was stopped by the night’s 7:45am cap at 591 games, just short of 150 games a list.'
		],
		showed: [
			'Goreclaw runs away with the bears: 41% (34 to 50%) against 36% for the bears as they print. Mabel, Valley Hero falls flat for the mice: 16% against 31%, and the computer cast her in only 76% of games. The foxes, wolves and squirrels came out much the same under either commander; the raccoons dropped from 24% to 19% under Muerra.',
			'The frogs fell back. Their lift took them from 15% to 21% in round two, among the weaker later adds; against this field the lifted frogs won 12%, last, and Berta did no better.',
			'The two eights in the open question, predicted from one strength fitted to every list over this round and round two together (the same lists played both, 1,128 games): the eight played here spreads 18 points, from the bears at 33% to the frogs at 16%; with the rabbits in for the frogs it spreads 14 points, from the bears at 32% to the otters at 18%, and six of the eight sit between 22% and 29%. Each single rate is good to about ±7 points.',
			'What building this round found, in the print path itself: the wolves’ second-commander list could no longer be built, because its package brought in Overrun, which had moved into the wolves’ hundred that evening, and the build stopped there, so the diggers’, turtles’, bats’, birds’ and rats’ second-commander lists were not built either. And the cats’ second-commander package put Ajani, Caller of the Pride, a planeswalker, into the hundred. Both are fixed since: on the morning of 1 December I chose Return of the Wildspeaker for Overrun in the wolves’ Tolsimir package and Mirari’s Wake for Ajani in the cats’ Okinec package, and all sixteen second-commander lists build again. No printed hundred changed.'
		],
		next: [
			'Which eight print first is my open question, with three options; the summary at the top of the data page sets them out. Nothing in the print path has changed for it yet.'
		],
		names: { 'frogs-up': 'lifted list', 'otters-up': 'lifted list', 'fox-down': 'toned-down list' }
	},

	pool1: {
		title: 'The candidates for the first eight',
		when: '1 December 2026, 12:39am to 3:33am PT',
		for: 'Round two of the night: only the decks that could print first, the strongest toned down and the weakest lifted.',
		why: [
			'About 11pm on 30 November, with the sixteen still playing, I changed what the night was for: “if there are dominate decks (especially birds/bats) remove them from the pool in later runs, the first goal is to find 8 to print, not to perfectly balance all of them, that comes later”. So this round looked for eight decks that are even with each other, not for sixteen.',
			'The rules for rebuilding a deck that night: a deck is rebuilt when its rate is outside 20% to 30%, and the rest stay as they print. A deck too strong loses generic power that is not its animal (fast mana, finishers, card draw) for basic lands or weaker animal cards that already print for it. A deck too weak takes power from its own sideboard and from anywhere else in Magic. I had asked for that at 8:45pm: “will the new decks just pull from sideboards or will you look for better cards elsewhere? i would prefer the latter”, and then “obviously do both, but if it really needs a lift it might need stronger cards / more magic staples”. About one swap for each point from 25%, at most twelve. Nothing the printing reads was changed.'
		],
		played: [
			'Out: the bats, at 34% in the sixteen, the dominant later add I had named. The diggers sat out too: a later add, on its older list, at 14%, which would have needed a lift twice its strength, and eight could be found without it.',
			'Toned down, since their pictures are done and they stay candidates: the cats and the foxes. Lifted: the frogs and the otters, with Magic staples as well as sideboard cards; every card new to them would need a picture. The rest as they print now, the squirrels with Thornvault Forager and the wolves with Overrun. Thornvault Forager searches a library, which the lists otherwise avoid; it was let through because I chose it knowing that.'
		],
		showed: [
			'The foxes’ tone-down worked: 35% as printed in the sixteen, 27% toned down here. Both lifts moved their decks up: the frogs from 15% to 21%, the otters from 12% to 19%.',
			'The cats’ tone-down did not: 46% (38 to 54%), higher than before. Reading the games showed why. The cards it took out barely mattered: Sol Ring was cast in 17% of games, Felidar Retreat in 15%, Return of the Wildspeaker in 9%, and Gavony Township’s ability was never used. The two cats it put in did not carry games either: Bast was cast in 23% of games and won 43% of those. The cats win through Arahbo, Roar of the World with a deck of cats: he was cast in 98% of games, and the cats won 46% of those and 33% of the rest. A fix has to thin the cats or slow Arahbo, which is balancing for later.',
			'The birds are now dominant, at 37% (29 to 44%), as I expected. At the bottom, the turtles won 10% and the rats 16%.'
		],
		next: [
			'The cats and the birds left the pool, and round three played the eight that kept the most decks whose pictures are done.'
		],
		names: { 'frogs-up': 'lifted list', 'otters-up': 'lifted list', 'birds-art': 'its settled side list', 'rats-art': 'its settled side list' }
	},

	sixteen1: {
		title: 'All sixteen, as they print',
		when: '30 November 2026, 8:37pm to 12:39am PT',
		for: 'Every Burrow deck as it prints, the eight and the eight later adds, in one league, read at 150 games a list.',
		why: [
			'On the evening of 30 November I asked: “once eight 4 finishes, run a bigger one with all the new decks also. before you do that, look at the other runs and see how long it took to get a decent idea of where the decks were”. With it came leave to rebuild decks and rerun leagues until 9am.',
			'So first the four longest earlier leagues were replayed game by game, and every list’s running win rate was compared with where its league ended. The ranges are across those four leagues:',
			{
				table: {
					head: ['Games a list', 'Worst list, points from its end rate', 'Mean, points', 'Rank order against the end'],
					rows: [
						['50', '9 to 18', '4 to 6', '0.66 to 0.90'],
						['100', '7 to 11', '3 to 4', '0.75 to 0.91'],
						['150', '4 to 7', '2 to 3', '0.86 to 0.94'],
						['200', '3 to 6', '1 to 2', '0.96 to 0.99']
					]
				}
			},
			'By 150 games a list the order of the decks has settled, and no deck is far from where it ends up. A single rate is then good to about ±7 points (±6 at 200, ±5 at 300). The later adds’ first leagues, 36 to 60 games each, were too short to place them: at that size their numbers are good to about ±13. So the night’s rule was to read a round at 150 games a list: with sixteen lists, about 600 games. (The last column is a rank correlation, where 1 is the same order.)'
		],
		played: [
			'The eight as they print, and the eight later adds: the wolves, lizards, rabbits, turtles and diggers, and the bats, birds and rats, from their settled side lists. Four of the eight had changed by one card since eight4, each losing a planeswalker or Hammer of Nazahn.',
			'Four lists changed while it was starting, and play here as they were: the wolves still had Arlinn, Voice of the Pack (Overrun took his place), the squirrels The Unbeatable Squirrel Girl (Thornvault Forager took hers), the diggers an older list, six cards from their settled hundred, and the bats one card from their later list.'
		],
		showed: [
			'Too strong: the cats at 38%, the foxes at 35% and the bats at 34%. Too weak: the frogs at 15%, the diggers at 14% on their older list, and the otters at 12%. The ten in between ran from 19% to 31%.',
			'One strength fitted to every list from its tables (a list’s chance to win a table is its strength over the table’s total) gives these rates back within a point, so it was used to size the next round. Without the top three, the bears, birds and mice would sit near 31% and the turtles near 18%; the frogs would need about 1.6 times their strength to reach 25%, and the otters and diggers about twice theirs.'
		],
		next: ['Round two played only the candidates for the first eight, the strongest toned down and the weakest lifted.'],
		names: {
			'diggers-art': 'an older list',
			'bats-art': 'its settled side list',
			'birds-art': 'its settled side list',
			'rats-art': 'its settled side list'
		}
	},

	lift1: {
		title: 'The weak six, lifted',
		when: '27 November 2026, from 7:15pm PT, to the morning of the 28th',
		for: 'Each of the six weak decks on a stronger list, beside its all-animal list, to see which lifts worked.',
		why: [
			'On the evening of 27 November I changed course: every deck on its full, all-animal list, and “work on bringing up the weaker decks rather than matching everything to alela”, my own faeries deck. A short first look named six weak decks: the raccoons, foxes, mice, squirrels, bears and rats.'
		],
		played: [
			'Sixteen lists: ten decks on their all-animal lists, my faeries among them, and a stronger list for each weak one. The computer could not yet play the frogs, otters or circus. The mice, squirrels, bears and rats kept every animal, trading spells that need timing for lords, team bonuses and card draw. The raccoons’ and foxes’ stronger lists gave up animals: 12 raccoons, to put back the furniture Bello brings to life, and 11 foxes, to put back card-drawing creatures and Auras.'
		],
		showed: [
			'The two lifts that gave up animals did the most: the raccoons went from 21% to 38%, the foxes from 12% to 28%. The bears’ lift helped, 19% to 25%. The squirrels (21% to 25%) and mice (20% to 22%) moved too little to tell from chance, and the rats fell, 18% to 14%.',
			'The birds won 40%, the bats 37%, my faeries 33%. With twelve of the sixteen lists from weak decks, the gap between a deck’s two lists is what counts here, not the rates themselves.'
		],
		next: [
			'The second run started that morning. These numbers were on the table when I cut four decks on 28 November: the circus and the rats that morning, the bats and the birds that afternoon.'
		],
		names: { 'bello-up': 'stronger list, 12 fewer raccoons', 'fox-up': 'stronger list, 11 fewer foxes' }
	},

	lift2: {
		title: 'The lifts that worked, and new tries',
		when: '28 November 2026, 6:26am to 4:51pm PT',
		for: 'The lifts that worked now playing as their decks, and new tries for the decks still behind, each read against its source.',
		why: [
			'Could the raccoons and foxes keep their lift with every animal back? Was the squirrels’ gain real? Could anything help the mice and rats? While it ran I set a rule: a deck keeps every animal if that costs 5 points or less, “but we’ll look at each of them more in depth once the run comes back in.”'
		],
		played: [
			'Sixteen lists. The raccoons, foxes and bears played on their stronger lists. New beside them: an every-raccoon list and an every-fox list; the mice with five Swords and Embercleave for six combat tricks the computer times badly; the rats with card draw; and the rats’ starting list, from before the theme, as a ceiling. The squirrels’ lift played again.'
		],
		showed: [
			'The squirrels’ lift held, 16% to 25%. The every-raccoon list matched the stronger one at 39%; the every-fox list fell behind, 26% to 21%. The mice with swords went from 18% to 23%. Neither new rats list beat the plain rats’ 14% clearly, and the rats had been cut that morning anyway.',
			'A closer read found a third of the games seated two versions of one deck. Away from their twin, the swords gained the mice only 2 points, and a raccoon deck at the table cost the foxes, squirrels and mice 7 to 9 points each.'
		],
		next: [
			'A league of the eight alone started at 5:00pm; I paused it after 12 games to look closer at these results. Twins were then kept apart, and it started again that evening as eight2. I also had the three missing swords added to the mice’s sideboard.'
		],
		liftNotes: { 'mice-swords': 'A closer read found most of this came from beating the plain mice at the same table; against other decks the gain was 2 points, not shown.' },
		names: { 'bello-up': 'stronger list from the first run', 'fox-up': 'stronger list from the first run', 'bears-up': 'stronger list from the first run', 'rats-start': 'starting list, from before the theme' }
	},

	eight2: {
		title: 'The eight on their own',
		when: '28 November 2026, 5:45pm to about 11:50pm PT',
		for: 'The eight as they printed on 28 November and the open candidate lists, with no cut decks and no twins at a table.',
		why: [
			'The first two runs shared the table with cut decks and my faeries, and often seated two versions of one deck. This was a league of only the eight and their candidate lists, redrawn after a first try so no table holds two versions of a deck.',
			'It was the first run with the frogs and otters. The computer would not cast the frogs’ commander, Clement, so they played with a stand-in who lacks his return trigger: a floor for the frogs.'
		],
		played: [
			'Fourteen lists: the eight as they printed then, except the foxes, who played their old all-fox list as the base for the list I had chosen for them (every fox kept, three Aura-drawing creatures and five Auras in). The candidates: the every-raccoon list, the mice with swords, the squirrels’ stronger list, my foxes’ list and the every-fox list, and the frogs for the computer, with the six spells it cannot use traded for plain cards.'
		],
		showed: [
			'The every-raccoon list ran away with it: 49%, against 29% for the printed raccoons. My foxes’ list did its job, 16% to 28%, and the every-fox list was level with it at 29%. The mice with swords (25% against 24%) and the squirrels’ stronger list (27% both) showed nothing. The frogs cast the stand-in in almost every game and won 6%, or 12% on the computer’s list; the otters won 15%.'
		],
		next: [
			'Late that night the art pass changed every printed list but the cats’, so eight3 replaced this league. The every-raccoon list was left out of it: it made the strongest deck stronger, and two of its cards had been cut.'
		],
		names: { fox: 'old all-fox list, not what printed', 'fox-keep': 'the list I chose: every fox kept', 'bears-up': 'as it printed then', bello: 'as it printed then', mice: 'as it printed then', cats: 'as it printed then', otters: 'as it printed then' }
	},

	eight3: {
		title: 'The eight on the cards they print',
		when: '11:53pm PT on 28 November to 10:09am PT on 29 November 2026',
		for: 'The eight on the cards they print after the art pass, with three candidate lists rebuilt from printed cards.',
		why: [
			'The art pass on 28 November changed which cards print for nearly every deck, so the league running that night measured lists that no longer existed. Just before midnight I asked: “can you rerun the league with the current cards and only used cards with approved art?”'
		],
		played: [
			'Eleven lists, every card one that prints for its deck: the eight as they print, plus the squirrels’ stronger list (Bloodroot Apothecary for Jaheira, cut for her art), the mice with swords, and the frogs for the computer. The frogs still had the stand-in Clement.'
		],
		showed: [
			'Six of the eight sat close together: the bears 31%, squirrels 30%, cats 29%, foxes 28%, mice 27% and raccoons 25%. Without the cut decks at the table, the raccoons were no longer the outlier. The otters won 16% and the frogs 10%, a floor with the stand-in.',
			'The mice with swords beat the printed mice, 32% to 27%, the one candidate to clear the noise, only just. The squirrels’ stronger list (33% against 30%) and the frogs’ computer list (13% against 10%) did not. The otters seldom went out first but seldom won.'
		],
		next: [
			'I asked whether the computer could play the real Clement; Forge was patched so it would, and clement1 tested it. I made the mice’s sleeve the list with swords and kept the squirrels as they print. eight4 played the same lists with the real Clement.'
		],
		names: { 'squirrels-up': 'stronger list, on printed cards' }
	},

	clement1: {
		title: 'Teaching the computer Clement',
		when: 'Morning of 29 November 2026',
		for: 'A short test: once Forge was patched, would the computer cast the frogs’ real commander, Clement, and use his return trigger?',
		why: [
			'The computer would not cast the real Clement, the Worrywort. It read his enter trigger, which returns one of its own creatures to hand, as a reason not to cast him at all, so the frogs had been playing with a stand-in who lacks the trigger. After eight3 I asked whether the computer could be made to play the real one. Forge was patched to cast him and to use the trigger: to save a creature about to die, or to replay a cheap one whose own enter trigger it can use again.'
		],
		played: [
			'The frogs as they print, with the real Clement, in every pod, against three of the stronger decks: the cats, foxes and bears. 57 games.'
		],
		showed: [
			'It works. The computer cast Clement in 55 of the 57 games, and his trigger returned a creature 72 times, most often Sunshower Druid, Reclamation Sage and Bellowing Crier; 67 of those were cast again later. The frogs won 4% of these games, but four lists and a few dozen games against a narrow field say little about the frogs.'
		],
		next: [
			'The real Clement went into the next full league, eight4, with nothing else changed, so any move in the frogs from eight3 would be his.'
		],
		names: {  }
	},

	eight4: {
		title: 'The real Clement, and the otters’ first lift',
		when: '30 November 2026, 10:15am to about 8:35pm PT',
		for: 'The eight as they print, now with the real Clement, plus a first stronger list for the otters.',
		why: [
			'Two things to measure. With the real Clement in Forge and nothing else changed, any move in the frogs would be his. And no stronger list had ever been tried for the otters. Asked about the league, I answered with a question, “what about the otters?”, and then chose the longer run: “twelve lists, ten hours”.'
		],
		played: [
			'eight3’s eleven lists unchanged, plus the otters with four card-draw cards from their sideboard (Rhystic Study, Archmage Emeritus, Goblin Electromancer and Talrand) in place of four plain spells, every otter kept.'
		],
		showed: [
			'The real Clement changed little. The computer cast him in 884 of the frogs’ 909 games and his trigger returned a creature 1,650 times, yet the printed frogs still won 10%, last again. The otters’ card-draw list won 16%, the printed otters 18%. A check halfway found the otters dealt about 36 combat damage a game to players, against the bears’ 111 and the cats’ 70: they live long but cannot finish.',
			'The cats led at 37%. The mice with swords won 32% to the older mice’s 28%, the squirrels’ stronger list 33% to 31%; neither gap cleared the noise.'
		],
		next: [
			'otters1 tried cards that close games for the otters, on a second machine while this league played. When eight4 ended, the overnight leagues of all sixteen decks began, with sixteen1.'
		],
		names: { 'mice-art': 'before the swords went in', 'mice-swords': 'with swords, the sleeve from 29 November', 'otters-up': 'with four card-draw cards' }
	},

	otters1: {
		title: 'Can the otters close?',
		when: '4:23pm PT on 30 November to 8:09am PT on 1 December 2026',
		for: 'Can the otters close games? The printed otters against two lists with cards that finish, among the seven other decks.',
		why: [
			'In eight4 the otters lived long and won little. They triggered prowess well enough but dealt about 36 combat damage a game to players, where beating three opponents takes 120, and card draw had not helped. I asked what cards would help them close, and for the test to run on a second machine while eight4 played on.'
		],
		played: [
			'Ten lists, one otters list at each table: the seven other decks as they print, and three otters lists. The printed otters; the otters with Cyclonic Rift and Valley Flamecaller, which adds 1 to each otter’s damage; and that list plus Harmonic Prodigy, Guttersnipe and Veyran, Voice of Duality. Every otter stayed.'
		],
		showed: [
			'That machine restarted twice, and a relaunch wrote over the logs of the first 216 games, so these standings read 909 of its 1,125 games. Neither list helped: the printed otters won 15%, with Rift and Flamecaller 17%, with all five 15%. Their damage hardly moved, 34 to 40 a game with pingers and Guttersnipe. The computer cast Cyclonic Rift 152 times and never overloaded it. The cats won 44%.'
		],
		next: [
			'I left the call open, “take your pick on the otters”, and the pick was no change: the otters stay as they print. The overnight leagues later played a bigger lift for the otters, as a candidate list, not as their sleeve.'
		],
		names: { 'mice-swords': 'with swords, as it printed then' }
	},

	side1: {
		title: 'A first look at the wolves, rabbits and lizards',
		when: '30 November 2026, early afternoon PT',
		for: 'A first look at three new decks, the wolves, rabbits and lizards, against the eight as they printed.',
		why: [
			'On 30 November I asked: “could we do wolves? or any other side decks we could add for later use?” A study of every animal that could carry a deck ranked the wolves first, then the rabbits and the lizards, and a first list was written for each. This short league was part of the study.'
		],
		played: [
			'The three first lists, the wolves under Voja, Jaws of the Conclave, the rabbits under Finneas, Ace Archer, and the lizards under Gev, Scaled Scorch, against the eight decks as they printed then. 114 games, about 40 for each new deck.'
		],
		showed: [
			'The wolves won 33%, the rabbits 24% and the lizards 23%. At about 40 games a list a rate is good to about ±13 points, so none of the three could be told from an even 25%. The wolves’ three colours did not hold them back: Voja was cast in almost every game. The rabbits went out first in 43% of their games.'
		],
		next: [
			'That afternoon I asked for all three to be built out: “build all of them”. Each got a settled list, its pictures and a league of its own: side-wolves1, side-lizards1 and side-rabbits1.'
		],
		names: { wolves: 'first list', rabbits: 'first list', lizards: 'first list' }
	},

	'side-wolves1': {
		title: 'The wolves, settled',
		when: '30 November 2026, afternoon, to about 4:25pm PT',
		for: 'The wolves’ settled hundred, after its picture pass, against the eight as they printed.',
		why: [
			'After the first look in side1 I asked for the wolves to be built out. Eleven cards of the first list changed: out went a card about werewolves transforming, fiddly ones and wolves with no calm painting, for plainer wolves such as Tundra Wolves and Lone Wolf. A changed list needed its own league.'
		],
		played: [
			'The settled wolves against the eight as they printed. 102 games, 48 of them for the wolves, before the cloud machine restarted and ended the league early.'
		],
		showed: [
			'The wolves won 21%, against 33% for the first list in side1. At this size both are good to about ±13 points, so the drop may be chance. The cats led at 36%.'
		],
		next: [
			'The wolves were wired into the print path that evening as a later add: “the rabbits lizards and wolves should be listed as later adds, not part of the core 8 yet”. Later that night Overrun went into their list, and they played again in the overnight leagues.'
		],
		names: { wolves: 'settled hundred, before Overrun went in' }
	},

	'side-lizards1': {
		title: 'The lizards, nearly settled',
		when: '30 November 2026, late afternoon, to about 4:55pm PT',
		for: 'The lizards’ settled list, after its picture pass, against the eight as they printed.',
		why: [
			'Built out on the same word as the wolves. The first list changed by about twenty cards: three lizard soldiers kept with pasted lizard paintings and three cut for animal lizards, grim dual lands traded for basics, and several spells swapped for ones whose pictures fit.'
		],
		played: [
			'The lizards’ list two swaps before it settled, with Haunted Ridge and Take Out the Trash still in, against the eight as they printed. 135 games, 60 for the lizards.'
		],
		showed: [
			'The lizards won 20%, against 23% for the first list in side1. Both are good to about ±13 points at this size, so the settled list is no weaker by any amount these games can show. Gev was cast in almost every game. The cats led at 38%.'
		],
		next: [
			'The lizards were wired into the print path that evening as a later add, beside the wolves and rabbits, and played next in the overnight leagues.'
		],
		names: { lizards: 'two swaps before it settled' }
	},

	'side-rabbits1': {
		title: 'The rabbits, settled',
		when: '30 November 2026, late afternoon, to about 5:05pm PT',
		for: 'The rabbits’ settled hundred, after its picture pass, against the eight as they printed.',
		why: [
			'Built out on the same word. In side1 the rabbits went out first in 43% of their games. A second league of the first list, read game by game, showed why: the computer attacked them from every side at once, and board wipes had little to do with it. So the settled list took life and early blockers, not more protection: Lifecreed Duo in for Make a Stand, and the seven-mana Collective Blessing out, among nine changes.'
		],
		played: [
			'The settled rabbits against the eight as they printed. 81 games, 36 for the rabbits.'
		],
		showed: [
			'The rabbits won 14% and went out first in 42% of their games. That is lower than the first list’s 24% in side1, but at 36 games it is good to about ±13 points: a lean, not a finding. If it holds, it fits the changes, which took out the first list’s three strongest spells for plainer cards.'
		],
		next: [
			'I took all the picture proposals, and the rabbits were wired in that evening as a later add. If a longer league confirms them low, the first fix is in their sideboard: Season of Gathering back in.'
		],
		names: { rabbits: 'settled hundred' }
	},

	side2: {
		title: 'A first look at the diggers and turtles',
		when: '30 November 2026, about 4:00 to 5:20pm PT',
		for: 'A first look at two more new decks, the diggers and the turtles, against the eight as they printed.',
		why: [
			'After the wolves, rabbits and lizards, I asked what else could carry a deck: dogs, elk, turtles, badgers and moles. Then: “do badgers and turtles”, and “I’m ok with some complexity in this, it just can’t go crazy and has to be explainable in three sentences.” A first list was written for each: the badgers and moles under Hugs, Grisly Guardian, and the turtles under The Pride of Hull Clade.'
		],
		played: [
			'The two first lists against the eight as they printed. 114 games, 45 for each new deck. The cloud machine restarted as the league ended, but the record was already whole.'
		],
		showed: [
			'The diggers won 24% and the turtles 20%; at 45 games each, both are good to about ±13 points. The computer cast the turtles’ commander in nearly every game but used its card-drawing ability in only one game of 45, so their 20% is the deck without its engine. The diggers went out first in 40% of their games, like a deck that builds on its own turn and blocks little.'
		],
		next: [
			'I asked for both to be built out, and that evening: “turtles and diggers should go in with the wolves lizards and rabbits”. Their next leagues were side-turtles1, side-diggers-first and side-diggers1.'
		],
		names: { diggers: 'first list', turtles: 'first list' }
	},

	'side-turtles1': {
		title: 'The turtles, nearly settled',
		when: '30 November 2026, evening, to about 6:55pm PT',
		for: 'The turtles’ list after its picture pass, two swaps before it settled, against the eight as they printed.',
		why: [
			'Built out after side2. Ten cards changed from the first list, for fitting pictures and plainer rules: in came Horned Turtle, Fortress Crab, Armored Cancrix and a few plain cards. This league played the list before the last two of those swaps, with Blossoming Tortoise and Simic Growth Chamber still in.'
		],
		played: [
			'The turtles, two swaps short of their settled hundred, against the eight as they printed. 81 games, 36 for the turtles.'
		],
		showed: [
			'The turtles won 19% and were rarely first out, 11%: hard to kill, as planned. The computer used the commander a little more this time: it sent creatures 38 times and 12 got through, all in two pods, and the turtles won 4 of those 6 games. The rest of the table came out in an odd order, the cats at 47% and the frogs at 3%, which is what 36 games a list can do.'
		],
		next: [
			'I looked through the picture proposals and said “wire it in now”; the turtles became the fourth later add that evening.'
		],
		names: { turtles: 'two swaps before it settled' }
	},

	'side-diggers-first': {
		title: 'The diggers’ first settled list',
		when: '30 November 2026, evening, to about 7:05pm PT',
		for: 'The diggers’ first settled list, every picture fitting, against the eight as they printed.',
		why: [
			'Built out after side2. The first settled list made every picture fit, but to do it traded six strong cards of the first list, Omnath, Multani, Courser of Kruphix, Bristly Bill, Garruk’s Uprising and Seer’s Sundial, for plain animals with fitting paintings.'
		],
		played: [
			'That list against the eight as they printed. 117 games, 51 for the diggers.'
		],
		showed: [
			'The diggers won 14%, one game in seven, against 24% for the first list in side2. At this size that is good to about ±13 points, but it pointed one way: the list had given up too much.'
		],
		next: [
			'The six went back in with pasted pictures, and that list played next as side-diggers1, the settled hundred.'
		],
		names: { diggers: 'first settled list' }
	},

	'side-diggers1': {
		title: 'The diggers, settled',
		when: '30 November 2026, evening, to about 8:25pm PT',
		for: 'The diggers’ settled hundred, with six strong cards put back, against the eight as they printed.',
		why: [
			'The first settled list won one game in seven in side-diggers-first. Six of the first list’s strong cards went back in, each with a pasted picture: Omnath, Multani, Courser of Kruphix, Bristly Bill, Garruk’s Uprising and Seer’s Sundial.'
		],
		played: [
			'The settled hundred against the eight as they printed. 117 games, 51 for the diggers.'
		],
		showed: [
			'The diggers won 22% and went out first in 39% of their games. The games they went out first in show every deck knocking them out in turn, between rounds 5 and 12, and not for want of blockers: they spend their own turns building and are the softest board at the table. The computer cast Hugs in almost every game but rarely played two lands in a turn, which a person holding lands back for him would.'
		],
		next: [
			'I took the pictures, and the diggers were wired in that night as the fifth later add. With all five, the later adds came to more cards than one printing order holds, so I trimmed their sideboards to fit one.'
		],
		names: { diggers: 'settled hundred' }
	}
};
