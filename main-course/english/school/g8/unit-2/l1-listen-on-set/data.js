const LESSON = {
  "n": 6,
  "slug": "l1-listen-on-set",
  "skill": "Listening",
  "title": "Who Is Speaking on Set?",
  "goal": "Identify who is speaking from a clue in the dialogue and explain your choice.",
  "cover": "set",
  "pages": [
    {
      "title": "Look around the film set",
      "photo": "street",
      "prompt": "Point to two people doing different jobs. What are they doing?",
      "ar": "أشر إلى شخصين يعملان في موقع التصوير. ماذا يفعلان؟"
    },
    {
      "title": "director",
      "ipa": "/dəˈrek.tɚ/",
      "ar": "مخرج",
      "word": "director",
      "example": "The director is talking to the camera operator.",
      "photo": "director"
    },
    {
      "title": "camera operator",
      "ipa": "/ˈkæm.rə ˌɑː.pə.reɪ.t̬ɚ/",
      "ar": "مشغّل الكاميرا",
      "word": "operator",
      "example": "The camera operator is holding a camera.",
      "photo": "operator"
    },
    {
      "title": "Listen for approval and correction",
      "lines": [
        [
          "That’s great! Let’s do it again. No, that’s wrong. Don’t look around.",
          "approval"
        ],
        [
          "That’s great. → approval · موافقة"
        ],
        [
          "That’s wrong. → correction · تصحيح"
        ],
        [
          "Say one line as the director. Your teacher responds."
        ]
      ]
    },
    {
      "title": "Hear how a director speaks",
      "sound": "speak-1",
      "prompt": "Who is speaking? Which words tell you the person is directing a scene?",
      "ar": "من المتحدث؟ ما العبارة التي تدلّ على عمله؟",
      "help": "The director. “Keep the camera on the detective” tells the camera operator what to do."
    },
    {
      "title": "Find a different speaker",
      "sound": "speak-2",
      "prompt": "Is this an actor, a basketball player, or a waiter? Give the clue.",
      "ar": "هل المتحدّث ممثّل أم لاعب كرة سلة أم نادل؟ ما الدليل؟",
      "help": "A basketball player. “Pass me the ball” and “near the basket” fit the game."
    },
    {
      "title": "Listen for the speaker’s job",
      "sound": "speak-3",
      "prompt": "Which role fits? Say one phrase that supports your answer.",
      "ar": "حدّد دور المتحدث واذكر عبارة تدعم إجابتك.",
      "help": "The waiter. He offers soup and asks if the customer wants bread."
    },
    {
      "title": "Actor or person watching?",
      "sound": "speak-4",
      "prompt": "On this film set, who is most likely saying this line? What are they trying to find?",
      "ar": "هل هو ممثّل يؤدّي دورًا أم متفرّج؟ ماذا يحاول أن يجد؟",
      "help": "The actor playing a detective. “Looking for a clue” is part of the scene."
    },
    {
      "title": "Notice where the speaker is",
      "sound": "speak-5",
      "prompt": "What is the speaker doing? Use the location and action together.",
      "ar": "ماذا يفعل المتحدث؟ استعمل المكان والفعل معًا.",
      "help": "A bystander is watching the actors from behind the fence."
    },
    {
      "title": "Try another workplace clue",
      "sound": "speak-6",
      "prompt": "Who is more likely speaking: a director or someone painting the set? Why?",
      "ar": "هل المتحدث مخرج أم شخص يطلي الديكور؟ لماذا؟",
      "help": "A painter. “I’m painting the window” names the speaker’s own action."
    },
    {
      "title": "Hear /iː/ and /ɪ/",
      "lines": [
        [
          "Seat, sit. Leave, live. Sheep, ship.",
          "vowels"
        ],
        [
          "/iː/ seat · leave · sheep"
        ],
        [
          "/ɪ/ sit · live · ship"
        ],
        [
          "Say one word from a pair. Your teacher points to the word. Swap."
        ]
      ]
    },
    {
      "title": "Repair a wrong inference",
      "prompt": "“Can you see the actors? I’m watching from behind the fence.” What is the strongest clue?",
      "options": [
        "The word “actors”",
        "The speaker is watching from outside the scene",
        "The question starts with “Can”"
      ],
      "key": 1,
      "hint": "The listener needs the speaker’s action, not just a topic word.",
      "retry": "Say who is speaking and add “because” plus one clue."
    },
    {
      "title": "Exit · Identify a new speaker",
      "sound": "listen-check-1",
      "prompt": "Name the speaker and report the two camera directions.",
      "ar": "سمِّ المتحدّث واذكر توجيهي التصوير.",
      "help": "Director. Keep the camera on the door; wait before filming."
    }
  ],
  "review": {
    "intro": "راجع عبارات التصوير ودلائل التعرّف إلى المتحدث.",
    "resources": [
      "director-ex",
      "operator-ex",
      "vowels"
    ],
    "listen": [
      {
        "id": "listen-check-1",
        "options": [
          "img:director",
          "img:operator",
          "icon:🍽"
        ],
        "key": 0,
        "hint": "The speaker is giving filming instructions."
      },
      {
        "id": "listen-check-2",
        "options": [
          "img:operator",
          "icon:🏀",
          "icon:🍽"
        ],
        "key": 2,
        "hint": "The speaker offers water with a meal."
      }
    ],
    "oral": [
      [
        "Give a reason why someone sounds like a director.",
        "They sound like a director because they tell the crew where to point the camera."
      ],
      [
        "Say seat and sit. Which word has /ɪ/? Say it aloud.",
        "Sit has /ɪ/."
      ]
    ],
    "read": [
      {
        "prompt": "“Pass me the ball!” Who is most likely speaking?",
        "options": [
          "A waiter",
          "A basketball player",
          "A person painting"
        ],
        "key": 1,
        "hint": "A player tells a teammate to pass the ball."
      },
      {
        "prompt": "Which clue suggests someone is in a detective scene?",
        "options": [
          "Would you like some bread?",
          "Pass the ball.",
          "Who left this note? It might be a clue."
        ],
        "key": 2,
        "hint": "The speaker is investigating a clue."
      }
    ],
    "write": [
      "Write a new line that could be spoken by a painter or a director. Underline one word that helps identify the speaker.",
      "“Please paint the wall green.” Underline paint."
    ]
  }
};
const SOUNDS = {"director":"director","director-ex":"The director is talking to the camera operator.","operator":"camera operator","operator-ex":"The camera operator is holding a camera.","approval":"That’s great! Let’s do it again. No, that’s wrong. Don’t look around.","speak-1":"Are we ready to film? Keep the camera on the detective. Let’s do the scene again.","speak-2":"Pass me the ball! I’m standing near the basket.","speak-3":"Here’s your soup. Would you like some bread?","speak-4":"I’m looking for a clue. Who left this note on the table?","speak-5":"Can you see the actors from here? I’m watching from behind the fence.","speak-6":"Can you paint this door blue? I’m painting the window.","vowels":"Seat, sit. Leave, live. Sheep, ship.","listen-check-1":"Keep the camera on the door. Don’t start filming yet.","listen-check-2":"Would you like a glass of water with your meal?"};