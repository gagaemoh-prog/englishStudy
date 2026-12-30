/**
 * 問題データ（中2英語）
 *
 * 【問題の追加方法】
 * window.QUESTION_DATA 配列にオブジェクトを追加するだけで、
 * 画面の単元プルダウンや各モードに自動で反映されます。
 *
 * 1問あたりのフォーマット:
 * {
 *   id: "taw-en-01",        // 重複しない一意なID（進捗保存に使用）
 *   unit: "単元名",          // 単元名（新しい名前を書くとプルダウンに自動追加）
 *   type: "jp" | "en",      // "jp": 日本語訳モード用 / "en": 並べ替え＆英作文モード用
 *   jp: "日本語文",
 *   en: "英文（模範解答）",
 *   altAnswers: ["別解1"],  // 別解（任意・なければ空配列 []）
 *   hint: "使う単語など",    // 英作文モードのヒント（任意）
 *   words: ["I", "asked"],  // 並べ替え用の単語リスト（任意・省略時は en を自動分割）
 *   note: "解説・ポイント"   // 解説（任意）
 * }
 */
window.QUESTION_DATA = [
  // =========================================================
  // 単元：tell / ask / want + 人 + to + 動詞の原形
  // 日本語訳モード用（10問）
  // =========================================================
  {
    id: "taw-jp-01",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "My mother told me to clean my room.",
    jp: "母は私に自分の部屋を掃除するように言いました。",
    note: "tell + 人 + to + 動詞の原形 =「人に〜するように言う」。told は tell の過去形。"
  },
  {
    id: "taw-jp-02",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "I asked Ken to help me.",
    jp: "私はケンに私を手伝ってくれるように頼みました。",
    note: "ask + 人 + to + 動詞の原形 =「人に〜するように頼む」。"
  },
  {
    id: "taw-jp-03",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "She wants you to come to the party.",
    jp: "彼女はあなたにパーティーに来てほしいと思っています。",
    note: "want + 人 + to + 動詞の原形 =「人に〜してほしい」。主語が She なので wants。"
  },
  {
    id: "taw-jp-04",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "Our teacher told us to study hard.",
    jp: "私たちの先生は私たちに一生懸命勉強するように言いました。",
    note: "人の位置には目的格（me, you, him, her, us, them など）を置きます。"
  },
  {
    id: "taw-jp-05",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "My father asked me to wash the car.",
    jp: "父は私に車を洗ってくれるように頼みました。",
    note: "ask + me + to wash で「私に洗うように頼む」。"
  },
  {
    id: "taw-jp-06",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "I want my brother to play soccer with me.",
    jp: "私は弟（兄）に私と一緒にサッカーをしてほしいです。",
    note: "want + my brother + to play で「弟（兄）に〜してほしい」。"
  },
  {
    id: "taw-jp-07",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "The doctor told him to take this medicine.",
    jp: "医者は彼にこの薬を飲むように言いました。",
    note: "「薬を飲む」は drink ではなく take medicine を使います。"
  },
  {
    id: "taw-jp-08",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "Yumi asked her sister to make dinner.",
    jp: "ユミは姉（妹）に夕食を作ってくれるように頼みました。",
    note: "ask + her sister + to make で「姉（妹）に作るように頼む」。"
  },
  {
    id: "taw-jp-09",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "Do you want me to close the window?",
    jp: "あなたは私に窓を閉めてほしいですか。",
    note: "want の疑問文は Do / Does を文頭に置きます。"
  },
  {
    id: "taw-jp-10",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "He told them not to run in the hallway.",
    jp: "彼は彼らに廊下を走らないように言いました。",
    note: "「〜しないように言う」は to の直前に not を置いて not to + 動詞の原形 にします。"
  },

  // =========================================================
  // 単元：tell / ask / want + 人 + to + 動詞の原形
  // 並べ替えクイズ＆英作文モード用（10問）
  // =========================================================
  {
    id: "taw-en-01",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "私は彼にドアを開けるように頼みました。",
    en: "I asked him to open the door.",
    altAnswers: [],
    hint: "ask / him / open / door",
    words: ["I", "asked", "him", "to", "open", "the", "door."],
    note: "ask + 目的格(him) + to + 動詞の原形(open)。"
  },
  {
    id: "taw-en-02",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "母は私に早く起きるように言いました。",
    en: "My mother told me to get up early.",
    altAnswers: ["My mom told me to get up early."],
    hint: "mother / tell / get up / early",
    words: ["My", "mother", "told", "me", "to", "get", "up", "early."],
    note: "「〜するように言った」は told + 人 + to + 動詞の原形。「早く起きる」は get up early。"
  },
  {
    id: "taw-en-03",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "私はあなたにこの本を読んでほしいです。",
    en: "I want you to read this book.",
    altAnswers: [],
    hint: "want / you / read / this book",
    words: ["I", "want", "you", "to", "read", "this", "book."],
    note: "「あなたに〜してほしい」は I want you to 〜。"
  },
  {
    id: "taw-en-04",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "先生は私たちに静かにするように言いました。",
    en: "The teacher told us to be quiet.",
    altAnswers: ["Our teacher told us to be quiet."],
    hint: "teacher / tell / us / be quiet",
    words: ["The", "teacher", "told", "us", "to", "be", "quiet."],
    note: "「静かにする」は be quiet（be動詞の原形 be を使う点に注意）。"
  },
  {
    id: "taw-en-05",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "ユミは私に写真を撮ってくれるように頼みました。",
    en: "Yumi asked me to take a picture.",
    altAnswers: ["Yumi asked me to take a photo."],
    hint: "Yumi / ask / take a picture",
    words: ["Yumi", "asked", "me", "to", "take", "a", "picture."],
    note: "「写真を撮る」は take a picture（または take a photo）。"
  },
  {
    id: "taw-en-06",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "彼は彼女にここに来てほしいと思っています。",
    en: "He wants her to come here.",
    altAnswers: [],
    hint: "want / her / come / here",
    words: ["He", "wants", "her", "to", "come", "here."],
    note: "主語が三人称単数（He）なので wants に s をつけます。"
  },
  {
    id: "taw-en-07",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "私はケンに私を待つように言いました。",
    en: "I told Ken to wait for me.",
    altAnswers: [],
    hint: "tell / Ken / wait for",
    words: ["I", "told", "Ken", "to", "wait", "for", "me."],
    note: "「〜を待つ」は wait for 〜。for を忘れないようにしましょう。"
  },
  {
    id: "taw-en-08",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "父は私にその箱を運んでくれるように頼みました。",
    en: "My father asked me to carry the box.",
    altAnswers: ["My dad asked me to carry the box."],
    hint: "father / ask / carry / the box",
    words: ["My", "father", "asked", "me", "to", "carry", "the", "box."],
    note: "「運ぶ」は carry。ask + me + to carry の語順になります。"
  },
  {
    id: "taw-en-09",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "あなたは私に英語を教えてほしいですか。",
    en: "Do you want me to teach English?",
    altAnswers: ["Do you want me to teach you English?"],
    hint: "Do you / want / teach / English",
    words: ["Do", "you", "want", "me", "to", "teach", "English?"],
    note: "疑問文なので Do you want me to 〜? の形にします。"
  },
  {
    id: "taw-en-10",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "母は私にテレビを見ないように言いました。",
    en: "My mother told me not to watch TV.",
    altAnswers: ["My mom told me not to watch TV."],
    hint: "mother / tell / not to / watch TV",
    words: ["My", "mother", "told", "me", "not", "to", "watch", "TV."],
    note: "「〜しないように言う」は tell + 人 + not to + 動詞の原形。"
  }
];
