const images = {
  like:'Two friends greet each other. One is wearing a red hat.',
  lost:'A girl holds a blue hat. Two friends are with her.',
  game:'A teacher holds up a red hat in front of the class.',
  pinkhat:'A character wearing a pink patterned hat.',
  bag:'A school backpack.',
  wbhat:'Two boys talking. One points to his hat.',
  wbshirt:'Two boys talking. One is wearing a T-shirt.',
  wbjacket:'Two boys talking. One is wearing a jacket.',
  wbyes:'A boy points to the hat he is wearing.',
  wbno:'A boy holds out someone else’s hat.'
};
const compliment = ['I like your hat!', 'Thank you!'];
const owner = ['Whose hat is this?', 'It’s not mine.', 'It’s mine. Thank you.', 'You’re welcome.'];
const lesson = [
  {group:'الاستعداد', title:'هل أنت مستعد؟', art:'game', prep:true, audio:'thanks', play:'اختبار الصوت', lines:['Thank you!']},
  {group:'Warm-up', title:'Look at the red hat', art:'like', style:'mint', prompt:'Point to the hat. What color is it? Say hello to the girl.', model:{lines:['Red.','Hi!']}},
  {group:'Words', title:'Say the word', art:'pinkhat', style:'word', word:['a hat','/hæt/','قبعة'], prompt:'Point to the hat. Say the word.', lines:[compliment[0]], audio:'like', play:'Hear the example'},
  {group:'Talk Time · Compliment', title:'Listen to the friends', art:'like', style:'mint', prompt:'Point to the girl in the hat. Who says “Thank you”?', lines:['Wow! ' + compliment[0], compliment[1]], audio:'compliment', play:'Play dialogue'},
  {group:'Copy & swap', title:'Take turns', art:'like', style:'mint', roles:[
    {label:'You are the friend', prompt:'Give the girl a compliment. Your teacher replies.', lines:[compliment[0]], audio:'like'},
    {label:'You are wearing the hat', prompt:'Listen to your teacher’s compliment. Reply.', lines:[compliment[1]], audio:'thanks'}
  ], guided:true},
  {group:'Try it', title:'Look at his T-shirt', art:'wbshirt', style:'sky', word:['a T-shirt','/ˈtiː ʃɜːrt/','قميص قصير الأكمام'], prompt:'Point to the T-shirt. Give a compliment. Then swap and reply.', audio:'shirt', play:'Hear the word', model:{lines:['I like your T-shirt.','Thank you.'],audio:'thanks'}},
  {group:'Talk Time · Find the owner', title:'Listen. Who owns the hat?', art:'lost', style:'mint', prompt:'Point to the hat. Then point to the owner.', lines:owner, audio:'return', play:'Play dialogue'},
  {group:'Ask', title:'Find out whose hat it is', art:'game', style:'photo', prompt:'Listen. Copy the question. Ask your teacher again.', lines:[owner[0]], audio:'ask', play:'Hear the question'},
  {group:'Compare', title:'My hat? Someone else’s?', art:['wbyes','wbno'], style:'sky', prompt:'Point left, then right. Listen and say both replies.', lines:['My own hat → It’s mine.','Someone else’s hat → It’s not mine.'], clips:[['Mine','yes'],['Not mine','no']]},
  {group:'Check understanding', title:'Choose and say the reply', art:['wbno','wbyes'], style:'sky', question:[
    {prompt:'The hat is yours. How do you reply?', choices:['It’s not mine.','It’s mine.'], answer:1, hint:'If the hat belongs to you, say “mine”.'},
    {prompt:'The hat belongs to a friend. How do you reply?', choices:['It’s not mine.','It’s mine.'], answer:0, hint:'If someone else owns it, say “not mine”.'}
  ]},
  {group:'Read & complete', title:'Finish the question', art:'wbhat', style:'sky', question:[
    {prompt:'Whose h _ t is this?', choices:['e','a','o'], answer:1, hint:'Say “hat”. Listen for the vowel in the middle.'},
    {prompt:'Which word starts the question about the owner?', choices:['Whose','What','White'], answer:0, hint:'Say the question for finding the owner. “Whose” asks who owns it.'}
  ]},
  {group:'Role-play', title:'At the lost-property table', art:'lost', style:'mint', roles:[
    {label:'You found the hat', prompt:'Ask your teacher who owns the hat.', lines:[owner[0]], audio:'ask'},
    {label:'The hat is not yours', prompt:'Your teacher asks. Tell them it belongs to someone else.', lines:[owner[1]], audio:'no'},
    {label:'The hat is yours', prompt:'Your teacher asks again. Claim your hat and thank them.', lines:[owner[2]], audio:'yes', audioText:'It’s mine.'}
  ]},
  {group:'Try a new object', title:'You found a school bag', art:'bag', style:'word sky', roles:[
    {label:'You found the bag', prompt:'Ask your teacher who owns it. Use “bag”.', lines:['Whose bag is this?']},
    {label:'The bag is yours', prompt:'Your teacher asks. Claim the bag and thank them.', lines:[owner[2]], audio:'yes', audioText:'It’s mine.'}
  ]},
  {group:'Try a new compliment', title:'Look at his jacket', art:'wbjacket', style:'sky', word:['a jacket','/ˈdʒækɪt/','سترة'], prompt:'Hear the word. Give him a compliment. Your teacher replies. Then swap.', audio:'jacket', play:'Hear the word', model:{lines:['I like your jacket.','Thank you.'],audio:'thanks'}},
  {group:'Exit · Ask & answer', title:'Return the hat', art:'wbhat', style:'sky', roles:[
    {label:'You found the hat', prompt:'Ask who owns it. Your teacher claims it. What do you say next?', lines:[owner[0],owner[3]], audio:'ask', audioText:owner[0], second:['Hear: You’re welcome.','welcome']},
    {label:'You own the hat', prompt:'Your teacher asks about it. Claim it and say thanks.', lines:[owner[2]], audio:'yes', audioText:'It’s mine.'}
  ]},
  {group:'Exit · Compliment', title:'Meet someone new', art:'pinkhat', style:'word mint', prompt:'Give the new friend a compliment. Then reply when your teacher compliments you.', model:{lines:compliment,audio:'like',audioText:compliment[0]}},
  {group:'Take it home', title:'Practise both conversations', art:'like', style:'mint', prompt:'Ask who owns a hat. Give a compliment about something a friend is wearing.', link:'?review', linkText:'Open home practice'}
];
