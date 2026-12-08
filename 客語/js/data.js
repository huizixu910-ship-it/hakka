// 詞卡是供介面與創作流程示範的種子資料；發音、腔調差異和文化譯義請由講者複核。
const HAKKA_DICTIONARY = [
 {id:'w01',category:'山林風景',hanzi:'山',sixian:'sanˊ',hailu:'sanˋ',mandarin:'山',english:'mountain',japanese:'山（やま）',korean:'산（山）',rhyme:'an'},
 {id:'w02',category:'山林風景',hanzi:'風',sixian:'fungˊ',hailu:'fungˋ',mandarin:'風',english:'wind',japanese:'風（かぜ）',korean:'바람（風）',rhyme:'ung'},
 {id:'w03',category:'山林風景',hanzi:'月光',sixian:'ngiedˋ gongˊ',hailu:'ngiedˋ gongˋ',mandarin:'月亮的光',english:'moonlight',japanese:'月明かり',korean:'달빛',rhyme:'ong'},
 {id:'w04',category:'親情記憶',hanzi:'阿婆',sixian:'aˊ poˇ',hailu:'aˇ poˇ',mandarin:'祖母、外婆（依家庭稱謂）',english:'grandmother',japanese:'おばあちゃん',korean:'할머니',rhyme:'o'},
 {id:'w05',category:'親情記憶',hanzi:'屋下',sixian:'vugˋ haˊ',hailu:'vugˋ haˇ',mandarin:'家裡、家中',english:'at home',japanese:'家の中',korean:'집 안',rhyme:'a'},
 {id:'w06',category:'心情牽掛',hanzi:'想',sixian:'xiongˋ',hailu:'siongˋ',mandarin:'思念、想起',english:'to miss; to think of',japanese:'思う・恋しく思う',korean:'그리워하다',rhyme:'iong'},
 {id:'w07',category:'日常滋味',hanzi:'茶',sixian:'caˇ',hailu:'caˇ',mandarin:'茶',english:'tea',japanese:'お茶',korean:'차（茶）',rhyme:'a'},
 {id:'w08',category:'日常滋味',hanzi:'食飯',sixian:'siidˋ ponˊ',hailu:'shidˋ ponˇ',mandarin:'吃飯',english:'to have a meal',japanese:'ご飯を食べる',korean:'밥을 먹다',rhyme:'an'},
 {id:'w09',category:'時間流轉',hanzi:'日頭',sixian:'ngidˋ teuˇ',hailu:'ngidˋ teuˇ',mandarin:'太陽',english:'sun',japanese:'太陽（たいよう）',korean:'해（太陽）',rhyme:'eu'},
 {id:'w10',category:'時間流轉',hanzi:'天光',sixian:'tienˊ gongˊ',hailu:'tienˇ gongˋ',mandarin:'天亮、清晨',english:'daybreak',japanese:'夜明け',korean:'동틀 녘',rhyme:'ong'},
 {id:'w11',category:'親情記憶',hanzi:'細人仔',sixian:'seˋ nginˇ eˋ',hailu:'seˇ nginˇ eˋ',mandarin:'小孩子',english:'child; little one',japanese:'子ども',korean:'아이',rhyme:'e'},
 {id:'w12',category:'山林風景',hanzi:'落雨',sixian:'logˋ iˋ',hailu:'logˋ rhiˊ',mandarin:'下雨',english:'to rain',japanese:'雨が降る',korean:'비가 오다',rhyme:'i'}
];
const SONG_IDEAS=[
 {theme:'山城夜車',title:'末班車過隧道',prompt:'車窗外的燈一盞一盞退遠了。寫一個人把沒說出口的話，留給熟悉的山路。',rhymes:['山','彎','慢','返'],verse:'車窗外的燈火，像誰留在山腳的話。'},
 {theme:'阿婆的菜園',title:'菜園裡的四季',prompt:'從一種菜的氣味寫起，讓阿婆的叮嚀、日常手勢和季節一起回到歌裡。',rhymes:['菜','愛','在','來'],verse:'阿婆彎腰種下的，不只是菜，也是等我回家的心意。'},
 {theme:'異鄉打拚',title:'寄回家的月光',prompt:'想像深夜收工後打開手機，家人的一句問候，如何讓陌生城市忽然有了方向。',rhymes:['光','鄉','望','長'],verse:'異鄉的月光很亮，照著我想家的方向。'},
 {theme:'茶山晨霧',title:'霧散以前',prompt:'晨霧還沒散，茶葉沾著露水。捕捉一天剛開始時，安靜又有盼望的聲音。',rhymes:['露','路','住','暮'],verse:'山嵐慢慢行過茶園，我把今天唱給清晨聽。'},
 {theme:'老街的午後',title:'騎樓下个風',prompt:'從老街騎樓下吹過的風，寫那些店面、招呼聲，以及慢慢改變的生活。',rhymes:['街','鞋','來','懷'],verse:'騎樓下个風，吹過舊招牌也吹過新夢。'},
 {theme:'回家的路',title:'轉屋下',prompt:'描寫一趟回家的路：熟悉的轉彎、沿途的聲音，和有人等門的感覺。',rhymes:['家','下','話','花'],verse:'轉過那條山路，就聽見屋下有人喊我。'},
 {theme:'河壩邊个夏天',title:'水聲還記得',prompt:'把童年夏日放進河水聲裡，寫長大後再走回原地時，哪些事變了、哪些還在。',rhymes:['水','歲','回','吹'],verse:'河壩邊的水聲，還記得我們那年不肯回家。'},
 {theme:'一封沒寄出的信',title:'寫分你看',prompt:'把想說卻沒寄出的話寫成副歌，讓停頓、空白和重複的句子也參與演唱。',rhymes:['信','等','聲','人'],verse:'信紙摺了又開，名字寫好幾遍還沒寄出。'}
];
const GENRES=[
 {name:'Indie Folk 民謠',prompt:'Hakka indie folk, warm acoustic guitar fingerpicking, organic percussion'},
 {name:'City Pop 都會復古',prompt:'Hakka city pop, shimmering electric piano, chorus guitar, nostalgic synth bass'},
 {name:'Lo-fi Hip-hop 嘻哈',prompt:'Hakka lo-fi hip-hop, dusty vinyl texture, mellow piano loop, laid-back beat'},
 {name:'民謠搖滾',prompt:'Hakka folk rock, acoustic guitar, dynamic live drums, anthemic chorus'},
 {name:'R&B 節奏藍調',prompt:'Hakka contemporary R&B, warm electric piano, syncopated groove, soulful harmony'},
 {name:'Boom Bap 嘻哈',prompt:'Hakka boom bap hip-hop, punchy sampled drums, upright bass, rhythmic vocal flow'},
 {name:'抒情流行',prompt:'Hakka heartfelt pop ballad, piano and strings, spacious emotional chorus'},
 {name:'Dream Pop 夢幻流行',prompt:'Hakka dream pop, reverb-drenched guitar, airy synth pads, floating atmosphere'}
];
const MOODS=['懷念・柔和','清新・有盼望','寂寞・克制','溫暖・團圓','自在・輕快','堅定・昂揚','朦朧・夢幻','深情・內斂'];
