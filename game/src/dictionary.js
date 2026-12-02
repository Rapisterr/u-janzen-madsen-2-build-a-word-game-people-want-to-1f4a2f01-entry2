// Word Snake — the dictionary. A hand-written list of common English
// words, 3 to 7 letters long, that the snake can eat. Only words in this
// list score; everything else is a miss.
export const WORDS = [
  // 3 letters
  'CAT', 'DOG', 'SUN', 'RUN', 'FUN', 'TOP', 'BOX', 'RED', 'BIG', 'SKY',
  'SEA', 'EGG', 'PIG', 'COW', 'HEN', 'ANT', 'BEE', 'BAT', 'RAT', 'FOX',
  'OWL', 'MAP', 'CAR', 'BUS', 'HAT', 'CAP', 'BED', 'CUP', 'TEA', 'PIE',
  'JAM', 'ICE', 'KEY', 'DOT', 'WIN', 'ZIP', 'JOY', 'HOP', 'POP', 'SAD',
  'MAD', 'BAD', 'WET', 'DRY', 'HOT', 'COL', 'ARM', 'LEG', 'EYE', 'EAR',
  'TOE', 'LIP', 'JAW', 'RIB', 'FIT', 'SIT', 'EAT', 'SIP', 'NAP', 'ASK',
  'TRY', 'USE', 'PAY', 'BUY', 'SEE', 'SAY', 'GET', 'GOT', 'LET', 'PUT',
  'CUT', 'HIT', 'LOT', 'NET', 'WEB', 'INK', 'GAP', 'FOG', 'LOG', 'MUD',
  // 4 letters
  'WORD', 'GAME', 'PLAY', 'SNAKE', 'COIL', 'FANG', 'SLIDE', 'CREEP',
  'BIRD', 'FISH', 'BEAR', 'WOLF', 'LION', 'FROG', 'DUCK', 'GOAT', 'DEER',
  'TREE', 'LEAF', 'FLOW', 'BLOOM', 'SEED', 'ROOT', 'ROSE', 'LILY', 'FERN',
  'BOOK', 'PAGE', 'READ', 'SONG', 'TUNE', 'BEAT', 'DRUM', 'FIRE', 'WIND',
  'RAIN', 'SNOW', 'STAR', 'MOON', 'DUSK', 'DAWN', 'GLOW', 'BALL', 'KICK',
  'JUMP', 'SWIM', 'RACE', 'GOLF', 'KITE', 'TOYS', 'DOLL', 'CAKE', 'SOUP',
  'RICE', 'CORN', 'BEAN', 'MILK', 'SALT', 'PLUM', 'PEAR', 'KIWI', 'LIME',
  'MINT', 'HERB', 'SPICE', 'DOOR', 'WALL', 'ROOF', 'ROOM', 'DESK', 'LAMP',
  'BELL', 'ROAD', 'PATH', 'TOWN', 'CITY', 'FARM', 'BARN', 'SHOP', 'FAST',
  'SLOW', 'SOFT', 'HARD', 'WARM', 'COOL', 'DEEP', 'HIGH', 'LOW', 'FREE',
  'TRUE', 'KIND', 'CALM', 'BRAVE', 'WISE', 'TIME', 'WEEK', 'YEAR', 'HOUR',
  'NOON', 'LOVE', 'HOPE', 'WISH', 'LUCK', 'FATE', 'SOUL', 'MIND', 'GOLD',
  'IRON', 'STONE', 'SAND', 'CLAY', 'WOOD', 'HAPPY', 'NIGHT', 'DREAM',
  // 5 letters
  'APPLE', 'GRAPE', 'LEMON', 'MANGO', 'PEACH', 'BERRY', 'HONEY', 'SUGAR',
  'BREAD', 'PIZZA', 'PASTA', 'STEAK', 'SALAD', 'TIGER', 'EAGLE', 'HORSE',
  'MOUSE', 'SHEEP', 'OCEAN', 'RIVER', 'FOREST', 'DESERT', 'ISLAND',
  'BEACH', 'WAVES', 'CLOUD', 'STORM', 'LIGHT', 'FLAME', 'EMBER', 'SMOKE',
  'ASHES', 'DANCE', 'MUSIC', 'PIANO', 'GUITAR', 'MAGIC', 'SPELL', 'WITCH',
  'DRAGON', 'CASTLE', 'KNIGHT', 'QUEEN', 'KINGS', 'CROWN', 'SWORD',
  'SHIELD', 'ARMOR', 'BATTLE', 'SMILE', 'LAUGH', 'HAPPY', 'PROUD',
  'QUICK', 'CLEVER', 'BRIGHT', 'SHARP', 'SMART', 'STRONG', 'GENTLE',
  'WATER', 'EARTH', 'PLANT', 'GARDEN', 'FLOWER', 'PETAL', 'MEADOW',
  'WINTER', 'SUMMER', 'SPRING', 'AUTUMN', 'SEASON', 'TRAVEL', 'PILOT',
  'SAILOR', 'ROCKET', 'PLANET', 'GALAXY', 'COSMOS', 'COMET', 'METEOR',
  'CIRCLE', 'SQUARE', 'PUZZLE', 'RIDDLE', 'SECRET', 'JEWEL', 'PEARL',
  'SNAKES', 'SNAKY', 'SCALE', 'SLITHER',
  // 6 letters
  'BANANA', 'ORANGE', 'CHERRY', 'COOKIE', 'CANDY', 'MUFFIN', 'BUTTER',
  'CHEESE', 'DINNER', 'MONKEY', 'COBRA', 'PYTHON', 'VIPER', 'TURTLE',
  'LIZARD', 'SPIDER', 'BEETLE', 'RAINBOW', 'SUNSET', 'SUNRISE', 'MORNING',
  'EVENING', 'HARVEST', 'STREAM', 'VOLCANO', 'TRUMPET', 'MELODY',
  'RHYTHM', 'CHORUS', 'CONCERT', 'BRIDGE', 'TOWER', 'PALACE', 'TEMPLE',
  'MARKET', 'VILLAGE', 'LETTER', 'NUMBER', 'STORY', 'LEGEND', 'MYSTERY',
  'JEWELS', 'FRIEND', 'FAMILY', 'MOTHER', 'FATHER', 'SISTER', 'BROTHER',
  'GIRAFFE', 'PENGUIN', 'OSTRICH', 'SPARROW', 'FALCON', 'CRYSTAL',
  'DIAMOND', 'EMERALD', 'TREASURE', 'BALLOON', 'LANTERN', 'CANDLE',
  'MIRROR', 'PICTURE', 'ROBOTS', 'ROBOT',
  // 7 letters
  'SUNSHINE', 'FIREFLY', 'LEOPARD', 'CHEETAH', 'JAGUAR', 'JOURNEY',
  'BALLOON', 'LANTERN', 'PICTURE', 'SCIENCE', 'HISTORY', 'NETWORK',
  'CARNIVAL', 'FESTIVAL', 'HOLIDAY', 'BIRTHDAY', 'ADVENTURE', 'DISCOVER',
  'EXPLORE', 'CURIOUS', 'PROGRAM', 'COMPUTE',
];

export const WORD_SET = new Set(WORDS.filter((w) => w.length >= 3 && w.length <= 7));

export function isWord(text) {
  return WORD_SET.has(text.toUpperCase());
}
