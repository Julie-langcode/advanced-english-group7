/* The lessons on the home page, grouped by module. The current module comes first.
   Lesson status: 'ready' = open (current module) · 'review' = open, earlier module · 'done' = finished, no page · 'soon' = not published yet.
   To publish a new lesson: create its folder in /lessons/, change its status from 'soon' to 'ready'
   and make sure "slug" matches the folder name. */
window.COURSE = {
  book: 'Outcomes Advanced, 2nd edition',
  modules: [
    { id: 2, name: 'Module 2', state: 'current',
      lessons: [
        { n: 3, slug: '03-culture-and-society', status: 'ready',
          title: 'Culture and society', topic: 'Society and culture · challenging stereotypes · listening · essay thesis',
          pages: 'SB pp. 24–27' },
        { n: 4, slug: '04-objects-and-identity', status: 'ready',
          title: 'Objects and identity', topic: 'Cleft sentences · household objects · Foreign objects · a lecture on identity · essay',
          pages: 'SB pp. 27–31, 168–169' },
        { n: 5, slug: '05-describing-people', status: 'ready',
          title: 'Relationships: people', topic: 'Describing people · chunks about character · giving your impression · project launch',
          pages: 'SB pp. 14–17' },
        { n: 6, slug: '06-would', status: 'ready',
          title: 'Relationships and would', topic: 'Kinds of relationships · Toby: mixed messages · would · talking through problems · project consultation',
          pages: 'SB pp. 20–21' },
        { n: 7, slug: '07-mini-project', status: 'done',
          title: 'Project presentations', topic: 'Relationships projects · presentations and questions',
          pages: 'Unit 2' },
        { n: 8, slug: '08-reading-lonely-connected', status: 'ready',
          title: 'Reading: Lonely and connected', topic: 'Extra reading · a real article on friendship and loneliness · chunks · critical reading',
          pages: 'KU News, Nov 2025' },
        { n: 9, slug: '09-conflict-arguments', status: 'ready',
          title: 'Conflict: clear the air', topic: 'Arguments and discussions · two arguments (Audio 17) · defending and excusing · wish and if only',
          pages: 'SB pp. 50–53' }, 
         { n: 10, title: 'Into the Cloud', topic: 'Science · TED talk by Uri Alon', pages: 'TED video', status: 'ready', slug: 'into-the-cloud' }
      ] },
    { id: 1, name: 'Module 1', state: 'completed', meta: 'Lessons stay open for review',
      lessons: [
        { n: 1, slug: '01-cities', status: 'review',
          title: 'Cities', topic: 'Getting to know each other · describing cities · emphasising and exaggerating',
          pages: 'SB pp. 6–9 · WB pp. 4, 6' },
        { n: 2, slug: '02-urban-renewal', status: 'review',
          title: 'Urban renewal', topic: 'How cities change · recovery and change · perfect forms · pitch for Oldbury',
          pages: 'SB pp. 10–11, 166 · WB pp. 6–8' },
        { n: '✓', status: 'done',
          title: 'Module 1 test', topic: 'Listening, vocabulary, grammar, reading and writing · Cities and Urban renewal',
          pages: 'Unit 1' }
      ] }
  ]
};
/* Flat list of lesson pages for the "previous / next lesson" buttons inside lessons. */
window.COURSE.lessons = window.COURSE.modules.reduce(function (a, m) { return a.concat(m.lessons); }, [])
  .filter(function (l) { return typeof l.n === 'number'; }).sort(function (a, b) { return a.n - b.n; });
