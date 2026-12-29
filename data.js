// Huaxia 5000 corpus: bilingual, source-grounded episode summaries.
// Dates before the Western Zhou are conventional/approximate and marked as such.
export const TOPICS = [
  { id:"yu", era:"Xia (legendary origins)", year:"c. 21st century BCE (traditional dating)", titleEn:"Yu the Great Tames the Floods", titleZh:"大禹治水",
    figures:["Yu 禹","Shun 舜"], keywords:["yu","flood","xia","大禹","治水","夏"],
    summaryEn:"Yu succeeded where his father Gun failed: instead of damming the floodwaters, he dredged channels and led the water to the sea over thirteen years, passing his own home three times without entering. The story marks the shift from tribal legend toward hereditary kingship, as Yu's son Qi founded the Xia line.",
    summaryZh:"鲧用堵，禹用疏：开渠导水入海，十三年三过家门而不入。治水成功后，禹的儿子启继位，禅让走向家天下。",
    sources:["Shiji 史记·夏本纪","Shangshu 尚书·禹贡"], factNote:"Flood-control core is early tradition; exact dates are not verifiable.", misconceptionEn:"Yu did not literally map all of China: the Yu Gong geography is a later idealised text, and the flood story has no verifiable date.", misconceptionZh:"大禹并非真把全国山川都勘定一遍：《禹贡》是后世理想化文本，治水年代也无法确证。" },
  { id:"qi", era:"Xia", year:"c. 21st century BCE (traditional dating)", titleEn:"Qi and the Hereditary Throne", titleZh:"夏启家天下",
    figures:["Qi 启","Yi 益"], keywords:["qi","xia","hereditary","夏启","家天下","禅让"],
    summaryEn:"After Yu's death, his son Qi took the throne instead of the designated successor Yi. 'All under heaven belongs to one family' replaced abdication to the worthy — the founding moment of dynastic China, and a pattern every later dynasty inherited.",
    summaryZh:"禹死后儿子启继位，禅让制终结，家天下开始，中国王朝政治的原点。",
    sources:["Shiji 史记·夏本纪"], factNote:"Traditional account; Xia archaeology remains debated.", misconceptionEn:"The 'abdication to the worthy' golden age may itself be a later ideal; other early accounts say Qi seized power from Yi by force.", misconceptionZh:"禅让的黄金时代可能本身就是后世理想；另有早期记载说启是从益手中夺位。" },
  { id:"tang", era:"Shang", year:"c. 1600 BCE", titleEn:"Tang Overthrows the Xia", titleZh:"商汤灭夏",
    figures:["Tang 汤","Jie 桀","Yi Yin 伊尹"], keywords:["tang","shang","jie","商汤","灭夏","鸣条"],
    summaryEn:"Tang of Shang, advised by Yi Yin, defeated the tyrannical Jie of Xia at Mingtiao. The Shang justified regime change with the Mandate of Heaven idea in embryo: a ruler who loses virtue loses the right to rule.",
    summaryZh:"商汤在伊尹辅佐下于鸣条击败夏桀，商朝建立，天命观萌芽。",
    sources:["Shiji 史记·殷本纪","Shangshu 尚书·汤誓"], factNote:"Battle details are traditional; Shang bronze-age state is archaeologically real.", misconceptionEn:"Jie's cartoon tyranny was polished by later moralising history; the Shang victory was also a long political build-up, not one righteous battle.", misconceptionZh:"夏桀的暴君形象经后世道德化史学加工；商的胜利也是长期政治积累，不只是一场正义之战。" },
  { id:"pangeng", era:"Shang", year:"c. 1300 BCE", titleEn:"Pan Geng Moves the Capital to Yin", titleZh:"盘庚迁殷",
    figures:["Pan Geng 盘庚"], keywords:["pan geng","yin","capital","盘庚","迁殷","安阳"],
    summaryEn:"Facing a declining state and resistant nobles, King Pan Geng moved the Shang capital to Yin (near modern Anyang). The move stabilized the dynasty for two and a half centuries — and left the oracle-bone archive that lets us read Shang history in its own words.",
    summaryZh:"盘庚力排众议迁都于殷，商朝由此稳定二百余年，甲骨文也出土于此。",
    sources:["Shangshu 尚书·盘庚","Shiji 史记·殷本纪"], factNote:"Yin ruins and oracle bones are excavated fact.", misconceptionEn:"The famous oracle bones mostly date from Wu Ding's reign after Pan Geng, not from Pan Geng's own archive.", misconceptionZh:"著名的甲骨文大多出自盘庚之后的武丁时期，并非盘庚本人的档案。" },
  { id:"fuhao", era:"Shang", year:"c. 13th century BCE", titleEn:"Fu Hao, Warrior Queen", titleZh:"妇好",
    figures:["Fu Hao 妇好","Wu Ding 武丁"], keywords:["fu hao","queen","general","妇好","武丁","女将军"],
    summaryEn:"Fu Hao, consort of King Wu Ding, led armies of over ten thousand, conducted state rituals, and owned her own estate. Her intact tomb at Anyang, found in 1976 with 1,928 objects, proved the oracle-bone records of a woman general were literal history.",
    summaryZh:"武丁王后妇好领兵过万、主持祭祀；1976年其墓完整出土，随葬品1928件，甲骨记载被实证。",
    sources:["Oracle bone inscriptions 甲骨卜辞","Anyang excavation reports 殷墟发掘报告"], factNote:"Tomb and inscriptions are excavated fact.", misconceptionEn:"Fu Hao was not a 'queen' in the modern sense: she was one of King Wu Ding's consorts who also led armies and performed rituals.", misconceptionZh:"妇好不是现代意义的女王：她是武丁的配偶之一，同时领军并主持祭祀。" },
  { id:"jiang", era:"Zhou transition", year:"c. 11th century BCE", titleEn:"Jiang Taigong, the Fisherman Strategist", titleZh:"姜太公",
    figures:["Jiang Shang 姜尚","King Wen 周文王"], keywords:["jiang","taigong","fishing","姜太公","渭水","文王"],
    summaryEn:"Jiang Shang fished by the Wei River with a straight hook, waiting not for fish but for a ruler worth serving. King Wen found him, and Jiang became the strategist who helped Zhou overthrow Shang and founded the state of Qi.",
    summaryZh:"姜太公渭水垂钓等明主，文王拜为师，后助周灭商、封于齐。",
    sources:["Shiji 史记·齐太公世家"], factNote:"Meeting story is traditional; Jiang as Zhou founder-figure is early.", misconceptionEn:"The straight fishhook is later folklore; early sources do not describe Jiang Taigong fishing that way, and his age of eighty is unverifiable.", misconceptionZh:"直钩钓鱼是后世传说，早期史料没有这样写；他八十岁出山也无法确证。" },
  { id:"muye", era:"Zhou", year:"c. 1046 BCE", titleEn:"The Battle of Muye", titleZh:"牧野之战",
    figures:["King Wu 周武王","King Zhou 商纣王"], keywords:["muye","wu","zhou","牧野","武王伐纣"],
    summaryEn:"At dawn at Muye, King Wu's Zhou army faced the Shang host — whose front ranks, enslaved soldiers, turned their spears around. Six centuries of Shang ended in a morning. Troop numbers in later texts are exaggerated; the defection is the documented core.",
    summaryZh:"牧野清晨，商军前锋倒戈，六百年商朝一朝而亡。后世兵力数字多夸张，倒戈是核心史实。",
    sources:["Shangshu 尚书·牧誓","Shiji 史记·周本纪"], factNote:"Date c.1046 BCE is the scholarly consensus estimate.", misconceptionEn:"Mencius himself warned not to fully trust the Shangshu account of Muye; the huge Zhou army and rivers of blood are rhetorical, and 1046 BCE is a conventional date.", misconceptionZh:"孟子就说过《武成》不可尽信；周军人数与血流漂杵是修辞，公元前1046年也是推定年代。" },
  { id:"zhougong", era:"Western Zhou", year:"c. 1042-1035 BCE", titleEn:"The Duke of Zhou Holds the Realm", titleZh:"周公摄政",
    figures:["Duke of Zhou 周公","King Cheng 周成王"], keywords:["duke of zhou","regent","luoyi","周公","摄政","洛邑"],
    summaryEn:"When King Wu died young, his brother the Duke of Zhou ruled as regent for seven years, crushed a rebellion of royal uncles, built the eastern capital Luoyi, and then handed power back to King Cheng. The rites-and-music order he shaped defined Chinese political ideals for millennia.",
    summaryZh:"武王早逝，周公摄政七年，平三监之乱、营建洛邑、制礼作乐，后还政成王。",
    sources:["Shangshu 尚书·金縢","Shiji 史记·鲁周公世家"], factNote:"Regency and Luoyi are documented; details vary by source.", misconceptionEn:"Whether the Duke of Zhou actually took the royal title while regent was already disputed in antiquity; the 'spitting out food to greet guests' scenes are later embellishment.", misconceptionZh:"周公摄政时是否称王，古代就有争论；吐哺握发的场景是后世加工。" },
  { id:"guanzhong", era:"Spring and Autumn", year:"685-645 BCE", titleEn:"Guan Zhong, First Chancellor", titleZh:"管仲相齐",
    figures:["Guan Zhong 管仲","Duke Huan of Qi 齐桓公"], keywords:["guan zhong","qi","hegemon","管仲","齐桓公","霸主"],
    summaryEn:"Guan Zhong once shot at Duke Huan's belt hook; the duke hired him anyway. Guan Zhong's reforms — state salt and iron monopolies, administrative districts, 'honor the king, repel the barbarians' — made Qi the first hegemon of the Spring and Autumn period.",
    summaryZh:"管仲曾射中桓公衣带钩，桓公不计前嫌拜为相；改革使齐国成为春秋首霸。",
    sources:["Shiji 史记·管晏列传","Zuozhuan 左传"], factNote:"Reforms documented; anecdotes partly traditional.", misconceptionEn:"The book Guanzi was compiled over centuries, so not every reform credited to Guan Zhong is his own writing or invention.", misconceptionZh:"《管子》是数百年间汇编成书，归到管仲名下的改革并非全是他亲著或首创。" },
  { id:"chengpu", era:"Spring and Autumn", year:"632 BCE", titleEn:"Chengpu: Retreating Three Stages", titleZh:"城濮之战",
    figures:["Duke Wen of Jin 晋文公","King Cheng of Chu 楚成王"], keywords:["chengpu","jin","chu","城濮","退避三舍","晋文公"],
    summaryEn:"Duke Wen of Jin honored an old promise by retreating ninety li before Chu — not from kindness, but to lure the overextended Chu army into a prepared trap at Chengpu. Jin's victory made it the new hegemon and checked Chu's northward expansion for a generation.",
    summaryZh:"晋文公退避三舍不是仁义，是诱敌深入；城濮大胜，晋成霸主，楚北进受阻。",
    sources:["Zuozhuan 左传·僖公二十八年"], factNote:"Well documented in Zuozhuan.", misconceptionEn:"Retreating 'three stages' was not cowardice: Jin was repaying an old promise to Chu, then chose the battlefield.", misconceptionZh:"退避三舍不是怯战：晋国是兑现对楚国的旧承诺，顺便选定战场。" },
  { id:"confucius", era:"Spring and Autumn", year:"551-479 BCE", titleEn:"Confucius, Unemployed for 14 Years", titleZh:"孔子周游列国",
    figures:["Confucius 孔子"], keywords:["confucius","analects","孔子","论语","周游列国"],
    summaryEn:"Confucius wandered among the states for fourteen years seeking a ruler who would employ his ideas; none did. Back in Lu he taught students and edited the classics — the work that shaped Chinese civilization for 2,500 years happened because politics rejected him.",
    summaryZh:"孔子周游列国14年无人用他，回鲁国办学编书，反而影响中国2500年。",
    sources:["Analects 论语","Shiji 史记·孔子世家"], factNote:"Life dates conventional; travels documented in early sources.", misconceptionEn:"Confucius did not write the Analects; it was compiled by disciples and their students, and his fourteen years abroad were not one continuous tour.", misconceptionZh:"《论语》不是孔子亲著，而是弟子及再传弟子汇编；他十四年在外也并非一次不间断的旅行。" },
  { id:"goujian", era:"Spring and Autumn / Warring States", year:"494-473 BCE", titleEn:"Goujian's Twenty-Two Years of Revenge", titleZh:"勾践卧薪尝胆",
    figures:["Goujian 勾践","Fuchai 夫差","Fan Li 范蠡"], keywords:["goujian","yue","wu","勾践","卧薪尝胆","越国"],
    summaryEn:"Defeated and humiliated by Wu, King Goujian of Yue endured servitude, rebuilt his state in secret for over two decades, and destroyed Wu in 473 BCE. Tasting gall is recorded history; sleeping on brushwood is later embellishment, and Xi Shi's role has no early source.",
    summaryZh:"勾践败于吴，忍辱二十余年暗中复国，公元前473年灭吴。尝胆有据，卧薪是后世加工，西施献吴无正史。",
    sources:["Shiji 史记·越王勾践世家","Guoyu 国语·越语"], factNote:"Gall-tasting documented; brushwood and Xi Shi are later tradition.", misconceptionEn:"Early sources mention Goujian tasting gall, not sleeping on brushwood; the brushwood half of the idiom was added centuries later.", misconceptionZh:"早期史料只说勾践尝胆，不说卧薪；卧薪是数百年后才添上的。" },
  { id:"shangyang", era:"Warring States", year:"356-338 BCE", titleEn:"Shang Yang's Reforms", titleZh:"商鞅变法",
    figures:["Shang Yang 商鞅","Duke Xiao of Qin 秦孝公"], keywords:["shang yang","qin","reform","商鞅","变法","徙木立信"],
    summaryEn:"Shang Yang moved a pole at the south gate and paid fifty gold to whoever carried it north — credibility first, then law. His reforms (household registration, military merit ranks, counties) turned Qin into a war machine, though he was torn apart by chariots after Duke Xiao died; the laws stayed.",
    summaryZh:"徙木立信后变法：户籍、军功爵、县制，秦成战争机器；商鞅虽车裂，其法不废。",
    sources:["Shiji 史记·商君列传"], factNote:"Reforms documented; pole anecdote traditional.", misconceptionEn:"Shang Yang did not invent reform from nothing: earlier Qin rulers had already begun changes, and he was executed after his patron Duke Xiao died, not for the reforms alone.", misconceptionZh:"商鞅不是从零发明改革：秦国此前已有变法苗头；他是在靠山秦孝公死后被杀，不全因变法本身。" },
  { id:"changping", era:"Warring States", year:"260 BCE", titleEn:"Changping: The Battle That Decided China", titleZh:"长平之战",
    figures:["Bai Qi 白起","Zhao Kuo 赵括","Lian Po 廉颇"], keywords:["changping","bai qi","zhao kuo","长平","白起","赵括","纸上谈兵"],
    summaryEn:"Qin and Zhao stalemated at Changping for years until Zhao replaced the defensive Lian Po with the untested Zhao Kuo, who attacked into Bai Qi's encirclement. Shiji records 400,000 Zhao prisoners killed afterward — the figure is likely inflated, but Zhao never recovered, and Qin's path to unification opened.",
    summaryZh:"长平对峙数年，赵以赵括换廉颇，冒进中白起包围。《史记》载坑杀四十万，数字或夸大，但赵国自此一蹶不振，秦统一之路打开。",
    sources:["Shiji 史记·白起王翦列传","Shiji 史记·赵世家"], factNote:"Battle and outcome documented; the 400,000 figure is Shiji's claim, debated by scholars.", misconceptionEn:"The 400,000 buried Zhao soldiers is Sima Qian's figure and is debated; Zhao Kuo was not simply a bookish fool, and Changping was a years-long attrition war.", misconceptionZh:"坑杀四十万是司马迁的数字，至今有争议；赵括也不只是纸上谈兵的书呆子，长平是多年消耗战。" },
  { id:"qinunification", era:"Qin", year:"221 BCE", titleEn:"Qin Unifies China", titleZh:"秦统一六国",
    figures:["Qin Shi Huang 秦始皇","Li Si 李斯","Wang Jian 王翦"], keywords:["qin shi huang","unification","first emperor","秦始皇","统一六国","郡县制"],
    summaryEn:"In 221 BCE Qin conquered Qi, the last of the six states, and Ying Zheng took the title First Emperor. The new empire standardized script, weights, measures and axle widths, and replaced enfeoffment with commanderies and counties — institutions that outlived the Qin dynasty itself by two thousand years.",
    summaryZh:"公元前221年秦灭齐，嬴政称始皇帝。书同文、车同轨、统一度量衡，废分封行郡县——秦朝短命，这套制度却用了两千年。",
    sources:["Shiji 史记·秦始皇本纪"], factNote:"Unification and standardization documented; later judgments of the First Emperor vary sharply by source.", misconceptionEn:"The 'burying of scholars' in the Shiji targets 460-plus fangshi and scholars after a specific scandal, and standardisation of script and measures took years to enforce, not one decree.", misconceptionZh:"《史记》所坑是事发后的四百六十余名方士诸生；书同文、统一度量衡的推行也用了多年，不是一纸诏令就完成。" },
];

export function searchTopics(query, limit = 4) {
  const q = String(query || "").toLowerCase().trim();
  if (!q) return TOPICS.slice(0, limit);
  const scored = TOPICS.map(t => {
    let score = 0;
    const hay = [t.titleEn, t.titleZh, t.era, t.summaryEn, t.summaryZh, ...t.figures, ...t.keywords].join(" ").toLowerCase();
    for (const kw of t.keywords) if (q.includes(kw.toLowerCase()) || kw.toLowerCase().includes(q)) score += 5;
    for (const w of q.split(/[^a-z0-9\u4e00-\u9fff]+/).filter(w => w.length > 2)) if (hay.includes(w)) score += 2;
    for (const ch of q) if (/[\u4e00-\u9fff]/.test(ch) && hay.includes(ch)) score += 1;
    return { t, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
  return (scored.length ? scored.map(x => x.t) : TOPICS.slice(0, limit)).slice(0, limit);
}

export function topicById(id) { return TOPICS.find(t => t.id === id) || null; }
