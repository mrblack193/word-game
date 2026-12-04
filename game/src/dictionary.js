// Tidewords dictionary: a few hundred common English words, written into the
// game so it needs no network. Neighbors (words that differ in exactly one
// letter) are precomputed once, so every tide wave is solvable and every
// hint exists.

const FOUR = [
  'able','acid','aged','also','area','army','away','baby','back','bake','ball','band','bank','bare','bark','barn','base','bath','bear','beat','been','beer','bell','belt','bend','best','bike','bill','bind','bird','bite','blow','blue','boat','body','boil','bold','bolt','bone','book','boot','bore','born','boss','both','bowl','bulk','bull','bump','burn','bury','bush','busy',
  'cage','cake','calf','call','calm','came','camp','cane','card','care','cart','case','cash','cast','cave','cell','chap','chat','chef','chin','chip','chop','city','clad','clam','clap','claw','clay','clip','club','clue','coal','coat','code','coil','coin','cold','colt','comb','come','cook','cool','cope','copy','cord','core','cork','corn','cost','cozy','crab','crew','crop','crow','cube','cult','curb','cure','curl','cute',
  'dame','damp','dare','dark','dart','dash','data','date','dawn','days','dead','deaf','deal','dear','debt','deck','deed','deep','deer','deli','demo','dent','deny','desk','dial','dice','diet','dime','dine','ding','dirt','dish','disk','dive','dock','does','doll','dome','done','doom','door','dose','dots','dove','down','drag','draw','drip','drop','drum','duck','dude','dull','dump','dune','dusk','dust','duty',
  'each','earn','ease','east','easy','echo','edge','edit','else','emit','ends','epic','even','ever','evil','exam','exit',
  'face','fact','fade','fail','fair','fake','fall','fame','fare','farm','fast','fate','fear','feat','feed','feel','feet','fell','felt','fern','file','fill','film','find','fine','fire','firm','fish','fist','five','flag','flap','flat','flaw','flee','flip','flow','foam','foil','fold','folk','fond','font','food','fool','foot','ford','fork','form','fort','foul','four','free','frog','from','fuel','full','fund','funk','fuse',
  'gain','gala','game','gate','gaze','gear','gems','gift','girl','give','glad','glow','glue','goal','goat','goes','gold','golf','gone','good','gore','grab','gram','gray','grid','grin','grip','grit','grow','grub','gulf','gull','gulp','gust',
  'hail','hair','half','hall','halt','hand','hang','hard','harm','harp','hash','hate','hats','have','hawk','haze','head','heal','heap','hear','heat','heel','held','hell','helm','help','herb','here','hero','hide','high','hike','hill','hint','hire','hiss','hold','hole','holy','home','hone','hood','hook','hope','horn','hose','host','hour','howl','huge','hull','hunt','hurt','hush','husk',
  'icon','idea','idle','inch','into','iron','item',
  'jazz','jeep','jest','jets','jobs','join','joke','jolt','jump','junk','just',
  'keen','keep','kick','kids','kill','kind','king','kiss','kite','knee','knew','knit','knob','knot','know',
  'lace','lack','lady','laid','lake','lamb','lamp','land','lane','lash','last','late','lava','lawn','lazy','lead','leaf','leak','lean','leap','left','lend','lens','less','liar','lice','lick','life','lift','like','limb','lime','limp','line','link','lion','lips','list','live','load','loaf','loan','lock','loft','logo','loin','lone','long','look','loom','loop','loot','lord','lore','lose','loss','lost','loud','love','luck','lump','lung','lure','lush','lynx',
  'made','maid','mail','main','make','male','mall','mane','many','mark','mars','mash','mask','mass','mast','mate','math','maze','meal','mean','meat','meek','meet','melt','memo','mend','menu','mere','mesh','mess','mice','mild','mile','milk','mill','mime','mind','mine','mint','mire','miss','mist','mite','mode','mold','mole','monk','mood','moon','moor','more','moss','most','moth','move','much','mule','muse','mush','musk','must','mute','myth',
  'nail','name','navy','near','neat','neck','need','nest','nets','news','next','nice','nick','nine','node','none','noon','norm','nose','note','noun','nude','null','numb','nuts',
  'obey','odds','odor','oils','oily','okay','omen','once','only','onto','open','oral','oven','over','owed','owns',
  'pace','pack','pact','page','paid','pail','pain','pair','pale','palm','pane','pang','park','part','pass','past','path','peak','pear','peek','peel','peer','pelt','pens','perk','pest','pets','pick','pier','pigs','pile','pill','pine','pink','pins','pipe','pity','plan','play','plea','plot','plow','plug','plum','plus','poem','poet','poke','pole','poll','polo','pond','pony','pool','poor','pope','pore','pork','port','pose','post','pots','pour','pray','prep','prey','prim','prod','prom','prop','pull','pulp','pump','punk','pure','push','puts',
  'quiz',
  'race','rack','rage','raid','rail','rain','rake','ramp','rank','rant','rare','rash','rate','rats','rave','read','real','reap','rear','reed','reef','reel','rein','rent','rest','rice','rich','ride','rift','ring','riot','ripe','rise','risk','road','roam','roar','robe','rock','rode','role','roll','roof','room','root','rope','rose','rosy','rude','ruin','rule','rung','runs','rush','rust','ruth',
  'sack','safe','sage','said','sail','sake','sale','salt','same','sand','sane','sang','sank','sash','sass','save','says','seal','seam','seat','seed','seek','seem','seen','seep','self','sell','send','sent','sets','sewn','shed','shoe','shop','shot','show','shut','sick','side','sigh','sign','silk','sill','sing','sink','sire','site','size','skew','skin','skip','slab','slam','slap','sled','slim','slip','slot','slow','slug','snap','snip','snow','soak','soap','soar','sock','soda','sofa','soft','soil','sold','sole','some','song','soon','sore','sort','soul','soup','sour','span','spar','spin','spot','star','stay','stem','step','stew','stir','stop','stub','stud','such','suit','sunk','sure','surf','swan','swap','sway','swim',
  'tack','tail','take','tale','talk','tall','tame','tank','tape','task','taxi','teak','team','tear','teem','teen','tell','tend','tent','term','test','text','than','that','thaw','them','then','they','thin','this','tick','tide','tidy','tied','tier','ties','tile','till','tilt','time','tiny','tire','toad','told','toll','tomb','tone','took','tool','toot','tore','torn','toss','tour','town','trap','tray','tree','trek','trim','trip','true','tube','tuft','tune','turf','turn','tusk','twin','type',
  'ugly','undo','unit','upon','urge','used','user',
  'vale','vamp','vans','vase','vast','vein','vent','verb','very','vest','veto','vial','vice','view','vine','visa','void','volt','vote',
  'wade','wage','wail','wait','wake','walk','wall','wand','want','ward','warm','warn','warp','wart','wash','wasp','wave','waxy','weak','wear','weed','week','weep','weld','well','went','were','west','what','when','whip','wide','wife','wild','will','wilt','wind','wine','wing','wink','wipe','wire','wise','wish','with','wolf','wood','wool','word','wore','work','worm','worn','wrap',
  'yard','yarn','year','yell','yoga','yoke','your',
  'zeal','zero','zest','zinc','zone','zoom',
];

const FIVE = [
  'about', 'above', 'abuse', 'actor', 'acute', 'admit', 'adopt', 'adore', 'adorn', 'adult', 'after', 'again', 'agent', 'agile', 'agree', 'ahead', 'alarm', 'album', 'alert', 'algae', 'alien', 'align', 'alike', 'alive', 'alley', 'allow', 'alloy', 'alone', 'aloud', 'alpha', 'altar', 'alter', 'amber', 'amend', 'amuse', 'angel', 'anger', 'angle', 'angry', 'ankle', 'annex', 'annoy', 'anvil', 'apart', 'apple', 'apply', 'apron', 'aptly', 'arbor', 'ardor', 'arena', 'argue', 'arise', 'armor', 'aroma', 'arose', 'array', 'arrow', 'arson', 'ashen', 'aside', 'askew', 'aspen', 'asset', 'atlas', 'atoll', 'atone', 'attic', 'audio', 'audit', 'avail', 'avert', 'avoid', 'await', 'awake', 'award', 'aware', 'awful', 'awoke', 'axiom', 'azure', 'bacon', 'badge', 'badly', 'bagel', 'baker', 'balmy', 'banal', 'bandy', 'barge', 'baron', 'baste', 'batch', 'bathe', 'baton', 'bawdy', 'bayou', 'beach', 'beady', 'beast', 'beefy', 'began', 'begin', 'begun', 'beige', 'being', 'belch', 'belie', 'belle', 'belly', 'below', 'bench', 'beret', 'berry', 'berth', 'beset', 'bevel', 'bezel', 'bible', 'bicep', 'bigot', 'bilge', 'billy', 'binge', 'bingo', 'biome', 'birch', 'birth', 'bison', 'bitty', 'black', 'blade', 'blame', 'bland', 'blank', 'blare', 'blast', 'blaze', 'bleak', 'bleat', 'bleed', 'bleep', 'blend', 'bless', 'blimp', 'blind', 'blink', 'bliss', 'blitz', 'bloat', 'block', 'bloke', 'blond', 'blood', 'bloom', 'blown', 'blues', 'bluff', 'blunt', 'blurt', 'blush', 'board', 'boast', 'bobby', 'bogey', 'boggy', 'bogus', 'bolts', 'boned', 'bones', 'bongo', 'bonny', 'bonus', 'booby', 'books', 'boost', 'booth', 'booty', 'booze', 'borax', 'borer', 'borne', 'bosom', 'bossy', 'botch', 'bough', 'bound', 'bowed', 'bowel', 'bower', 'bowls', 'boxed', 'boxer', 'boxes', 'brace', 'bract', 'brads', 'braid', 'brain', 'brake', 'brand', 'brash', 'brass', 'brats', 'brave', 'bravo', 'brawl', 'brawn', 'brays', 'bread', 'break', 'breed', 'briar', 'bribe', 'brick', 'bride', 'brief', 'brine', 'bring', 'brink', 'briny', 'brisk', 'broad', 'broil', 'broke', 'brood', 'brook', 'broom', 'broth', 'brown', 'brunt', 'brush', 'brute', 'bubba', 'buddy', 'budge', 'buffs', 'buggy', 'bugle', 'build', 'built', 'bulbs', 'bulge', 'bulky', 'bulls', 'bully', 'bumps', 'bumpy', 'bunch', 'bunko', 'bunny', 'bunts', 'buoys', 'burbs', 'burgs', 'burke', 'burly', 'burns', 'burnt', 'burps', 'burrs', 'burse', 'burst', 'busby', 'bushy', 'busts', 'busty', 'butte', 'butts', 'buxom', 'buyer', 'bylaw', 'cabin', 'cable', 'cacao', 'cache', 'cacti', 'caddy', 'cadet', 'caged', 'cages', 'cagey', 'cairn', 'caked', 'cakes', 'calfs', 'calls', 'calms', 'calve', 'camel', 'cameo', 'camps', 'canal', 'candy', 'caned', 'canes', 'canny', 'canoe', 'canon', 'canto', 'caped', 'caper', 'capes', 'caput', 'carat', 'cards', 'cared', 'carer', 'cares', 'caret', 'cargo', 'carol', 'carom', 'carry', 'carte', 'carts', 'carve', 'cased', 'cases', 'casks', 'caste', 'casts', 'catch', 'cater', 'catty', 'caulk', 'cause', 'caved', 'caver', 'caves', 'cavil', 'cease', 'cedar', 'ceded', 'cedes', 'ceiba', 'ceili', 'ceils', 'cello', 'cells', 'celts', 'cense', 'cents', 'cerci', 'cered', 'ceres', 'ceria', 'ceric', 'cerin', 'cerne', 'ceros', 'certo', 'certs', 'cerus', 'ceryl', 'cesar', 'cesti', 'cests', 'cetyl', 'cevit', 'chaco', 'chads', 'chafe', 'chaff', 'chaga', 'chain', 'chair', 'chalk', 'champ', 'chant', 'chaos', 'chaps', 'chard', 'chark', 'charm', 'chart', 'chary', 'chase', 'chasm', 'chats', 'chaws', 'cheap', 'cheat', 'check', 'cheek', 'cheep', 'cheer', 'chefs', 'chela', 'chelp', 'cheme',
];

export const WORDS_BY_LENGTH = { 4: FOUR, 5: FIVE };
export const WORD_SETS = { 4: new Set(FOUR), 5: new Set(FIVE) };

// neighborsByPosition[word][position] = list of words differing only there.
export const neighborsByPosition = {};
for (const list of [FOUR, FIVE]) {
  for (const word of list) neighborsByPosition[word] = word.split('').map(() => []);
  for (const word of list) {
    for (let pos = 0; pos < word.length; pos++) {
      const pattern = word.slice(0, pos) + '*' + word.slice(pos + 1);
      for (const other of list) {
        if (other === word) continue;
        if (other.slice(0, pos) + '*' + other.slice(pos + 1) === pattern) {
          neighborsByPosition[word][pos].push(other);
        }
      }
    }
  }
}

export function isKnownWord(word) {
  const set = WORD_SETS[word.length];
  return Boolean(set && set.has(word));
}

export function neighborsAt(word, position) {
  return neighborsByPosition[word]?.[position] ?? [];
}

export function totalNeighbors(word) {
  return (neighborsByPosition[word] ?? []).reduce((sum, list) => sum + list.length, 0);
}
