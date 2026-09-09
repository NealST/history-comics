# 二桃杀三士 - 漫画生成提示词

## 分镜规划（追溯用，不进画面）

- 从故事讲述识别出的原子 beats（共 7 条）：
  1. 定场 / 情绪：石阶上三人各有习气，晏子经过，谁也不站起来。
  2. 决策：齐景公怕抓不住；晏子伸出两根手指，只要两个桃子。
  3. 转折：木盘上恰好两颗桃，令曰“比功劳再吃”。
  4. 选择：公孙接先取一桃夸打虎，田开疆随即取走最后一桃夸退兵。
  5. 意外：古冶子讲河中救驾，桃子从奖品变成尺子。
  6. 不可逆：两人把桃放回台阶，承认贪婪，两把剑放下。
  7. 结局：古冶子放下第三把剑；使者回报；齐景公按勇士礼安葬，两桃未食。
- 核心视觉 beats（共 6 条）：
  1. core beat 1 = 原子 beat 2
  2. core beat 2 = 原子 beat 3
  3. core beat 3 = 原子 beat 4
  4. core beat 4 = 原子 beat 5
  5. core beat 5 = 原子 beat 6
  6. core beat 6 = 原子 beat 7
- 计算：panels = clamp(6 + 2, 4, 8) = 8
- 分配：
  - panel 1 = 建立镜头（三人可区分的傲慢，晏子被无视）
  - panel 2 = core beat 1（两根手指，两个桃子）
  - panel 3 = core beat 2（木盘与规矩）
  - panel 4 = core beat 3（两人先后取桃，功劳淡影不同）
  - panel 5 = core beat 4（古冶子救驾，桃子仍在二人手中）
  - panel 6 = core beat 5（桃放回台阶，两剑放下，不画自伤）
  - panel 7 = core beat 6（第三把剑与使者回报）
  - panel 8 = 收尾寓意（未吃的两桃，点出“尺子”）
- 全局设定记录（内部参考，供排版时直接合并进各分镜Prompt）：
  - 定调：children's picture-book manhua illustration, soft Chinese ink-wash accents, chibi proportions, clean ink linework, ages 4–10. Aspect Ratio: 16:9. Negative: no gore, no realistic weapon wounds, no scary faces, no modern objects, no gibberish letters.
  - 字体与排版：Use a consistent, unified typography system across all panels. Speech balloons use black text on white background. Chinese: bold, friendly rounded font (Source Han Rounded). English: clean comic font (Comic Neue). Name tags: white text on semi-transparent dark background.
  - 色板：indigo + jade green + cream
  - 登场角色（包含中文名与英语描述）：
    - yanzi (晏子): short plump elder Yan Zi, white beard, signature indigo hanfu robe, jade belt hook, holding bamboo scrolls
    - duke_jing (齐景公): middle-aged Duke Jing of Qi, tall guan crown, signature regal jade green robe
    - gongsun_jie (公孙接): tall muscular warrior Gongsun Jie, thick eyebrows, black topknot crown, signature russet leather armor, long sword at waist
    - tian_kaijiang (田开疆): broad-shouldered warrior Tian Kaijiang, full beard, bronze helmet, signature iron gray armor, long sword at waist
    - gu_yezi (古冶子): fierce muscular warrior Gu Yezi, wild loose hair, signature ochre tunic, bronze arm guards, long sword at waist
    - servant (使者): slim young palace servant, black cloth cap, signature cream cross-collar robe
  - 计数道具状态表：
    - 桃子：分镜 3 = 木盘内恰好 2 个；分镜 4、5 = 公孙接右手恰好 1 个、田开疆左手恰好 1 个；分镜 6、7、8 = 台阶上恰好 2 个、无人手持。每镜全画面总数恰好 2，禁止背景、装饰或水墨淡影出现额外桃子。
    - 酒坛：仅分镜 1，公孙接臂下恰好 1 个。
    - 宝剑：分镜 1、3、5 = 三人各佩 1 把，合计恰好 3 把；分镜 2 = 无剑；分镜 4 = 公孙接、田开疆各佩 1 把，合计恰好 2 把；分镜 6 = 地上恰好 2 把，古冶子腰间 1 把仍在鞘中；分镜 7、8 = 地上恰好 3 把。禁止额外宝剑。

## 分镜列表

### 分镜 1 — 建立镜头：不让路的石阶
**Beat 类型：** establishing
**镜头：** wide shot
**时间光线：** morning light
**中文描述：** 齐国宫殿外同一组竹林与一只青铜鼎。公孙接臂下夹着酒坛，张嘴大笑；田开疆仍戴铜盔，抱臂靠在台阶上；古冶子散发放在最外侧，低头不看路人，靴边有深色水渍。矮胖的晏子抱着竹简从小步快走经过，三人都不站起来。

**对白 / 旁白（将在画面中出现，双语）：**
- 旁白：
  - 中文：三人有功，却不让路。
  - English: Three heroes. None would stand.

**English Prompt (Copy below):**
```text
[Global Style] children's picture-book manhua illustration, soft Chinese ink-wash accents, chibi proportions, clean ink linework, ages 4–10. Period palette: indigo + jade green + cream. Use a consistent, unified typography system across all panels. Speech balloons use black text on white background. Chinese: bold, friendly rounded font (Source Han Rounded). English: clean comic font (Comic Neue). Name tags: white text on semi-transparent dark background. Aspect Ratio: 16:9. Negative: no gore, no realistic weapon wounds, no scary faces, no modern objects, no gibberish letters.

[Scene Selection] A wide establishing shot of a palace courtyard with bamboo trees and one bronze cauldron, morning dew on stone steps, morning light. Exactly one wine jar is tucked under Gongsun Jie's arm. Exactly three swords are visible, one at each warrior's waist. No peaches anywhere in the image.

[Characters Present]
- [公孙接] tall muscular warrior Gongsun Jie, thick eyebrows, black topknot crown, signature russet leather armor, long sword at waist sitting highest on the steps, wine jar under one arm, laughing with his mouth open as if retelling a hunt.
- [田开疆] broad-shouldered warrior Tian Kaijiang, full beard, bronze helmet still on, signature iron gray armor, long sword at waist sitting with arms crossed, giving only a short unimpressed look.
- [古冶子] fierce muscular warrior Gu Yezi, wild loose hair, signature ochre tunic, bronze arm guards, long sword at waist sitting farthest out, head down, ignoring the path, a dark damp stain on one boot.
- [晏子] short plump elder Yan Zi, white beard, signature indigo hanfu robe, jade belt hook, holding bamboo scrolls walking past in short quick steps, completely ignored.

[Text & Composition] Include a rectangular caption box at the top with two lines of text: Chinese "三人有功，却不让路。" on top (Source Han Rounded, larger) and English "Three heroes. None would stand." below in smaller font (Comic Neue). Add small floating labels with these exact bilingual texts: "公孙接 / Gongsun Jie", "田开疆 / Tian Kaijiang", "古冶子 / Gu Yezi", and "晏子 / Yan Zi", using white text on a semi-transparent dark background. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish.
```

---

### 分镜 2 — 两根手指
**Beat 类型：** location-change / new-speaker
**镜头：** medium
**时间光线：** morning light
**中文描述：** 大殿内。齐景公双手按着椅臂，神情发愁。晏子不谈刀兵，只从容举起两根手指。

**对白 / 旁白（双语）：**
- 说话人 `duke_jing`：
  - 中文：抓不住，也刺不中。
  - English: We cannot catch them or strike them.
- 说话人 `yanzi`：
  - 中文：请赐两颗桃，让他们比功。
  - English: Give two peaches. Let them compare deeds.

**English Prompt (Copy below):**
```text
[Global Style] children's picture-book manhua illustration, soft Chinese ink-wash accents, chibi proportions, clean ink linework, ages 4–10. Period palette: indigo + jade green + cream. Use a consistent, unified typography system across all panels. Speech balloons use black text on white background. Chinese: bold, friendly rounded font (Source Han Rounded). English: clean comic font (Comic Neue). Name tags: white text on semi-transparent dark background. Aspect Ratio: 16:9. Negative: no gore, no realistic weapon wounds, no scary faces, no modern objects, no gibberish letters.

[Scene Selection] A medium shot of an ornate throne room, morning light. No peaches and no swords appear anywhere in the image.

[Characters Present]
- [齐景公] middle-aged Duke Jing of Qi, tall guan crown, signature regal jade green robe gripping the arms of his throne, leaning forward, worried and unsure.
- [晏子] short plump elder Yan Zi, white beard, signature indigo hanfu robe, jade belt hook, holding bamboo scrolls in one arm, calmly holding up exactly two fingers of the other hand.

[Text & Composition] Include a rounded speech balloon from Duke Jing containing two lines of text: Chinese "抓不住，也刺不中。" on top (Source Han Rounded) and English "We cannot catch them or strike them." below in smaller font (Comic Neue). Include a rounded speech balloon from Yan Zi containing two lines of text: Chinese "请赐两颗桃，让他们比功。" on top (Source Han Rounded) and English "Give two peaches. Let them compare deeds." below in smaller font (Comic Neue). Add small floating labels with the exact bilingual texts "齐景公 / Duke Jing of Qi" and "晏子 / Yan Zi", using white text on a semi-transparent dark background. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish.
```

---

### 分镜 3 — 盘子里的规矩
**Beat 类型：** turning-point
**镜头：** over-the-shoulder
**时间光线：** noon
**中文描述：** 从三名武将肩后看向使者。同一竹林与青铜鼎。木盘里恰好两颗热亮的桃子，盘外没有任何桃子。三人同时盯着盘子。

**对白 / 旁白（双语）：**
- 说话人 `servant`：
  - 中文：比功劳，再吃桃！
  - English: Compare deeds, then eat!

**English Prompt (Copy below):**
```text
[Global Style] children's picture-book manhua illustration, soft Chinese ink-wash accents, chibi proportions, clean ink linework, ages 4–10. Period palette: indigo + jade green + cream. Use a consistent, unified typography system across all panels. Speech balloons use black text on white background. Chinese: bold, friendly rounded font (Source Han Rounded). English: clean comic font (Comic Neue). Name tags: white text on semi-transparent dark background. Aspect Ratio: 16:9. Negative: no gore, no realistic weapon wounds, no scary faces, no modern objects, no gibberish letters.

[Scene Selection] An over-the-shoulder shot looking past the three warriors' shoulders in the same palace courtyard with the same bamboo trees and bronze cauldron, noon. Exactly two bright, plump peaches exist in the entire image, both fully visible on the servant's single wooden tray. Exactly three swords are visible, one at each warrior's waist. No other peaches or swords appear in the background, decorations, or silhouettes.

[Characters Present]
- [公孙接] tall muscular warrior Gongsun Jie, thick eyebrows, black topknot crown, signature russet leather armor, long sword at waist seen from behind, craning forward hungrily.
- [田开疆] broad-shouldered warrior Tian Kaijiang, full beard, bronze helmet, signature iron gray armor, long sword at waist seen from behind, staring in silence.
- [古冶子] fierce muscular warrior Gu Yezi, wild loose hair, signature ochre tunic, bronze arm guards, long sword at waist seen from behind, still not reaching.
- [使者] slim young palace servant, black cloth cap, signature cream cross-collar robe bowing, holding up a wooden tray with exactly two peaches.

[Text & Composition] Include a rounded speech balloon from the servant containing two lines of text: Chinese "比功劳，再吃桃！" on top (Source Han Rounded) and English "Compare deeds, then eat!" below in smaller font (Comic Neue). Add small floating labels with the exact bilingual texts "公孙接 / Gongsun Jie", "田开疆 / Tian Kaijiang", "古冶子 / Gu Yezi", and "使者 / Palace Servant", using white text on a semi-transparent dark background. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish.
```

---

### 分镜 4 — 先手与第二颗
**Beat 类型：** new-speaker / turning-point
**镜头：** medium
**时间光线：** noon
**中文描述：** 同一庭院。木盘已不在画面中。公孙接右手高举一桃，背后淡墨是野猪与母虎；田开疆左手紧握另一桃，背后淡墨是被挡住的军阵。古冶子不入画。全画面恰好两桃、两剑。

**对白 / 旁白（双语）：**
- 说话人 `gongsun_jie`：
  - 中文：打虎的是我！
  - English: I killed the tiger!
- 说话人 `tian_kaijiang`：
  - 中文：退兵两次，归我！
  - English: I drove armies back twice!

**English Prompt (Copy below):**
```text
[Global Style] children's picture-book manhua illustration, soft Chinese ink-wash accents, chibi proportions, clean ink linework, ages 4–10. Period palette: indigo + jade green + cream. Use a consistent, unified typography system across all panels. Speech balloons use black text on white background. Chinese: bold, friendly rounded font (Source Han Rounded). English: clean comic font (Comic Neue). Name tags: white text on semi-transparent dark background. Aspect Ratio: 16:9. Negative: no gore, no realistic weapon wounds, no scary faces, no modern objects, no gibberish letters.

[Scene Selection] A medium shot in the same palace courtyard with the same bamboo trees and bronze cauldron, noon. Exactly two peaches exist in the entire image: Gongsun Jie holds exactly one peach high in his right hand; Tian Kaijiang holds exactly one peach in his left hand. Exactly two swords are visible, one at each warrior's waist. Gu Yezi, the wooden tray, and any third peach or third sword are absent. No extra peaches or swords in the background, decorations, or wash-ink silhouettes. Behind Gongsun Jie, a faint wash-ink silhouette of one boar and one tigress. Behind Tian Kaijiang, a faint wash-ink silhouette of banners turning away.

[Characters Present]
- [公孙接] tall muscular warrior Gongsun Jie, thick eyebrows, black topknot crown, signature russet leather armor, long sword at waist chest out, holding exactly one peach high, mouth open in a loud boast.
- [田开疆] broad-shouldered warrior Tian Kaijiang, full beard, bronze helmet, signature iron gray armor, long sword at waist stepping in immediately, holding exactly one peach close to his chest, jaw set, few words.

[Text & Composition] Include a rounded speech balloon from Gongsun Jie containing two lines of text: Chinese "打虎的是我！" on top (Source Han Rounded) and English "I killed the tiger!" below in smaller font (Comic Neue). Include another rounded speech balloon from Tian Kaijiang containing two lines of text: Chinese "退兵两次，归我！" on top (Source Han Rounded) and English "I drove armies back twice!" below in smaller font (Comic Neue). Add small floating labels with the exact bilingual texts "公孙接 / Gongsun Jie" and "田开疆 / Tian Kaijiang", using white text on a semi-transparent dark background. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish.
```

---

### 分镜 5 — 尺子出现了
**Beat 类型：** emotion-shift
**镜头：** medium
**时间光线：** noon
**中文描述：** 古冶子站直，按住仍在鞘中的剑，靴边水渍可见。公孙接右手仍持一桃，田开疆左手仍持一桃，两人神色从得意转为发怔。背景只有一只大鳖与急流的淡墨。全画面恰好两桃、三剑。

**对白 / 旁白（双语）：**
- 说话人 `gu_yezi`：
  - 中文：我救过国君！还桃！
  - English: I saved the duke! Return them!

**English Prompt (Copy below):**
```text
[Global Style] children's picture-book manhua illustration, soft Chinese ink-wash accents, chibi proportions, clean ink linework, ages 4–10. Period palette: indigo + jade green + cream. Use a consistent, unified typography system across all panels. Speech balloons use black text on white background. Chinese: bold, friendly rounded font (Source Han Rounded). English: clean comic font (Comic Neue). Name tags: white text on semi-transparent dark background. Aspect Ratio: 16:9. Negative: no gore, no realistic weapon wounds, no scary faces, no modern objects, no gibberish letters.

[Scene Selection] A medium shot in the same palace courtyard with the same bamboo trees and bronze cauldron, noon. Exactly two peaches exist in the entire image: Gongsun Jie holds exactly one peach in his right hand; Tian Kaijiang holds exactly one peach in his left hand. The wooden tray is absent. Exactly three swords: one sheathed at each warrior's waist. No extra peaches or swords in the background, decorations, or silhouettes. Behind Gu Yezi only, a faint wash-ink silhouette of one giant river softshell turtle in fast water.

[Characters Present]
- [古冶子] fierce muscular warrior Gu Yezi, wild loose hair, signature ochre tunic, bronze arm guards, long sword still sheathed at waist standing fully upright, one hand on the sheath, a dark damp stain on one boot, voice low and hard.
- [公孙接] tall muscular warrior Gongsun Jie, thick eyebrows, black topknot crown, signature russet leather armor, long sword at waist holding exactly one peach, boast fading into a stunned stare at Gu Yezi's boot.
- [田开疆] broad-shouldered warrior Tian Kaijiang, full beard, bronze helmet, signature iron gray armor, long sword at waist holding exactly one peach, fingers loosening on the fruit.

[Text & Composition] Include a rounded speech balloon from Gu Yezi containing two lines of text: Chinese "我救过国君！还桃！" on top (Source Han Rounded) and English "I saved the duke! Return them!" below in smaller font (Comic Neue). Add small floating labels with the exact bilingual texts "古冶子 / Gu Yezi", "公孙接 / Gongsun Jie", and "田开疆 / Tian Kaijiang", using white text on a semi-transparent dark background. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish.
```

---

### 分镜 6 — 桃子放回台阶
**Beat 类型：** turning-point
**镜头：** medium
**时间光线：** noon
**中文描述：** 两颗桃被放回石阶，两把剑并排躺在地上。公孙接与田开疆跪坐、低头、空着双手。古冶子仍站着，第三把剑还在鞘中。不画自伤、伤口、遗体或剑触身体。

**对白 / 旁白（双语）：**
- 说话人 `gongsun_jie`：
  - 中文：贪了，还活着便无勇。
  - English: We were greedy. Living would mean no courage.

**English Prompt (Copy below):**
```text
[Global Style] children's picture-book manhua illustration, soft Chinese ink-wash accents, chibi proportions, clean ink linework, ages 4–10. Period palette: indigo + jade green + cream. Use a consistent, unified typography system across all panels. Speech balloons use black text on white background. Chinese: bold, friendly rounded font (Source Han Rounded). English: clean comic font (Comic Neue). Name tags: white text on semi-transparent dark background. Aspect Ratio: 16:9. Negative: no gore, no realistic weapon wounds, no scary faces, no modern objects, no gibberish letters.

[Scene Selection] A medium shot in the same palace courtyard with the same bamboo trees and bronze cauldron, noon. Exactly two peaches sit uneaten on the stone steps, not in anyone's hands. Exactly two swords lie side by side on the steps, separate from the peaches. Gu Yezi's third sword remains sheathed at his waist. No extra peaches or swords anywhere. Empty space between the kneeling men. No self-harm, no weapon touching a body, no wounds, no blood, no corpses.

[Characters Present]
- [公孙接] tall muscular warrior Gongsun Jie, thick eyebrows, black topknot crown, signature russet leather armor kneeling with empty hands, head bowed, far behind his laid-down sword.
- [田开疆] broad-shouldered warrior Tian Kaijiang, full beard, bronze helmet, signature iron gray armor kneeling with empty hands, head bowed, far behind his laid-down sword.
- [古冶子] fierce muscular warrior Gu Yezi, wild loose hair, signature ochre tunic, bronze arm guards, long sword still sheathed at waist still standing, looking down at the returned peaches, the boast gone.

[Text & Composition] Include a rounded speech balloon from Gongsun Jie containing two lines of text: Chinese "贪了，还活着便无勇。" on top (Source Han Rounded) and English "We were greedy. Living would mean no courage." below in smaller font (Comic Neue). Add small floating labels with the exact bilingual texts "公孙接 / Gongsun Jie", "田开疆 / Tian Kaijiang", and "古冶子 / Gu Yezi", using white text on a semi-transparent dark background. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish.
```

---

### 分镜 7 — 第三把剑
**Beat 类型：** turning-point
**镜头：** medium
**时间光线：** late afternoon
**中文描述：** 石阶上恰好两颗未吃的桃与三把放下的剑。古冶子跪坐，双手空着，离剑很远。远处使者捧着空盘奔回大殿，只有剪影。不画自伤、伤口或遗体。

**对白 / 旁白（双语）：**
- 说话人 `gu_yezi`：
  - 中文：只剩我活，仍是无勇。
  - English: If I alone live, I still have no courage.
- 说话人 `servant`：
  - 中文：已经死了。
  - English: They are already dead.

**English Prompt (Copy below):**
```text
[Global Style] children's picture-book manhua illustration, soft Chinese ink-wash accents, chibi proportions, clean ink linework, ages 4–10. Period palette: indigo + jade green + cream. Use a consistent, unified typography system across all panels. Speech balloons use black text on white background. Chinese: bold, friendly rounded font (Source Han Rounded). English: clean comic font (Comic Neue). Name tags: white text on semi-transparent dark background. Aspect Ratio: 16:9. Negative: no gore, no realistic weapon wounds, no scary faces, no modern objects, no gibberish letters.

[Scene Selection] A medium shot on the same palace steps with the same bamboo trees and bronze cauldron, late afternoon light. Exactly two uneaten peaches and exactly three laid-down swords lie fully visible and separate on the steps. No extra peaches or swords. A small distant silhouette of the servant runs toward the throne room with an empty tray. No self-harm, no weapon touching a body, no wounds, no blood, no corpses.

[Characters Present]
- [古冶子] fierce muscular warrior Gu Yezi, wild loose hair, signature ochre tunic, bronze arm guards kneeling at a safe distance from the three swords, both hands open and empty, crying with regret.
- [使者] slim young palace servant, black cloth cap, signature cream cross-collar robe shown only as a small distant silhouette running back toward the hall.

[Text & Composition] Include a rounded speech balloon from Gu Yezi containing two lines of text: Chinese "只剩我活，仍是无勇。" on top (Source Han Rounded) and English "If I alone live, I still have no courage." below in smaller font (Comic Neue). Include a small distant rounded balloon from the servant silhouette containing Chinese "已经死了。" on top and English "They are already dead." below. Add the exact bilingual label "古冶子 / Gu Yezi" beside Gu Yezi; do not label the distant servant. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish.
```

---

### 分镜 8 — 没有人吃的桃子
**Beat 类型：** closing
**镜头：** wide
**时间光线：** dusk
**中文描述：** 同一庭院，黄昏。晏子与齐景公站在空石阶边。地上恰好两颗未吃的桃、三把剑。远景三副覆素布的礼仪灵柩与安静送葬队伍，不画遗体。晏子看着桃子，不是看着剑。

**对白 / 旁白（双语）：**
- 旁白：
  - 中文：桃子成了尺子。
  - English: The peaches became a measuring stick.

**English Prompt (Copy below):**
```text
[Global Style] children's picture-book manhua illustration, soft Chinese ink-wash accents, chibi proportions, clean ink linework, ages 4–10. Period palette: indigo + jade green + cream. Use a consistent, unified typography system across all panels. Speech balloons use black text on white background. Chinese: bold, friendly rounded font (Source Han Rounded). English: clean comic font (Comic Neue). Name tags: white text on semi-transparent dark background. Aspect Ratio: 16:9. Negative: no gore, no realistic weapon wounds, no scary faces, no modern objects, no gibberish letters.

[Scene Selection] A wide closing shot at dusk in the same palace courtyard with the same bamboo trees and bronze cauldron. Exactly two uneaten peaches and exactly three swords lie fully visible and separate on the empty steps. No extra peaches or swords. In the far background, restrained wash-ink silhouettes show exactly three cloth-covered ceremonial funeral biers and a quiet procession, without bodies.

[Characters Present]
- [晏子] short plump elder Yan Zi, white beard, signature indigo hanfu robe, jade belt hook, holding bamboo scrolls standing in the foreground, stroking his beard, looking at the two peaches rather than the swords.
- [齐景公] middle-aged Duke Jing of Qi, tall guan crown, signature regal jade green robe standing beside Yan Zi, shoulders lowered, watching the distant procession.

[Text & Composition] Include a rectangular caption box at the top with two lines of text: Chinese "桃子成了尺子。" on top (Source Han Rounded, larger) and English "The peaches became a measuring stick." below in smaller font (Comic Neue). Add small floating labels with the exact bilingual texts "晏子 / Yan Zi" and "齐景公 / Duke Jing of Qi", using white text on a semi-transparent dark background. IT IS CRITICAL that both Chinese characters and English words are rendered EXACTLY as provided. All glyphs must be legible and correct — no gibberish.
```
