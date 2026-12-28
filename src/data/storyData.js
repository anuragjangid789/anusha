import img1 from '../assets/1.webp';
import img2 from '../assets/2.webp';
import img3 from '../assets/3.webp';
import img4 from '../assets/4.webp';

export const STORY_DATA = {
  partnerName: 'My Love',
  hero: {
    badge: 'Our Little Love Story',
    line1: 'HAPPY',
    line2: 'ANNIVERSARY',
    line3: 'MY LOVE',
    subtitle: 'A tiny digital scrapbook made with all my heart — tap the bears for a squeeze!',
    ctaHint: 'Tap Next to begin with music ♪',
    whispers: [
      'I love you so much! 💖',
      'Best cuddle buddy ever 🧸',
      'Forever & always ✨',
      'My favorite person 💕',
    ],
    // Uses the Bubu & Dudu hugging sticker GIF on the home screen
    customImageUrl: '/images/bubu-dudu-home.gif',
  },
  timeline: {
    heading: 'Our Little Story',
    subtitle: 'Scroll slowly through the moments that made us, us.',
    milestones: [
      {
        id: 'first-meet',
        tag: 'Chapter 01',
        title: 'First Meet',
        date: 'The Beginning',
        caption: 'One nervous smile, a warm drink, and somehow I already knew you were special.',
        image: img1,
        tiltDeg: -3,
        sticker: '✨',
      },
      {
        id: 'first-date',
        tag: 'Chapter 02',
        title: 'First Date',
        date: 'Hours Like Minutes',
        caption: 'We talked past closing time under fairy lights and forgot to check our phones once.',
        image: img2,
        tiltDeg: 3,
        sticker: '🌸',
      },
      {
        id: 'favorite-trip',
        tag: 'Chapter 03',
        title: 'Favorite Trip',
        date: 'Golden Hour',
        caption: 'Getting slightly lost, singing off-key, and watching the sunset paint the sky pink.',
        image: img3,
        tiltDeg: -3,
        sticker: '🌅',
      },
      {
        id: 'today',
        tag: 'Chapter 04',
        title: 'Today & Always',
        date: 'Right Now',
        caption: 'Still my favorite person to wake up to, hug tightly, and dream about tomorrow with.',
        image: img4,
        tiltDeg: -2,
        sticker: '💖',
      },
    ],
  },
  reasons: {
    heading: 'Reasons I Love You',
    subtitle: 'Tap each card to flip and unlock a little note.',
    items: [
      {
        id: 'r1',
        number: '01',
        emoji: '🌷',
        prompt: 'Tap to peek',
        title: 'Your Laugh',
        note: 'The way your whole face lights up when something catches you off guard makes my whole day.',
        tenorPostId: '3441161338359576383',
      },
      {
        id: 'r2',
        number: '02',
        emoji: '🧸',
        prompt: 'Tap to peek',
        title: 'Your Warm Hugs',
        note: 'Five seconds in your arms resets every stressful thing in my head instantly.',
        tenorPostId: '4808275869409464176',
      },
      {
        id: 'r3',
        number: '03',
        emoji: '🌙',
        prompt: 'Tap to peek',
        title: 'Late-Night Talks',
        note: 'Even tired at 1 AM, talking about anything and everything with you never gets old.',
        tenorPostId: '10548293231528613672',
      },
      {
        id: 'r4',
        number: '04',
        emoji: '🍓',
        prompt: 'Tap to peek',
        title: 'Tiny Kindnesses',
        note: 'You always notice the little details—saving the last bite, checking I got home safe.',
        tenorPostId: '16192885529899446957',
      },
      {
        id: 'r5',
        number: '05',
        emoji: '🎀',
        prompt: 'Tap to peek',
        title: 'Our Madness',
        note: 'I love that we can be completely goofy together without ever pretending.',
        tenorPostId: '911092452820323616',
      },
      {
        id: 'r6',
        number: '06',
        emoji: '💫',
        prompt: 'Tap to peek',
        title: 'Your Love',
        note: 'You cheer for me at my best and hold my hand steady through every rough patch.',
        tenorPostId: '10439168562341290579',
      },
    ],
  },
  loveLetter: {
    heading: 'A Letter For You',
    greeting: 'Dearest Love,',
    lines: [
      'Happy anniversary to the person who makes ordinary Tuesdays feel like tiny celebrations.',
      'Looking back at every photo, every sleepy morning text, and every silly detour we took together—I still catch myself smiling like day one.',
      'Thank you for your patience, your softness, and the way you make life feel lighter just by being in the room.',
      'If I had to do it all over again, I would still walk up to you, still stay too late on our first date, and still choose you in a heartbeat.',
      'No matter how many days tick by on that counter, my favorite place will always be right next to you.',
    ],
    signature: 'All my love, always,',
    signerName: 'Yours Forever',
    dateLabel: 'December 28, 2026',
  },
  finale: {
    heading: 'Here’s To Us!',
    message:
      'Thank you for every laugh, every hug, and every memory we’ve built so far. The best chapters are still ahead of us.',
    tenorPostId: '4427770176429036027',
    customImageUrl: '',
  },
  audio: {
    // Optional path or URL to an MP3/audio file (e.g. "/audio/our-song.mp3").
    // Falls back to a gentle built-in music-box loop when empty.
    customTrackUrl: '',
    trackLabel: 'Our Song',
  },
};
