// Screens are addressed by the URL hash, so every screen is a history entry
// and Android's back button walks back through them (@capacitor/app).
//
//   #/               home
//   #/g/<group>      a category and its tracks
//   #/t/<track>      a track and its lessons
//   #/l/<track>/<l>  a lesson
export function parseRoute(hash) {
  const parts = String(hash).replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'g' && parts.length === 2) return { name: 'group', group: parts[1] };
  if (parts[0] === 't' && parts.length === 2) return { name: 'track', track: parts[1] };
  if (parts[0] === 'l' && parts.length === 3) return { name: 'lesson', track: parts[1], lesson: parts[2] };
  return { name: 'home' };
}

export const homeHref = () => '#/';
export const groupHref = (group) => `#/g/${group}`;
export const trackHref = (track) => `#/t/${track}`;
export const lessonHref = (lesson) => `#/l/${lesson.track}/${lesson.slug}`;

// Where the on-screen back arrow goes when there is no screen to go back to,
// for example when the app was opened straight onto a lesson: one level up.
// `groupOf(track)` gives a track's category, or undefined if unknown.
export function parentHref(route, groupOf = () => undefined) {
  if (route.name === 'lesson') return trackHref(route.track);
  if (route.name === 'track') {
    const group = groupOf(route.track);
    return group ? groupHref(group) : homeHref();
  }
  return homeHref();
}

// What a tap on an in-app link does to the history. `trail` is the stack of
// screens from the first one to the current one. A link to a screen already
// on the stack goes back to it ({ back: n }), so "Retour au parcours" does
// not stack the track a second time; anything else goes forward ({ push }).
// { back: 0 } is a link to the current screen: nothing to do.
export function navigation(trail, hash) {
  const at = trail.lastIndexOf(hash);
  if (at !== -1) return { back: trail.length - 1 - at };
  return { push: [...trail, hash] };
}

// The lesson to suggest next: the first one not done, in course order.
// Returns undefined when everything in `lessons` is done.
export function nextLesson(lessons, done) {
  return lessons.find((l) => !done.has(l.key));
}

// The lesson the home screen suggests: carry on with the track of the lesson
// finished last, else the first one not done. `done` keeps the order lessons
// were finished in (see progress.js), so its last key is the latest.
export function resumeLesson(lessons, done) {
  const track = [...done].at(-1)?.split('/')[0];
  return lessons.find((l) => l.track === track && !done.has(l.key)) ?? nextLesson(lessons, done);
}
