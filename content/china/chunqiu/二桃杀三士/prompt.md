# 二桃杀三士 - 漫画生成提示词

## 分镜规划（追溯用，不进画面）

- 白话文识别出的 beats（共 6 条）：
  1. 位置/新说话人：晏子遇见武将不拘礼节，心中感到不满。
  2. 位置/新说话人：晏子面见齐景公，建议除掉这三个隐患，并献上二桃之计。
  3. 转折：使者端来两个桃子赐给三人。
  4. 新说话人/情绪：公孙接和田开疆抢先夺过桃子，自夸功劳。
  5. 情绪/转折：古冶子暴怒拔剑，讲述自己杀河妖救主的功劳。
  6. 情绪/转折/死亡：公孙接、田开疆羞愧自杀，古冶子随后也懊悔自尽。
- 计算：panels = clamp(6 + 2, 4, 8) = 8
- 分配：
  - panel 1 = 建立镜头（晏子注视三个骄傲的武将）
  - panel 2 = beat 2（晏子向景公献计）
  - panel 3 = beat 3（使者送桃）
  - panel 4 = beat 4（公孙与田抢过桃子）
  - panel 5 = beat 5上半（古冶子暴怒拔剑争辩，对话1）
  - panel 6 = beat 5下半（古冶子继续争辩，对话2 - 拆分长台词）
  - panel 7 = beat 6（三人羞愧自刎）
  - panel 8 = 收尾寓意镜头（晏子看着空地上的两个桃子，点明道理）

## Series Bible（所有分镜共用，须在每个 English prompt 中复述）

**Style anchors:** children's picture-book manhua illustration, soft Chinese
ink-wash accents, chibi proportions, clean ink linework, ages 4–10, no
gore, no modern objects.

**Period palette:** indigo + jade green + cream

**Characters:**
- `yanzi` — 矮胖、白须、青灰深衣服饰（indigo hanfu robe）、腰佩玉带钩、手持竹简；表情从容。
  English descriptor: "short plump elder Yan Zi, white beard, signature indigo hanfu robe, jade belt hook, holding bamboo scrolls"
- `duke_jing` — 中年、戴着高高的发冠、身穿华贵的玉绿色深衣（jade green robe）；表情担忧。
  English descriptor: "middle-aged Duke Jing of Qi, tall guan crown, signature regal jade green robe"
- `gongsun_jie` — 高大魁梧、飞扬的剑眉、黑色束发冠、赭色皮甲（russet leather armor）、腰佩长剑。
  English descriptor: "tall muscular warrior Gongsun Jie, thick eyebrows, black topknot crown, signature russet leather armor, long sword at waist"
- `tian_kaijiang` — 宽肩阔背、络腮胡、头戴铜盔、铁灰色战甲（iron gray armor）。
  English descriptor: "broad-shouldered warrior Tian Kaijiang, full beard, bronze helmet, signature iron gray armor"
- `gu_yezi` — 头发狂野散乱、青铜护臂（bronze arm guards）、满脸怒容的凶悍武将。
  English descriptor: "fierce muscular warrior Gu Yezi, wild loose hair, signature bronze arm guards"

**Speech balloon spec:** rounded balloon with tail pointing to the speaker;
two stacked lines of text — Chinese on top (Source Han Sans, larger),
English on the second line (Comic Neue, smaller). ≤ 12 Chinese characters
and ≤ 12 English words per balloon.

**Negative:** no gore, no realistic weapon wounds, no scary faces, no
modern objects, no gibberish letters — every visible glyph must be a real
Chinese character or English word.

**Aspect Ratio:** 16:9 unless noted.

## 分镜列表

### 分镜 1 — 建立镜头：晏子遇三杰
**Beat 类型：** establishing
**镜头：** wide shot
**时间光线：** morning light
**中文描述：** 春秋时期的齐国宫殿外。三个身材高大、孔武有力的武将傲慢地随意坐在台阶上。矮胖的丞相晏子正抱着竹简从他们面前经过，晏子回头看了他们一眼。武将们无动于衷。

**对白 / 旁白（将在画面中出现，双语）：**
- 旁白：
  - 中文：春秋时，齐国有三名力大无穷的武将。
  - English: The State of Qi had three very powerful warriors.

**English Prompt:**
> A children's picture-book manhua wide establishing shot of a palace courtyard, featuring tall muscular warrior Gongsun Jie, thick eyebrows, black topknot crown, signature russet leather armor, broad-shouldered warrior Tian Kaijiang, full beard, bronze helmet, signature iron gray armor, and fierce muscular warrior Gu Yezi, wild loose hair, signature bronze arm guards, lounging arrogantly on the steps. Short plump elder Yan Zi, white beard, signature indigo hanfu robe, jade belt hook, holding bamboo scrolls, walks past them, turning his head to look at them. Include period props like bamboo trees and a bronze cauldron, morning light, soft Chinese ink-wash accents, chibi proportions, indigo + jade green + cream period palette. Include a rectangular caption box at the top with two lines of text: Chinese "春秋时，齐国有三名力大无穷的武将。" on top and English "The State of Qi had three very powerful warriors." below in smaller font. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish. Safe for ages 4–10, 16:9.

---

### 分镜 2 — 献计送桃
**Beat 类型：** location-change / new-speaker
**镜头：** medium
**时间光线：** morning light
**中文描述：** 晏子在华丽的大殿内，躬身向焦虑的齐景公进言。晏子伸出两根手指，表情从容。

**对白 / 旁白（双语）：**
- 说话人 `duke_jing`：
  - 中文：他们太骄傲危险了，怎么办？
  - English: They are too proud and dangerous. What to do?
- 说话人 `yanzi`：
  - 中文：主公，请赐给他们两个桃子。
  - English: My Lord, grant them two peaches.

**English Prompt:**
> A children's picture-book manhua medium shot of an ornate throne room, showing middle-aged Duke Jing of Qi, tall guan crown, signature regal jade green robe leaning in anxiously on his throne, while short plump elder Yan Zi, white beard, signature indigo hanfu robe, jade belt hook, holding bamboo scrolls bows calmly, holding up two fingers. Morning light, soft Chinese ink-wash accents, chibi proportions, indigo + jade green + cream period palette. Include a rounded speech balloon from Duke Jing containing two lines of text: the Chinese line "他们太骄傲危险了，怎么办？" on top and the English translation "They are too proud and dangerous. What to do?" below. Include another rounded speech balloon from Yan Zi containing two lines of text: the Chinese line "主公，请赐给他们两个桃子。" on top and the English translation "My Lord, grant them two peaches." below. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish. Safe for ages 4–10, 16:9.

---

### 分镜 3 — 桃子送达
**Beat 类型：** turning-point
**镜头：** over-the-shoulder
**时间光线：** noon
**中文描述：** 镜头在三个高大武将的背后，看着台阶下方，一个宫廷仆人恭敬地端着一个木盘子，盘子里放着两颗鲜艳饱满的水蜜桃。

**对白 / 旁白（双语）：**
- 说话人 `servant`：
  - 中文：国君有令，功劳最大的两人吃桃。
  - English: The King says: The two greatest heroes eat!

**English Prompt:**
> A children's picture-book manhua over-the-shoulder shot looking past the backs of tall muscular warrior Gongsun Jie, broad-shouldered warrior Tian Kaijiang, and fierce muscular warrior Gu Yezi. In front of them, a palace servant bows respectfully, holding up a wooden tray with two bright, plump peaches. Palace courtyard setting with bamboo trees, noon, soft Chinese ink-wash accents, chibi proportions, indigo + jade green + cream period palette. Include a rounded speech balloon from the servant containing two lines of text: the Chinese line "国君有令，功劳最大的两人吃桃。" on top and the English translation "The King says: The two greatest heroes eat!" below in smaller font. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish. Safe for ages 4–10, 16:9.

---

### 分镜 4 — 抢夺桃子
**Beat 类型：** new-speaker / emotion-shift
**镜头：** medium
**时间光线：** noon
**中文描述：** 公孙接和田开疆各自手里已经抓着一个大桃子，正得意洋洋地高举着炫耀。动态十足，抢到桃子的喜悦流露无遗。

**对白 / 旁白（双语）：**
- 说话人 `gongsun_jie`：
  - 中文：我打死过老虎，这是我的！
  - English: I killed a tiger! This is mine!
- 说话人 `tian_kaijiang`：
  - 中文：我击退过大军，我也吃！
  - English: I defeated armies! Me too!

**English Prompt:**
> A children's picture-book manhua medium shot showing tall muscular warrior Gongsun Jie, thick eyebrows, black topknot crown, signature russet leather armor and broad-shouldered warrior Tian Kaijiang, full beard, bronze helmet, signature iron gray armor. They are actively lifting up one peach each, striking dynamic poses, smiling proudly and boasting. Palace courtyard setting, noon, soft Chinese ink-wash accents, chibi proportions, indigo + jade green + cream period palette. Include a rounded speech balloon from Gongsun Jie containing two lines of text: the Chinese line "我打死过老虎，这是我的！" on top and the English translation "I killed a tiger! This is mine!" below in smaller font. Include another rounded speech balloon from Tian Kaijiang containing two lines of text: the Chinese line "我击退过大军，我也吃！" on top and the English translation "I defeated armies! Me too!" below in smaller font. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish. Safe for ages 4–10, 16:9.

---

### 分镜 5 — 古冶子的暴怒
**Beat 类型：** emotion-shift
**镜头：** medium
**时间光线：** noon
**中文描述：** 古冶子愤怒地瞪大双眼，身体前倾（leaning in aggressively），拔出一半腰间的宝剑，指着另外两个人。因为生气，他的头发飞扬。

**对白 / 旁白（双语）：**
- 说话人 `gu_yezi`：
  - 中文：我曾在水底斩杀巨鳖救主！
  - English: I killed a river monster to save the King!

**English Prompt:**
> A children's picture-book manhua medium shot of fierce muscular warrior Gu Yezi, wild loose hair, signature bronze arm guards. He is leaning in aggressively in a very dynamic pose, angrily drawing his long sword halfway out of its sheath, eyes wide with rage. Palace courtyard setting, noon, soft Chinese ink-wash accents, chibi proportions, indigo + jade green + cream period palette. Include a rounded speech balloon from Gu Yezi containing two lines of text: the Chinese line "我曾在水底斩杀巨鳖救主！" on top and the English translation "I killed a river monster to save the King!" below in smaller font. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish. Safe for ages 4–10, 16:9.

---

### 分镜 6 — 古冶子的质问
**Beat 类型：** emotion-shift
**镜头：** close-up
**时间光线：** noon
**中文描述：** 古冶子愤怒的脸庞特写，他已经完全拔出宝剑，举在空中，怒吼着伸出手去要桃子。

**对白 / 旁白（双语）：**
- 说话人 `gu_yezi`：
  - 中文：我的功劳最大，把桃子交给我！
  - English: My merit is the greatest! Give me the peaches!

**English Prompt:**
> A children's picture-book manhua close-up of fierce muscular warrior Gu Yezi, wild loose hair, signature bronze arm guards. He has fully drawn his sword and holds it up high, pointing an accusing finger while reaching out angrily, bursting with extreme dynamism. Palace courtyard setting, noon, soft Chinese ink-wash accents, chibi proportions, indigo + jade green + cream period palette. Include a rounded speech balloon from Gu Yezi containing two lines of text: the Chinese line "我的功劳最大，把桃子交给我！" on top and the English translation "My merit is the greatest! Give me the peaches!" below in smaller font. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish. Safe for ages 4–10, 16:9.

---

### 分镜 7 — 羞愧与自尽
**Beat 类型：** turning-point
**镜头：** medium
**时间光线：** noon
**中文描述：** 公孙接和田开疆没有了先前的神气。他们丢下了桃子，颓然地低下头（slumping in defeat），满脸羞愧。他们倒转剑柄，将剑抵在自己的脖子上准备自尽。（注意：不画血腥）

**对白 / 旁白（双语）：**
- 说话人 `gongsun_jie`：
  - 中文：贪夺桃子，我们太没有勇气了。
  - English: Grabbing peaches out of greed... we lack true courage.

**English Prompt:**
> A children's picture-book manhua medium shot showing tall muscular warrior Gongsun Jie, thick eyebrows, black topknot crown, signature russet leather armor and broad-shouldered warrior Tian Kaijiang, full beard, bronze helmet, signature iron gray armor. They are slumping in defeat, looking extremely ashamed. Two peaches lie dropped on the ground. The warriors have sadly turned their swords backwards towards their own necks in a sorrowful, dramatic pose. Palace courtyard setting, noon, soft Chinese ink-wash accents, chibi proportions, indigo + jade green + cream period palette. Include a rounded speech balloon from Gongsun Jie containing two lines of text: the Chinese line "贪夺桃子，我们太没有勇气了。" on top and the English translation "Grabbing peaches out of greed... we lack true courage." below in smaller font. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish. Safe for ages 4–10, no gore, 16:9.

---

### 分镜 8 — 寓意镜头：智慧的胜利
**Beat 类型：** closing
**镜头：** wide
**时间光线：** dusk
**中文描述：** 夕阳下，三个武将留下的剑和三个桃子安静地放在宫廷台阶上。晏子站在一旁，轻轻抚摸着自己的胡须，眼神深邃。

**对白 / 旁白（双语）：**
- 旁白：
  - 中文：遇到矛盾时，智慧比蛮力更强大。
  - English: When facing conflicts, wisdom is more powerful than brute strength.

**English Prompt:**
> A children's picture-book manhua wide closing shot at dusk. Three swords and two peaches lie quietly on the palace steps. Short plump elder Yan Zi, white beard, signature indigo hanfu robe, jade belt hook, holding bamboo scrolls stands nearby, stroking his beard thoughtfully. Soft Chinese ink-wash accents, chibi proportions, indigo + jade green + cream period palette. Include a rectangular caption box at the top with two lines of text: Chinese "遇到矛盾时，智慧比蛮力更强大。" on top and English "When facing conflicts, wisdom is more powerful than brute strength." below in smaller font. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish. Safe for ages 4–10, 16:9.
