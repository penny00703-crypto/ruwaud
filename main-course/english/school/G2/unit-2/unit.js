'use strict';
Object.assign(images,{
  basket:'Children in a circle wearing clothes of different colors.',
  tissue:'Students doing the tissue experiment.', clothes:'A schoolboy in outlined clothes.',
  cap:'A green cap with a brim.', glasses:'A pair of sunglasses.', shirt:'A short-sleeved T-shirt.',
  jacket:'A zip-up jacket.', jeans:'A pair of blue jeans.', hat:'A wide-brimmed hat.',
  blouse:'A green blouse.', sweater:'A striped sweater.', skirt:'A skirt.', shoes:'A pair of red shoes.',
  panda:'A panda.', bear:'A bear.', banana:'A banana.', bed:'A bed.', pen:'A blue pen.',
  plate:'A blue plate.', parrot:'A parrot.', box:'An open box.',
});
const palette = [
  ['green','#378258'],['orange','#df802f'],['brown','#8e5439'],['purple','#7a54a2'],['red','#c54549'],
  ['pink','#e896ad'],['white','#ffffff'],['black','#26323b'],['blue','#3873c7'],['yellow','#ffcd59']
];
palette.forEach(([name]) => images[name]=name+' color swatch.');
const clothes = {
  cap:['a cap','/kæp/','قبعة بواقية','model-cap'],
  glasses:['sunglasses','/ˈsʌnɡlæsɪz/','نظّارة شمسية','model-glasses'],
  shirt:['a T-shirt','/ˈtiː ʃɝːt/','قميص قصير الأكمام','shirt'],
  jacket:['a jacket','/ˈdʒækɪt/','سترة','jacket'],
  jeans:['jeans','/dʒiːnz/','بنطال جينز','model-jeans'],
  hat:['a hat','/hæt/','قبعة','model-hat'],
  blouse:['a blouse','/blaʊs/','بلوزة','blouse'],
  sweater:['a sweater','/ˈswetər/','كنزة','model-sweater'],
  skirt:['a skirt','/skɝːt/','تنّورة','model-skirt'],
  shoes:['shoes','/ʃuːz/','أحذية','shoes']
};
const pb = {
  parrot:['parrot','/ˈpærət/','ببغاء','model-parrot'], pen:['pen','/pen/','قلم حبر','model-pen'], panda:['panda','/ˈpændə/','باندا','model-panda'],
  bear:['bear','/ber/','دبّ','model-bear-sentence'], banana:['banana','/bəˈnænə/','موزة','banana'], bed:['bed','/bed/','سرير','model-bed'],
  plate:['plate','/pleɪt/','طبق','model-plate']
};
const colorNames = {
  green:['green','/ɡriːn/','أخضر','model-green'], orange:['orange','/ˈɔːrɪndʒ/','برتقالي'], brown:['brown','/braʊn/','بني'],
  red:['red','/red/','أحمر','model-red'], blue:['blue','/bluː/','أزرق','model-blue'], black:['black','/blæk/','أسود','model-black'],
  white:['white','/waɪt/','أبيض','model-white-sentence'], yellow:['yellow','/ˈjeloʊ/','أصفر','model-yellow'],
  pink:['pink','/pɪŋk/','وردي','model-pink'], purple:['purple','/ˈpɝːpəl/','أرجواني','model-purple']
};
const setup = (art='game') => ({...lesson[0],art});
const page = (group,title,art,prompt,extra={}) => ({group,title,art,prompt,...extra});
const say = (title,art,prompt,model,audio) => page('Say it',title,art,prompt,{model:{lines:model,audio},style:'mint'});
const demo = (title,art,prompt,copy,audio) => page('Watch & copy',title,art,prompt,{lines:copy,audio,play:'Listen',style:'sky'});
const q = (prompt,choices,answer,hint) => ({prompt,choices,answer,hint});
const listenPic = (audio,pics,answer,hint) => ({prompt:'Listen. Choose the picture.',audio,pics,answer,hint});
const listenText = (audio,choices,answer,hint) => ({prompt:'Listen. Then choose.',audio,choices,answer,hint});
const input = (prompt,answer,hint,label) => ({prompt,input:answer,hint,label});
const task = (group,title,art,...items) => page(group,title,art,'',{question:items,style:'sky'});
const role = (title,art,...roles) => page('Role-play',title,art,'',{roles,style:'mint'});
const turn = (label,prompt,lines,audio,audioText) => ({label,prompt,lines,audio,audioText});
const words = (map,key,example,art=key) => {
  const [title,ipa,arabic,audio] = map[key];
  return page('Word practice','Look and say',art,'Point, say the word, then say the example.',{
    style:'word mint',word:[title,ipa,arabic],lines:[example],audio,play:audio?.endsWith('-sentence')?'Hear the example':'Hear the word'
  });
};
const recall = (title,art,prompt,copy) => say(title,art,prompt,copy);
const finish = (art,prompt) => page('Home practice','Take it home',art,prompt,{link:'./review.html',linkText:'Open home practice'});
const home = (art,title,copy,clips,questions,roles,write) => [
  page('1 · Listen & read',title,art,'Read each line. Play the matching model.',{lines:copy,clips,style:'mint'}),
  task('2 · Listen & choose','Listen closely',art,...questions),
  {...role('Say it aloud',art,...roles),group:'3 · Speak'},
  {...task('4 · Read & write','Finish on paper',art,...write),link:'./index.html',linkText:'Back to the lesson'}
];
const paper = prompt => ({prompt,writing:true});
const paint = (title,art,prompt,sets,colors) => page('Read & color',title,art,prompt,{
  paint:sets,palette:palette.filter(([name])=>colors.includes(name))
});
const order = (title,art,prompt,tiles,solution) => page('Read & build',title,art,prompt,{order:tiles,solution});
const chantQ = 'Who is wearing green today?';
const chantA = 'I am wearing green today.';
const greenChant = [
  'Green, green, green, green. ' + chantQ,
  'Green, green, green, green. Who is wearing green?',
  chantA,
  'Look at me, and you will see, that I am wearing green today.'
];
const colorListen = [
  listenPic('orange-reply',['orange','green','brown'],0,'Listen for the color between “wearing” and “today”.'),
  listenPic('green-reply',['brown','green','orange'],1,'Listen for the color with /gr/ at the start.'),
  listenPic('brown-reply',['green','orange','brown'],2,'Listen again after “wearing”.')
];
const clothListen = [
  listenPic('jacket',['shirt','jacket','skirt'],1,'Listen for the word that starts with a /dʒ/ sound.'),
  listenPic('shirt',['shirt','sweater','shoes'],0,'Listen for “T” at the start.'),
  listenPic('model-cap',['hat','glasses','cap'],2,'Listen for /k/ at the start.')
];
const soundsListen = [
  listenText('model-pen',['b','p'],1,'Listen to the first sound of the object’s name.'),
  listenText('banana',['b','p'],0,'Say it slowly. Listen before the first vowel.'),
  listenText('model-bed',['p','b'],1,'Start slowly. Which sound has a voice?')
];
const ownListen = [
  listenPic('no',['wbno','wbyes'],0,'Listen for “not”.'),
  listenPic('yes',['wbno','wbyes'],1,'Listen for “mine” with no “not”.'),
  listenText('ask',['I like your hat!','Whose hat is this?'],1,'Listen for the first word. Is it a question?')
];
const opening = turn('Ask','Ask who owns the item.',[owner[0]],'ask');
const complimentTurn = turn('Compliment','Say something nice about the item.',[compliment[0]],'like');
const notMineTurn = turn('Someone else’s','Say the item belongs to someone else.',[owner[1]],'no');
const yesTurn = turn('Your item','Claim it and thank your friend.',[owner[2]],'yes','It’s mine.');
const thankTurn = turn('Say thanks','Reply to your teacher’s compliment.',[compliment[1]],'thanks');
const wordBook = (keys) => keys.map(k=>words(clothes,k,'I’m wearing '+clothes[k][0]+'.'));
const units = {
  l7:{number:7,title:'Whose Hat Is This?',main:[
    ...lesson.slice(0,10),
    task('School practice','Write the missing letter','hat',
      input('Whose h _ t is this?','a','Say “hat” slowly.'),
      input('I like your j _ cket.','a','Say “jacket” and listen to its first vowel.')),
    ...lesson.slice(11,16),
    finish('like','At home, ask about a hat and give a compliment.')
  ],review:home('like','Two short conversations',
    [owner[0],owner[1],owner[2],compliment[0],compliment[1]],
    [['Question','ask'],['Not mine','no'],['Mine','yes'],['Compliment','like'],['Thanks','thanks']],
    ownListen,[opening,notMineTurn,complimentTurn],[
      input('Read. Whose h _ t is this?','a','Try saying “hat”.'),
      q('“I like your jacket!” What comes next?',['It’s not mine.','Thank you.'],1,'Reply to a compliment.'),
      paper('Copy “I like your T-shirt.” on paper. Read your sentence aloud.')
    ])},
  l8:{number:8,title:'Who Is Wearing Green?',main:[
    setup('basket'),
    page('Look','Find green','basket','Point to someone wearing green. Find another color.'),
    words(colorNames,'green',chantA),
    words(colorNames,'blue','Blue pants.'),
    words(colorNames,'red','A red cap.'),
    page('Color bank','Find six colors',['purple','red','pink','white','black','blue'],
      'Point in reading order. Then say the names from memory.',{
      lines:['Purple · Red · Pink','White · Black · Blue','The hat is white.'],
      clips:[['Purple','model-purple'],['Red','model-red'],['Pink','model-pink'],['The hat is white.','model-white-sentence'],['Black','model-black'],['Blue','model-blue']]
    }),
    demo('Listen and clap','basket','Listen once. Clap on the repeated color word.',greenChant,'green-chant'),
    demo('Your half: ask','green','Listen. Ask the same question while keeping the beat.',[chantQ],'green-question'),
    demo('Your half: answer','green','Listen. Point to the green shirt and answer in rhythm.',[chantA],'green-reply'),
    role('Swap the chant parts','basket',
      turn('You ask','Ask who is wearing green. Your teacher answers.',[chantQ],'green-question'),
      turn('You answer','Reply as someone wearing green.',[chantA],'green-reply')),
    task('Listen & point','Find the color you hear','basket',...colorListen),
    recall('Change the color','orange','Use the same beat. Ask the question about orange.',['Who is wearing orange today?']),
    role('Play the color basket','basket',
      turn('You are in green','Teacher asks: Who’s wearing green today? Reply.',['I am!'],'model-i-am'),
      turn('You are in blue','Teacher asks: Who’s wearing green today? Reply.',['I’m not!'],'model-im-not'),
      turn('Point to the boy in blue','Teacher asks: Who’s wearing blue? Point and reply.',['He is!'],'model-he-is')),
    page('Look & compare','Find gr at the start','green','Read both words. Trace gr on paper and say the first two sounds.',{
      lines:['green','grass','great','The grass is green. It’s great!'],clips:[['Green','model-green'],['Grass','model-grass'],['Great','model-great']]}),
    task('School practice','Complete the beginning','green',
      input('The _ _ ass is green.','gr','Grass and green start with the same two letters.'),
      input('The grass is _ _ een.','gr','Listen to your teacher say the first two sounds.')),
    paint('Color the clothes','clothes','He is wearing a yellow T-shirt and a brown jacket.',
      [['shirt','yellow'],['jacket','brown']],['red','yellow','brown','blue']),
    recall('Three colors you wear','basket','Look at your own clothes. Say three colors. If your clothes have fewer, use the picture for the rest.',
      ['I’m wearing green, blue, and white today.']),
    finish('basket','Clap the chant and write two things you are wearing.')
  ],review:home('basket','Colors and the chant',
    [chantQ,chantA,'I am wearing orange today.','I am wearing brown today.'],
    [['Green chant','green-chant'],['Green reply','green-reply'],['Orange reply','orange-reply'],['Brown reply','brown-reply']],
    colorListen,[
      turn('Ask','Ask who is wearing green.',[chantQ],'green-question'),
      turn('Reply','Pretend you are wearing green. Answer the question.',[chantA],'green-reply'),
      turn('Your own colors','Look at your clothes. Name two or three colors.',['I’m wearing … today.'])
    ],[
      input('The _ _ ass is green.','gr','Green and grass start the same way.'),
      q('Read: His cap is red. Which color?',['brown','red','blue'],1,'Read the word after “is”.'),
      paper('Draw a cap and a T-shirt. Color the cap red and the T-shirt yellow. Write two things you are wearing.')
    ])},
  l9:{number:9,title:'What Are You Wearing?',main:[
    setup('pinkhat'),
    page('Look','What can you name?', ['cap','hat','shirt'],'Point to one thing you know. Say its name.'),
    demo('Chant with the first picture','cap','Listen and point to the words as you hear them.',
      ['I’m wearing a cap, sunglasses, a T-shirt, a jacket, and jeans.'],'clothes-a'),
    ...wordBook(['cap','glasses','shirt','jacket','jeans']),
    task('Listen & point','Find the clothing','jacket',...clothListen),
    demo('Chant with the second picture','pinkhat','Listen. Tap the table on each clothing word.',
      ['I’m wearing a hat, a blouse, a sweater, a skirt, and shoes.'],'clothes-b'),
    ...wordBook(['hat','blouse','sweater','skirt','shoes']),
    recall('Say five names',['hat','shirt','shoes','jeans','sweater'],
      'Point to five pictures. Name each one aloud. If you forget a word, use the model and then hide it.',
      ['a hat · a T-shirt · shoes · jeans · a sweater']),
    order('Put the sentence together','cap','Say each chunk. Put them in order.',
      ['and jeans','I’m wearing','today.','a cap'],[1,3,0,2]),
    role('My clothes, your clothes','basket',
      turn('Say what you wear','Pick two things you have on. Use one sentence.',['I’m wearing a T-shirt and shoes today.']),
      turn('Listen and change roles','After your teacher describes two clothes, tell them what you heard.',['A jacket and jeans.'])),
    task('School practice','Which picture fits the sentence?',null,
      {prompt:'Read: I’m wearing jeans.',pics:['jeans','skirt','cap'],answer:0,hint:'Read the clothing word after “wearing”.'},
      {prompt:'Read: I’m wearing a sweater.',pics:['jacket','shirt','sweater'],answer:2,hint:'Look for the knitted top.'}),
    recall('Dress for a trip',['jacket','shoes','cap'],'Choose two items for a school trip. Tell your teacher what you are wearing.',
      ['I’m wearing a jacket and shoes today.']),
    finish('pinkhat','Name five items and practise saying what you wear.')
  ],review:home('pinkhat','Clothes you can wear',
    ['a cap · sunglasses · a T-shirt · a jacket · jeans','a hat · a blouse · a sweater · a skirt · shoes'],
    [['First five','clothes-a'],['Second five','clothes-b']],
    clothListen,[
      turn('Name five','Name five things from the picture.',['a hat, a blouse, a skirt, sunglasses, shoes']),
      turn('Your clothes','Tell someone two things you have on.',['I’m wearing a T-shirt and jeans today.']),
      turn('Your friend’s clothes','Look at someone near you or choose a photo. Name two things they are wearing.',['My friend is wearing a jacket and shoes today.'])
    ],[
      q('Which are things you wear on your feet?',['jeans','shoes','sunglasses'],1,'Look at the word for both feet.'),
      input('I’m wearing j _ ans.','e','The spelling is j-e-a-n-s.'),
      paper('Draw and label two things your friend is wearing. Write one sentence about them.')
    ]).map((item,i)=>i===0?{...item,bank:Object.keys(clothes),bankWords:clothes}:item)}, 
  l10:{number:10,title:'P or B at the Start?',main:[
    setup('tissue'),
    page('Experiment','Will the tissue move?','tissue','Hold tissue in front of your mouth. Copy your teacher. Compare how much the tissue moves; feel for voice.',{
      lines:['p: a puff of air','b: feel your voice'],style:'photo'}),
    demo('Say the /p/ jingle','parrot','Tap on each /p/ word. Follow your teacher’s model.',
      ['P says /p/, /p/, parrot.','P says /p/, /p/, pen.','P says /p/, /p/, panda.']),
    ...['parrot','pen','panda'].map(k=>words(pb,k,pb[k][0]+' starts with p.')),
    recall('Name the /p/ pictures',['panda','parrot','pen'],'Without reading, name these pictures. Start each word with /p/.',['panda · parrot · pen']),
    demo('Say the /b/ jingle','bear','Tap on each /b/ word. Follow your teacher’s model.',
      ['B says /b/, /b/, bear.','B says /b/, /b/, banana.','B says /b/, /b/, bed.']),
    ...['bear','banana','bed'].map(k=>words(pb,k,pb[k][0]+' starts with b.')),
    recall('Name the /b/ pictures',['bed','bear','banana'],'Without reading, name the pictures. Feel your voice at the start.',['bed · bear · banana']),
    task('Listen & choose','Which sound starts the word?','tissue',...soundsListen),
    page('Read & compare','Look at pl and bl','plate','Say the words with your teacher. Point to the matching beginning.',{
      lines:['pl → plane, plate','bl → blue, black','The plate is blue.'],clips:[['Plane','model-plane'],['Plate','model-plate'],['Blue','model-blue'],['Black','model-black']]}),
    task('School practice','Write the missing letters','plate',
      input('The _ _ ate is blue.','pl','Say “plate”. Blend its first two sounds.'),
      input('The plate is _ _ ue.','bl','Say “blue”. Blend its first two sounds.')),
    task('School practice','Finish both words',['panda','banana'],
      input('_ anda','p','Listen to yourself say “panda”.'),
      input('_ anana','b','Feel your voice at the start of “banana”.'),
      input('_ ed','b','Name the item you sleep on.')),
    page('Read & write','Circle the beginning','tissue','On paper, circle the first letter in each word. Then trace the whole word.',{
      lines:['panda / pizza','bear / banana','bear / bed','panda / pen','banana / box','Handwriting: trace and copy bear and parrot.']}),
    recall('Say four words',['parrot','pen','bear','bed'],'Name two pictures with /p/, then two with /b/. Try again after hiding the model.',
      ['parrot · pen','bear · bed']),
    finish('tissue','Sort /p/ and /b/. Write two words from each group.')
  ],review:home('tissue','Read the two sound groups',
    ['/p/ — parrot, pen, panda','/b/ — bear, banana, bed'],
    [['Pen','model-pen'],['Banana','banana'],['Bed','model-bed']],
    soundsListen,[
      turn('Two /p/ words','Name two pictures or words that begin /p/.',['parrot · pen · panda']),
      turn('Two /b/ words','Name two pictures or words that begin /b/.',['bear · banana · bed']),
      turn('Compare','Say “pen”, then “bed”. Compare air and voice.',['pen — bed'])
    ],[
      input('Write the first letter: _ arrot','p','Say “parrot” first.'),
      input('The plate is _ _ ue.','bl','Blend /b/ with /l/.'),
      paper('Write panda, pen, bear and bed. Underline the first letter in each word.')
    ])},
  l11:{number:11,title:'Read, Listen and Write',main:[
    setup('clothes'),
    page('Recall','Find the school task','wbhat','Say what you will do: point, choose, match, or write.'),
    demo('Who or whose?','lost','Read with your teacher. Point to a person for “who”. Point to the owner’s object for “whose”.',
      ['Who is wearing white?','Whose hat is this?']),
    demo('What or white?','shirt','Say both words. Ask about a thing with “what”. Point to something white.',
      ['What is this?','The girl is wearing white.']),
    task('Sounds & Letters','Listen, then select','wbhat',
      listenText('model-who',['whose','who','white'],1,'Listen for whether there is a final /z/.'),
      listenText('model-white-sentence',['white','what','whose'],0,'Listen for the long vowel before the last sound.'),
      listenText('model-whose',['what','who','whose'],2,'Listen for a final /z/ sound.'),
      listenText('model-what',['what','white','whose'],0,'Listen for the vowel before the last sound.')),
    recall('Number the words','lost','Number who, whose, what, and white on paper as your teacher says them. Read them back in the same order.',
      ['Suggested read-back: who → white → whose → what.']),
    task('Write','Finish the owner question','hat',
      input('Whose h _ t is this?','a','Say hat.'),
      input('Whose j _ cket is this?','a','Say jacket.')),
    role('Trace and reply','wbshirt',
      turn('Write','Trace or copy the compliment on paper. Say it to your teacher.',['I like your T-shirt.']),
      thankTurn),
    task('Listen & point','Find the correct reply',null,...ownListen.slice(0,2)),
    paint('Read and color two things','clothes','His cap is red. He is wearing blue jeans.',
      [['cap','red'],['jeans','blue']],['red','green','black','blue']),
    paint('Read and color two more','clothes','He is wearing a yellow T-shirt and a brown jacket.',
      [['shirt','yellow'],['jacket','brown']],['purple','pink','yellow','brown']),
    task('Listen & write','Write the color you hear','clothes',
      {...input('I’m wearing ___ today.','orange','Play the sentence again.'),audio:'orange-reply'},
      {...input('I’m wearing ___ today.','green','Play the sentence again.'),audio:'green-reply'}),
    task('Listen & circle','Choose p or b','tissue',...soundsListen),
    task('Crossword practice','Write the beginning','panda',
      input('_ anda','p','Use the first sound.'),
      input('_ ear','b','Use the first sound.'),
      input('_ en','p','Use the first sound.')),
    order('Read and rebuild','shoes','Build the sentence about your friend.',
      ['shoes','My friend','and','is wearing','a jacket'],[1,3,4,2,0]),
    page('Paper task','Write about a friend','basket','Write two things your friend is wearing. Read your own sentence aloud.',
      {lines:['My friend is wearing ___ and ___ today.']}),
    finish('clothes','Redo one listening item and finish one paper sentence.')
  ],review:home('clothes','Review the school tasks',
    [owner[0],compliment[0],chantA,'The plate is blue.'],
    [['Question','ask'],['Compliment','like'],['Green','green-reply']],
    [ownListen[0],colorListen[0],soundsListen[1]],[
      opening,turn('Clothes','Name two things someone near you is wearing.',['My friend is wearing a T-shirt and jeans.']),
      turn('Sounds','Say one /p/ word, then one /b/ word.',['pen · bed'])
    ],[
      input('Whose h _ t is this?','a','Read the whole sentence.'),
      input('The plate is _ _ ue.','bl','Read “blue” aloud.'),
      paper('Draw a cap and jeans. Color them red and blue. Write “His cap is red.”')
    ])},
  l12:{number:12,title:'The Clothes Show',main:[
    setup('basket'),
    page('Get ready','Set up your clothes show','clothes','Choose one thing to hold up, two things to describe, and one friend to talk to.'),
    recall('Retrieve three words',['jacket','shoes','sweater'],'Name the three pictures. Say each word before opening the model.',
      ['a jacket · shoes · a sweater']),
    role('At the lost-property table','bag',
      turn('You found a bag','Ask who owns the bag. Listen to your teacher’s response.',['Whose bag is this?'],'model-bag'),
      notMineTurn,
      yesTurn),
    role('Move to a new table','hat',
      opening,yesTurn,
      turn('Return the item','Your teacher claims the hat and thanks you. Respond.',['You’re welcome.'],'welcome')),
    recall('A compliment on the way',['wbshirt','wbjacket'],'Choose one picture. Give a new compliment about it.',
      ['I like your T-shirt.','I like your jacket.']),
    role('Greet and reply','wbjacket',
      turn('You give it','Give a compliment about the jacket.',['I like your jacket.']),
      thankTurn),
    recall('Start the chant in a new color','orange','Start with orange. Clap to keep time. Ask the question, then answer.',
      ['Orange, orange, orange, orange.','Who is wearing orange today?','I am wearing orange today.']),
    role('Color basket challenge','basket',
      turn('You ask','Ask who is wearing blue. Point to the person who answers.',['Who is wearing blue today?']),
      turn('You answer','Your teacher asks who is wearing green. Use the picture or your clothes to reply.',['I am!','I’m not!'])),
    task('Listen & act','Show the right item',null,clothListen[2],clothListen[0]),
    role('Compare two outfits',['cap','shoes','jacket','jeans'],
      turn('Your outfit','Describe two items that you are wearing.',['I’m wearing a jacket and jeans today.']),
      turn('Your friend’s outfit','Your teacher describes another outfit. Say two items you heard.',['A cap and shoes.'])),
    task('Sound booth','Help sort the sounds','tissue',soundsListen[2],soundsListen[0]),
    recall('Say before you show',['parrot','panda','banana','bed'],'Say two /p/ words and two /b/ words. Then show the model to check.',
      ['parrot · panda','banana · bed']),
    recall('Rehearse your show','clothes','Hold up one item. Say two things you are wearing. Look at your partner and give a compliment.',
      ['I’m wearing ___ and ___ today.','I like your ___.']),
    role('Exit · One last conversation','lost',
      opening,yesTurn,complimentTurn,thankTurn),
    page('Exit · Write','Leave a note','basket','Write one sentence about what a friend is wearing. Read it to the teacher.',{
      lines:['My friend is wearing ___ and ___ today.']}),
    finish('basket','Give your clothes show to someone at home.')
  ],review:home('basket','Rehearse the clothes show',
    [owner[0],compliment[0],chantA,'/p/ — pen · /b/ — banana'],
    [['Question','ask'],['Compliment','like'],['Green reply','green-reply'],['Pen','model-pen'],['Banana','banana']],
    [ownListen[1],clothListen[1],soundsListen[0]],[
      opening,complimentTurn,
      turn('Your outfit','Say what you wear. Say two items and at least one color.',['I’m wearing a red cap and blue jeans today.'])
    ],[
      q('Which asks who owns a hat?',['Who is wearing green?','Whose hat is this?'],1,'One question asks about the owner.'),
      q('Which starts with the same sound as pen?',['bed','bear','panda'],2,'Say each word and listen to the first sound.'),
      paper('Draw a friend’s outfit. Label two items and write a compliment about one item.')
    ])}
};

const paintMasks = {
  "cap": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAATQAAADcCAYAAAD+4V3EAAAFJklEQVR42u3d23LyvBJF0ZbL7//Kyn2qgEAwSKvHuN67/g/bmmkfwKOAT5gv/v+GTWdjwe4hs15tIFguQtasjQPiZe3aKJAULevXBoHtIjbcNBA0BCtxLU7rWNAQLWsZGwHxsp5tABAv69oHR8Cwvn1gRAzr/IHDvkbMUG4QMWveh0PIsPZ9KIQM61/QEDJ6tMBNAcSMmH1rQkPMiOmCCQ0xI2Z/m9AQMmIaIWiIGTGtEDTEjJhmuIaGmBFzfAga8ErUpqDhry+OF9fQEDPKtTUTGmJGn2NI0ICYqDnlxHRGTFtMaGIGMceWoAExj3cIGlBekoJTAljsWBM0IOb0U9D8xYSYY0/QgJioCRoQEzUP1jqIoFIewDWhiRmUxzYQM1js2HTK6WCBmFNPE5qYQczxKmgODog5bp1yOiAg5vTThCZmUO5yImYgaIgZXHNMC5qYQcyxfdpuQgb1t4v00yknYoaHXz90rAuamEHMo16CBqwctSlopjNoOakJmpiByiJmtO7GXLFVJjQxg/JNAcQMBA0xw+nmNWtC0ID/hmWY0DCdwZv5LqeYQcxTEiY0IOYPvqCZziDmmBU0BwaUxzYAaq3raYJmOoOY9eIuJxDzB9mE5mCAcg0NQNAArjmzETSnm2BCAxA0AEEDEDRA0Cg3BEDQAAQN4B9nOYIGmNAABA1A0AAEDRA0AEEDEDSA8ub08pUnQNCEDAQNIYNyDU3MABOakAEmNDEDExpCBiY0MQNMaEIGCJqQAYK2fcyGOMP7FoSQZew3YSOiXyY0i/33gSFulLucmSGb/uqBg9dUlrPPTGxssxYEba/FO2wbuL0WnHKKmWkep5xC1nY/zQf/LpMcX1sTQ8zEy2kqgmahiZmw4RqaxeX0H8pXn0wJQPepwDNl9gdN2nVaOEJmn+CU08LB/qB8l9PiAZz6eNLfPoF7a+m0cMRMxCjX0CweMQNB6zQFmMxA0CIWjckMBE3MNtwH4o2guejvdBM6Bc1CAbYPmpDZD1AJ3xSwiIBK+mln284+gKfX3WkhtY6ZgFGuoYmZgIGgbb+4PG8FgmZSsF0hL2jTDRSgAh7bEDNg+wlNyICIoLmmY/uCdwqYzoBn1+RpetgqZiYy+MKEZuEBEUETM38koPx8EEIG9fploNPie/pzDTGDNa9pnxafaQzKNbT4sMwbgREdCA9a8iIXMCg3BbqcGg6xhJwJzaIETGgNTknHnf+dr1ZBvfdbO8OEBqR8BdFdTiDm+9SCBpSbAgCL/dqNoAExP90laEDM7xAKGhDzo6qCBsT8QrSgATE/d394mQiQ8u4OExoQ8yKiwyvfgJS3qh3eYwmkvCLSKScQ877b4RdegZQXdw8/Ww3sHrJP/AdFDYQs6j8saiBklfLzQe58gphF/iNMayBiUf8gUQMhK299AoRM0IAu18HHgu+yBMTMTQGg99MJQ8yAlEeshpiBiPlAYgbWfKMPJ2YgYhEfVMxAyCI+sJiBgG2/AYQMhCxiQ4gZCFjEhhEzELCIDSVmIFjly+kgYCy0YU1nIGARG1rMQMCccoJgscqOMZlhrWBCAyFD0ECsuGCHOt1ExFjaYRMgZjjlBCFD0EDIEDQQMgQN8aLcFAAxw4QGgoWgIVzglBMxAxMaooVf2wAhI+KAEzWEC79Yi4CBdwogYuA1dogX5S4nIga9D2LTmnhB5IEtbgIGcQe6sAkVxC0IYRMqiF040/YE0hfgtL2A9AU6hQkAAAAAAAAAAAAAAAA6+QEBzt+BVfx+kAAAAABJRU5ErkJggg==",
  "jeans": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALUAAAFoCAYAAAARhLrsAAAEOUlEQVR42u3dUXbiMBBFwSef7H/Lzn/4AdtBanXVCmbETVsyBkauO8Pqhv+0mNngj2cImt3+CIaY2S3sw9oyyTkzalOaUmGb1GxH1Gw3rUVNu0ltP025aW1SY08NooaForafxqQGUYOo4XrU9tOY1CBqEDWIGlE7JGJSg6hB1CBqeI3aIRGTGkQNoiY+fCtqTGoQNay8BTnczsOkhsWntagxqUHUIGq4t68WNSY1VInaPWpMalh1Xy1qTGoQNYgaRI3DoqgxqUHUIGoQNQ6LoqbZpPYwE7YfIGoQNYiauAMiakxqEDWIGkQNoiYt7oCIGpMaRA2ihvtRD8uASQ2iBlGDqIk3YESNSQ2ihrlRu1eNSQ2iBlGDqEHUiBpS4V1FUbP1pHavGtsPEDWIGkQNokbUIGoQNYgaRE2zqL1VjkkNoob87+OnosakBlGDqEHUIGpEDaIGUYOo4bOoPdSESQ2iBlGDqBE1iBpEDaIGUYOoETUXeexA1CBqEDWixn5a1Ihb1CBqELUth6hB1LB81C6dtiOp+sXrJjW2H5jKogZRg6hB1IgaRB13PuKuiKhB1CBqRA2iBlHHMx+IGkRtmosaRA2iBlGDqB0AETWiBlGDqEHUDpWIGlGDqEHUIGoHP0SNqEHU2LKIGkQNokbUIGoQNYg6buuRz38gVNSY1CBqEHW7fbF9tahB1IgaRA2ixmFR1CBqRA2iBlGDqOMOCKIGUSNqSIlPv4gakxpEDaKO23qIGkSNqEHUIGoQNYiatHmrXNSY1CBqEDWIOp7/QNSIGkQNmXevWtSY1CBqEDWIGkSNqEHUIGoQNYgaUYOoQdQgahA1ogZRg6hB1CBqEDXZ8EuARI1JDaIGUYOoQdSIGkQNooY89+sLosakBlGDqEHUIGpEDan0Y6qixqQGUeP3yUUNogZRI2oQNcw8UIsakxpEDaIGUYOoETWk0vMxosakhspRe/wRkxpEDaIGUSNqEDWIGkQNokbUxBfaiBpEDaIGUYOoETWIGkQNooaLUXtXK95VNKlFh6hB1CBqRA2ihglOUccdFpMaRA2iBlHDO4dFUdNyUjt9xx0Q2w8QNTy3rxY1JjWIGodFUcO9P3ZRm5wmNYgaV4cvr8dhMTGpQdTYgogaRI0rlqgxqUHUOCwWidpCWguTGkSNq4WoQdSIGluQev9vUWNSw25RO3HbgpjUIkLUkOs/jSFqqoftq3zpEbeoN78Ud1yHw0FJ0Luth0kt6O3WRdQ1r1KCzrN3PywoS/sRs21Hx0l9WkhBeUcRRG1a89xhXtSY1JjWogZRg6hB1IgaRE18RnLxqC0iJjXMvIqJ2hak7aS2iNh+gJ/HwBbkofUwqQXlxYkn1VaL2hODf16PYYG3mNQGTK598PbOi22a8LWBMjy8v82e+nSFc+C5GsJo+EddqhOn+PfDGEX//e1e4180oUbeCUTw+AAAAABJRU5ErkJggg==",
  "shirt": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAATsAAAEwCAYAAADIG9YEAAAFaklEQVR42u3dwZLaQAxFUUnF//9yZzurLBIY2nrnVGUPbevStgNTBQAAAAAAAAAAAAAAAAAAAAAAwJu1JeBBjjnAQUa83jsTx5zs8rIELInUO9+buNnZIWLmBAcRYTMfOJiImzmh3LND5OCzxhIIHdbR9hwDitlxwBA6zJGDhMiZKxwUhM6cUR5QwMoPIh9GPnGwszN7WHAEzhxikcUNc4lFFTfMJxZT4DCvFg+Rw8xaOAQO82uxEDjMsUUSNzDPFkfgwFxbFJEDs21BBA7Mt8UQOTDjFkLgMOsWAJHDvJffsxM6cC4rvRMDzL2dndCB81vhnQSgAXZ2QgfOe7FzwAFbWKEDPbCzEzqImYdxYIGEuWgHE0howwgdkDAr4+ABCTMzDhqQMDvtYAEJvRihAxLmqR0UIKEbI3RAwoz5biwQEby2+EBCQ0bogITZG4sNJMzgWGQgYRbH4gIJMzkWFUiYzbGYQMKMtgUEEvrSQgckdMY3KICIzcpYKCBhjscCAQnz3BYFSOhOCx2QEL0ROiBh3kfogIS5H6EDEuZ/hA5I6MAIHZAQvBY3oAKe1Pq6GPCkXd758U/sAJe134ydS1jgX7pxnnTPTuiArzarRQ5ICJ57dkDEvby2owMSdnkjdEDCLq9FDkjY4b1EDkgwQgckeIkcYGcndEBo7IQOWB87oQNiH1AArIqdXR1gZwdQl39lTOwAOzsAsQMQO4B65E88tTUF7OwALv95drED7OwAtvzRnbnwzy4C2NkBdnW/ETu7O8DODuDGXZ3YAXZ2LmWBLbu6/9nZCR7wmNC5jAXUsvyCMbBgR2dnB5QHFO7dAYt2dXZ2gHKWe3fw7bk8unTfzs7lLDxk6FPf8zgwQHlAAVyw02m7uvtiZ3cHXNmOcZ8B7PAS7k2OG6sgDAnvZxwUn8AIRML7GAflY+9X8DBbF71+T2M/e/Ds8hC8S2ZiXNb5lMW5l/Ba7eyEDudgxGscB8R7wrmY8NrGAfFeIGFORiSEDmFJuFc/DorQIXgJMzLKL3SsO8fajNz5NLaFDh5/vl6/eRkh+ZXXJ5Rsnqv2e3aCANvnqv14556tsAgjeAvuud/8Ys+y9fFHifj2TJ7kD/3b38BZtDZixy0zeRKvaF7+pBwIavmDO5EHx88ygditD57Igditf1ordLDYq55/z+EIHbA1dn8L1RE5YGPsBAwoP8sOIHaA2AGIHVB7vxMudgBiByB2AGIHIHblPzsDYgcgdgBiB4gdgNgBiB3la0AgdgBiByB2AGIHIHYAYgeIHYDYAYgdgNgBiB2A2AGIHYDYAYgdIHZA+e1DsQMQOwCxAxA7ALEDEDsAsQPEDkDsAMQOQOwAxA5A7ADEDkDsoPzME2IHiB2A2OGSBMQOQOwAxA5A7IByr1fsAMQOQOwAsQMQOwCxAxA7oPz3E7EDEDsAsQMQOwCxA8QOQOwo/3UA55DYAYgdgNgBiB2A2AGIHZQnsogdIHYAYgcgdpT7LCB2AGIHIHYAYgflHjBiByB2gNjhkgPEDkDsAMQOQOyAci9Y7JyQgNgBiB2A2AFiByB2AGIHlKf9YudEBMQOQOwAxA5A7ACxozycwLkmdgBiByB2AGIHIHYAYleejoFzTuwAxA4QO1xOgNgBiB2A2AGIXblfB84/sQMQOwCxA5eyiB0gdgBih8sHEDsAsQNcZYidkwsQOwCxA35qSyB2AGIHiB3gEtYiUVWeyGJ+LZbggZm9ycsSgLhZSOzuMJMWFtHDDFpo0QMzZ+FFD/OFgyF8mB0cMOHDnOAgCh/mAQdX+JznOAkQQOcvThZE0fmH2JEUTOcKAAAAAAAAAAAAAAAAAAAAAO/xB9rDqg0LrPw6AAAAAElFTkSuQmCC",
  "jacket": "data:image/png;base64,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"
};
