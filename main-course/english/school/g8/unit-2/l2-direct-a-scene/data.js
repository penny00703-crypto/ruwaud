const LESSON = {
  "n": 7,
  "slug": "l2-direct-a-scene",
  "skill": "Speaking",
  "title": "Direct a Scene",
  "goal": "Describe a shot, correct a mistaken description and give clear directions on set.",
  "cover": "set",
  "pages": [
    {
      "title": "Describe the shot",
      "photo": "street",
      "prompt": "Tell your teacher one action you can see. Start with “They’re…” or “He’s…”.",
      "ar": "صِف فعلًا تراه في الصورة."
    },
    {
      "title": "Build an action happening now",
      "lines": [
        [
          "One actor: He is running. / He isn’t running."
        ],
        [
          "Two actors: They are filming. / They aren’t filming."
        ],
        [
          "What are they making? They’re making a documentary.",
          "what"
        ]
      ]
    },
    {
      "title": "Ask and correct a guess",
      "lines": [
        [
          "You ask: Is the actor reading?"
        ],
        [
          "Reply: No, he isn’t. He’s looking for a clue."
        ],
        [
          "Swap roles. Change the action and ask again."
        ]
      ]
    },
    {
      "title": "Interview someone on set",
      "photo": "set",
      "prompt": "Your teacher is the director. Ask what they are making and where they are filming.",
      "ar": "اسأل المخرج عمّا يصوّرونه وأين يجري التصوير."
    },
    {
      "title": "Swap roles · Give an update",
      "prompt": "You’re filming a science documentary in a studio. The camera operator is setting up. Answer your teacher’s questions.",
      "ar": "أجب بصفتك المخرج: وثائقي علمي، في الاستوديو، ومشغّل الكاميرا يجهّزها.",
      "help": "We’re making a science documentary. We’re filming in a studio. The camera operator is setting up.",
      "again": "Change the setting to a park and the action to checking the sound."
    },
    {
      "title": "Action or state?",
      "lines": [
        [
          "The soup tastes good. The actor is tasting the soup.",
          "taste"
        ],
        [
          "I like documentaries. / I hear a loud noise."
        ],
        [
          "We’re filming the next scene tomorrow.",
          "tomorrow"
        ],
        [
          "“Tomorrow” makes the plan clear."
        ]
      ]
    },
    {
      "title": "Fix the line before filming",
      "prompt": "Choose a line for an opinion about a film.",
      "options": [
        "I am liking the film.",
        "I like the film.",
        "I liking the film."
      ],
      "key": 1,
      "hint": "Like usually describes a state here, so use the simple present.",
      "retry": "Say what you like, then say what you are watching right now."
    },
    {
      "title": "Give a positive and a negative instruction",
      "lines": [
        [
          "Stand behind the camera. Don’t stand in front of it.",
          "where"
        ],
        [
          "Please wait outside the studio."
        ],
        [
          "Put the bag inside the box. Don’t put it under the table."
        ]
      ]
    },
    {
      "title": "Place the actor in the shot",
      "map": true,
      "prompt": "Use the set plan. Tell your teacher where to stand and where not to stand.",
      "ar": "استخدم مخطّط موقع التصوير وأعطِ تعليمات بالمكان.",
      "help": "Please stand in front of the camera. Don’t stand behind it.",
      "again": "Your teacher is in front of the camera now. Move them behind it with a new instruction."
    },
    {
      "title": "Adjust a tricky shot",
      "prompt": "Choose two directions from inside, outside, over, under and away. Give a safe instruction for a toy or prop.",
      "ar": "اختر تعبيرين للمكان أو الاتجاه، ووجّه لاعبًا أو حرّك أحد الأشياء.",
      "help": "Put the toy inside the box. Move the bag away from the camera.",
      "again": "Swap roles. Tell the director where the prop is now."
    },
    {
      "title": "Exit · Film a new scene",
      "prompt": "You’re making a short science video. Say what the crew is doing. Give one instruction and one “don’t” instruction.",
      "ar": "صِف ما يفعله الفريق، ثم أعطِ أمرًا وتعليمات بالنفي.",
      "help": "We’re filming an experiment. Stand behind the desk. Don’t step in front of the camera.",
      "again": "Change who is filming or where they stand and deliver the update again."
    }
  ],
  "review": {
    "intro": "راجع أسئلة المضارع المستمر وتعليمات موقع التصوير.",
    "resources": [
      "what",
      "where",
      "taste",
      "tomorrow"
    ],
    "listen": [
      {
        "id": "where",
        "options": [
          "map-behind",
          "map-front",
          "map-side"
        ],
        "key": 0,
        "hint": "Behind and in front of are opposite positions."
      },
      {
        "id": "tomorrow",
        "options": [
          "time:اليوم",
          "time:غدًا",
          "time:أمس"
        ],
        "key": 1,
        "hint": "The filming is a plan for tomorrow."
      }
    ],
    "oral": [
      [
        "Say what the camera operator is doing now.",
        "The camera operator is setting up the camera."
      ],
      [
        "Tell a person to stand behind a chair and not in front of it.",
        "Stand behind the chair. Don’t stand in front of it."
      ]
    ],
    "read": [
      {
        "prompt": "Two people are filming. Which question matches?",
        "options": [
          "Is they filming?",
          "Are they filming?",
          "Are they film?"
        ],
        "key": 1,
        "hint": "They takes are, followed by filming."
      },
      {
        "prompt": "Which sentence gives a planned action?",
        "options": [
          "We like the film.",
          "We’re filming now.",
          "We’re filming tomorrow."
        ],
        "key": 2,
        "hint": "Tomorrow signals the plan."
      }
    ],
    "write": [
      "Write one action happening now and two clear directions for the crew. Make one negative.",
      "They’re filming. Stand behind the desk. Don’t stand in front of the camera."
    ]
  }
};
const SOUNDS = {"what":"What are they making? They’re making a documentary.","taste":"The soup tastes good. The actor is tasting the soup.","tomorrow":"We’re filming the next scene tomorrow.","where":"Stand behind the camera. Don’t stand in front of it."};