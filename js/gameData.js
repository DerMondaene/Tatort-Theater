/**
     * MODULE 1: GAME DATA (5 Categories x 5 Authentic Tokens = 25 Tokens)
     */
    const TOKENS_DATA = {
      categories: [
        { id: 'room', label: 'Zimmer', icon: '🚪' },
        { id: 'actor', label: 'Schauspieler', icon: '🎭' },
        { id: 'staff', label: 'Mitarbeiter', icon: '🕵️' },
        { id: 'weapon', label: 'Tatwaffe', icon: '🗡️' },
        { id: 'time', label: 'Uhrzeit', icon: '🕰️' }
      ],
      items: [
        // 5 Colored Rooms (Garderoben / Zimmer)
        {
          id: 'room_yellow', category: 'room', name: 'Gelbes Zimmer', short: 'Gelb',
          adjDativ: 'im gelben Zimmer', possessiveRoom: 'gelbe Zimmer',
          bgGradient: 'linear-gradient(145deg, #fde047 0%, #eab308 100%)', borderColor: '#fef08a', textColor: '#271a03',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16"/><circle cx="15" cy="12" r="1.3" fill="currentColor"/></svg>'
        },
        {
          id: 'room_blue', category: 'room', name: 'Blaues Zimmer', short: 'Blau',
          adjDativ: 'im blauen Zimmer', possessiveRoom: 'blaue Zimmer',
          bgGradient: 'linear-gradient(145deg, #60a5fa 0%, #2563eb 100%)', borderColor: '#bfdbfe', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16"/><circle cx="15" cy="12" r="1.3" fill="currentColor"/></svg>'
        },
        {
          id: 'room_white', category: 'room', name: 'Weißes Zimmer', short: 'Weiß',
          adjDativ: 'im weißen Zimmer', possessiveRoom: 'weiße Zimmer',
          bgGradient: 'linear-gradient(145deg, #ffffff 0%, #e2e8f0 100%)', borderColor: '#ffffff', textColor: '#1e293b',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16"/><circle cx="15" cy="12" r="1.3" fill="currentColor"/></svg>'
        },
        {
          id: 'room_red', category: 'room', name: 'Rotes Zimmer', short: 'Rot',
          adjDativ: 'im roten Zimmer', possessiveRoom: 'rote Zimmer',
          bgGradient: 'linear-gradient(145deg, #f87171 0%, #dc2626 100%)', borderColor: '#fecaca', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16"/><circle cx="15" cy="12" r="1.3" fill="currentColor"/></svg>'
        },
        {
          id: 'room_green', category: 'room', name: 'Grünes Zimmer', short: 'Grün',
          adjDativ: 'im grünen Zimmer', possessiveRoom: 'grüne Zimmer',
          bgGradient: 'linear-gradient(145deg, #4ade80 0%, #16a34a 100%)', borderColor: '#bbf7d0', textColor: '#052e16',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16"/><circle cx="15" cy="12" r="1.3" fill="currentColor"/></svg>'
        },

        // 5 Actors (Opfer)
        {
          id: 'actor_mary', category: 'actor', name: 'Mary', short: 'Mary', genitive: 'Marys',
          bgGradient: 'linear-gradient(145deg, #f5d0fe 0%, #d946ef 100%)', borderColor: '#fae8ff', textColor: '#2e0536',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="8" r="4"/><path d="M5 20c1.5-4 12.5-4 14 0"/></svg>'
        },
        {
          id: 'actor_joan', category: 'actor', name: 'Joan', short: 'Joan', genitive: 'Joans',
          bgGradient: 'linear-gradient(145deg, #fed7aa 0%, #ea580c 100%)', borderColor: '#ffedd5', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="8" r="4"/><path d="M5 20c1.5-4 12.5-4 14 0"/></svg>'
        },
        {
          id: 'actor_marlon', category: 'actor', name: 'Marlon', short: 'Marlon', genitive: 'Marlons',
          bgGradient: 'linear-gradient(145deg, #bae6fd 0%, #0284c7 100%)', borderColor: '#e0f2fe', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="8" r="4"/><path d="M5 20c1.5-4 12.5-4 14 0"/></svg>'
        },
        {
          id: 'actor_john', category: 'actor', name: 'John', short: 'John', genitive: 'Johns',
          bgGradient: 'linear-gradient(145deg, #c7d2fe 0%, #4f46e5 100%)', borderColor: '#e0e7ff', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="8" r="4"/><path d="M5 20c1.5-4 12.5-4 14 0"/></svg>'
        },
        {
          id: 'actor_claire', category: 'actor', name: 'Claire', short: 'Claire', genitive: 'Claires',
          bgGradient: 'linear-gradient(145deg, #fecdd3 0%, #e11d48 100%)', borderColor: '#ffe4e6', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="8" r="4"/><path d="M5 20c1.5-4 12.5-4 14 0"/></svg>'
        },

        // 5 Theater Staff (Täter)
        {
          id: 'staff_lisa', category: 'staff', name: 'Lisa', short: 'Lisa', role: 'Maskenbildnerin',
          titlePhrase: 'die Maskenbildnerin Lisa', dativPhrase: 'der Maskenbildnerin Lisa',
          bgGradient: 'linear-gradient(145deg, #ddd6fe 0%, #7c3aed 100%)', borderColor: '#ede9fe', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z"/></svg>'
        },
        {
          id: 'staff_tom', category: 'staff', name: 'Tom', short: 'Tom', role: 'Barkeeper',
          titlePhrase: 'der Barkeeper Tom', dativPhrase: 'dem Barkeeper Tom',
          bgGradient: 'linear-gradient(145deg, #fde68a 0%, #b45309 100%)', borderColor: '#fef3c7', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M6 3h12l-6 8v8M8 19h8"/></svg>'
        },
        {
          id: 'staff_sarah', category: 'staff', name: 'Sarah', short: 'Sarah', role: 'Platzanweiserin',
          titlePhrase: 'die Platzanweiserin Sarah', dativPhrase: 'der Platzanweiserin Sarah',
          bgGradient: 'linear-gradient(145deg, #99f6e4 0%, #0d9488 100%)', borderColor: '#ccfbf1', textColor: '#042f2e',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="4" y="6" width="16" height="12" rx="2"/><path d="M9 6v12"/></svg>'
        },
        {
          id: 'staff_david', category: 'staff', name: 'David', short: 'David', role: 'Bühnenarbeiter',
          titlePhrase: 'der Bühnenarbeiter David', dativPhrase: 'dem Bühnenarbeiter David',
          bgGradient: 'linear-gradient(145deg, #cbd5e1 0%, #475569 100%)', borderColor: '#f1f5f9', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'
        },
        {
          id: 'staff_michelle', category: 'staff', name: 'Michelle McCollin', short: 'Michelle', role: 'Regisseurin',
          titlePhrase: 'die Regisseurin Michelle McCollin', dativPhrase: 'der Regisseurin Michelle McCollin',
          bgGradient: 'linear-gradient(145deg, #fbcfe8 0%, #be185d 100%)', borderColor: '#fce7f3', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M3 11l18-5v12L3 13v-2z"/><path d="M7 14v5"/></svg>'
        },

        // 5 Murder Weapons (Tatwaffen)
        {
          id: 'weapon_rope', category: 'weapon', name: 'Seil', short: 'Seil',
          articleNom: 'das Seil', articleAcc: 'das Seil',
          bgGradient: 'linear-gradient(145deg, #e7d3b0 0%, #a17c47 100%)', borderColor: '#f5ebd6', textColor: '#231607',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17c-2-2-2-6 1-8s7-1 8 2-2 6-5 6-5-3-4-6 5-5 8-3"/></svg>'
        },
        {
          id: 'weapon_scissors', category: 'weapon', name: 'Schere', short: 'Schere',
          articleNom: 'die Schere', articleAcc: 'die Schere',
          bgGradient: 'linear-gradient(145deg, #e2e8f0 0%, #64748b 100%)', borderColor: '#f8fafc', textColor: '#0f172a',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/></svg>'
        },
        {
          id: 'weapon_dagger', category: 'weapon', name: 'Dolch', short: 'Dolch',
          articleNom: 'der Dolch', articleAcc: 'den Dolch',
          bgGradient: 'linear-gradient(145deg, #cbd5e1 0%, #334155 100%)', borderColor: '#e2e8f0', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 5L9 15M6 12l6 6M4 20l3-3"/></svg>'
        },
        {
          id: 'weapon_poison', category: 'weapon', name: 'Giftfläschchen', short: 'Gift',
          articleNom: 'das Giftfläschchen', articleAcc: 'das Giftfläschchen',
          bgGradient: 'linear-gradient(145deg, #bef264 0%, #4d7c0f 100%)', borderColor: '#ecfccb', textColor: '#1a2e05',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 3h4v3l3 4v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l3-4V3z"/></svg>'
        },
        {
          id: 'weapon_candlestick', category: 'weapon', name: 'Kerzenleuchter', short: 'Leuchter',
          articleNom: 'der Kerzenleuchter', articleAcc: 'den Kerzenleuchter',
          bgGradient: 'linear-gradient(145deg, #fef08a 0%, #ca8a04 100%)', borderColor: '#fef9c3', textColor: '#271a03',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3c1 1.5 1 3 0 4-1-1-1-2.5 0-4zM12 8v12M8 20h8M9 12h6"/></svg>'
        },

        // 5 Times (Uhrzeiten)
        {
          id: 'time_18', category: 'time', name: '18:00 Uhr', short: '18:00',
          bgGradient: 'linear-gradient(145deg, #fde68a 0%, #d97706 100%)', borderColor: '#fef3c7', textColor: '#271503',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
        },
        {
          id: 'time_21', category: 'time', name: '21:00 Uhr', short: '21:00',
          bgGradient: 'linear-gradient(145deg, #93c5fd 0%, #1d4ed8 100%)', borderColor: '#dbeafe', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l-3 2"/></svg>'
        },
        {
          id: 'time_00', category: 'time', name: '0:00 Uhr', short: '0:00',
          bgGradient: 'linear-gradient(145deg, #64748b 0%, #0f172a 100%)', borderColor: '#cbd5e1', textColor: '#f8fafc',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 6v6"/></svg>'
        },
        {
          id: 'time_03', category: 'time', name: '3:00 Uhr', short: '3:00',
          bgGradient: 'linear-gradient(145deg, #c4b5fd 0%, #5b21b6 100%)', borderColor: '#ede9fe', textColor: '#ffffff',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5h4"/></svg>'
        },
        {
          id: 'time_09', category: 'time', name: '9:00 Uhr', short: '9:00',
          bgGradient: 'linear-gradient(145deg, #a7f3d0 0%, #059669 100%)', borderColor: '#d1fae5', textColor: '#022c22',
          svg: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5H8"/></svg>'
        }
      ]
    };

    const TOKEN_MAP = Object.fromEntries(TOKENS_DATA.items.map(t => [t.id, t]));
    const TOKENS_BY_CAT = {
      room: TOKENS_DATA.items.filter(t => t.category === 'room'),
      actor: TOKENS_DATA.items.filter(t => t.category === 'actor'),
      staff: TOKENS_DATA.items.filter(t => t.category === 'staff'),
      weapon: TOKENS_DATA.items.filter(t => t.category === 'weapon'),
      time: TOKENS_DATA.items.filter(t => t.category === 'time')
    };
