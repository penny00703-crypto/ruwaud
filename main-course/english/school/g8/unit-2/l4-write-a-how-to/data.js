const LESSON = {
  "n": 9,
  "slug": "l4-write-a-how-to",
  "skill": "Writing",
  "title": "Write a How-to Script",
  "goal": "Write two supported ideas about learning online, then turn one idea into a clear three-step script.",
  "cover": "laptop",
  "pages": [
    {
      "title": "Pick a real learning problem",
      "photo": "laptop",
      "prompt": "What can you learn online today: a word, a science idea or a practical skill?",
      "ar": "اختر شيئًا تريد تعلّمه عبر الإنترنت اليوم."
    },
    {
      "title": "Connect an idea to an example",
      "lines": [
        [
          "Idea: Students can use tutorials."
        ],
        [
          "Example: For example, they can learn how to fix a bike."
        ],
        [
          "Students can use tutorials. For example, they can learn how to fix a bike.",
          "example"
        ],
        [
          "Use such as or like before examples; use because to give a reason."
        ]
      ]
    },
    {
      "title": "Choose relevant evidence",
      "prompt": "Which example supports “Students can improve their vocabulary online”?",
      "options": [
        "For example, they can look up a new word in an online dictionary.",
        "For example, a film crew has a camera.",
        "For example, students are doing their homework."
      ],
      "key": 0,
      "hint": "A good example shows how the tool helps with vocabulary.",
      "retry": "Give another example of a feature that helps you learn a word."
    },
    {
      "title": "Plan two ideas",
      "prompt": "On paper, draw columns for Use and Example. Add two different uses and one specific example for each.",
      "ar": "ارسم عمودين: الاستخدام والمثال. اكتب استخدامين مختلفين ومثالًا لكلّ واحد.",
      "help": "Use: watch science clips → see a volcano erupt. Use: look up words → check an example sentence.",
      "again": "Swap one example. Does the replacement still show the same use?"
    },
    {
      "title": "Draft and revise your paragraph",
      "prompt": "Write 3–5 sentences on paper. Explain two uses. Link each use to a specific example.",
      "ar": "اكتب من ثلاث إلى خمس جمل. اشرح استخدامين واربط كلّ واحد بمثال محدّد.",
      "help": "The internet helps students learn in different ways. They can watch science clips, such as a video of a volcano. They can also check a word online. For example, an online dictionary shows the word in a sentence.",
      "again": "Underline both links and rewrite one example to make it more specific."
    },
    {
      "title": "Turn one idea into actions",
      "lines": [
        [
          "First, open the dictionary. Next, type the word. Finally, read the example.",
          "steps"
        ],
        [
          "Begin each step with an action: open, type, read."
        ],
        [
          "Keep each instruction short enough to say in one breath."
        ]
      ]
    },
    {
      "title": "Fix the order",
      "prompt": "Which step comes before “Read the example”?",
      "options": [
        "Close the dictionary.",
        "Type the word in the search box.",
        "Read the example twice."
      ],
      "key": 1,
      "hint": "The viewer needs to find the word before seeing its example.",
      "retry": "Give all three steps in order without the model."
    },
    {
      "title": "Make your directions precise",
      "prompt": "Choose a task: find a dictionary example or replay a science clip. Write three steps a viewer can follow.",
      "ar": "اختر مهمة واكتب ثلاث خطوات يمكن للمشاهد تنفيذها بالترتيب.",
      "help": "First, open the clip. Next, pause at the part you want. Finally, drag back a little and play it again.",
      "again": "Ask which step your teacher could not follow. Add the missing detail."
    },
    {
      "title": "Repair a sentence before recording",
      "prompt": "Rewrite “I’m wanting to learn a new word.” Then write a line that says what you are doing now.",
      "ar": "صحّح جملة الرغبة، ثم اكتب جملة عمّا تفعله الآن.",
      "help": "I want to learn a new word. I’m using an online dictionary now.",
      "again": "Write a plan for tomorrow using “I’m…” and a clear time word."
    },
    {
      "title": "Rehearse one step aloud",
      "prompt": "Read one instruction to your teacher. The teacher says what they would do. Revise the line if it is unclear.",
      "ar": "اقرأ خطوة واحدة. عدّلها إذا لم يعرف معلّمك ما الذي ينبغي فعله.",
      "help": "Type the word in the search box.",
      "again": "Say the revised line again without reading it."
    },
    {
      "title": "Exit · Present your script",
      "prompt": "Show your paragraph and three numbered steps. Explain why one example fits. Then read one step aloud.",
      "ar": "اعرض فقرتك والخطوات الثلاث. وضّح صلة أحد الأمثلة ثم اقرأ خطوة بصوت مسموع.",
      "help": "The example fits because it shows how a dictionary helps someone understand a new word.",
      "again": "Change your audience to someone using a phone. Rewrite one step so it still works."
    }
  ],
  "review": {
    "intro": "راجع ربط الفكرة بالمثال وكتابة خطوات واضحة ومرتبة.",
    "resources": [
      "example",
      "steps",
      "dictionary"
    ],
    "listen": [
      {
        "id": "step-2",
        "options": [
          "icon:⌨️ 🔍",
          "icon:📖",
          "icon:🚪"
        ],
        "key": 0,
        "hint": "Listen for the action type."
      },
      {
        "id": "step-3",
        "options": [
          "icon:⌨️ 🔍",
          "icon:📖",
          "icon:🔇"
        ],
        "key": 1,
        "hint": "The instruction asks the viewer to read."
      }
    ],
    "oral": [
      [
        "Give a specific school example after “The internet helps students learn.”",
        "For example, a short video can show how a volcano erupts."
      ],
      [
        "Say three short how-to actions in order.",
        "First, open the dictionary. Next, type the word. Finally, read the example."
      ]
    ],
    "read": [
      {
        "prompt": "Which example supports “Students can practise pronunciation online”?",
        "options": [
          "For example, they can listen to a recorded word and repeat it.",
          "For example, they can look up bus times.",
          "For example, they can read a menu."
        ],
        "key": 0,
        "hint": "Listening and repeating practises pronunciation."
      },
      {
        "prompt": "Which sequence could work?",
        "options": [
          "Read the example, close the site, type the word.",
          "Open the dictionary, type the word, read the example."
        ],
        "key": 1,
        "hint": "Each step prepares the next step."
      }
    ],
    "write": [
      "Write two useful ways to learn online, with a specific example for each. Then turn one into three steps. Read the steps back and revise one.",
      "Use 1: Look up words. For example, read a dictionary example. Use 2: Watch science videos. For example, see how a volcano erupts. Steps: Open the dictionary → type the word → read the example."
    ]
  }
};
const SOUNDS = {"example":"Students can use tutorials. For example, they can learn how to fix a bike.","steps":"First, open the dictionary. Next, type the word. Finally, read the example.","dictionary":"Look up the word in an online dictionary.","step-2":"Type the word in the search box.","step-3":"Read the example sentence."};