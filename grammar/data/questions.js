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
/**
 * 単元ごとの基本ルール
 * 単元名（unit）をキーにして、ポイント（points）と例文（examples）を定義します。
 */
window.UNIT_RULES = {
  "tell / ask / want + 人 + to + 動詞の原形": {
    points: [
      "tell + 人 + to + 動詞の原形：「人に〜するように言う（伝える）」",
      "ask + 人 + to + 動詞の原形：「人に〜するように頼む」",
      "want + 人 + to + 動詞の原形：「人に〜してほしい」",
      "否定形（〜しないように）：「not to + 動詞の原形」の語順にする。",
      "「人」の部分が代名詞のときは、目的格（me, you, him, her, us, them など）を使う。"
    ],
    examples: [
      { en: "My mother told me to clean my room.", jp: "母は私に自分の部屋を掃除するように言いました。" },
      { en: "I asked Ken to help me.", jp: "私はケンに私を手伝ってくれるように頼みました。" },
      { en: "He told them not to run in the hallway.", jp: "彼は彼らに廊下を走らないように言いました。" }
    ]
  },
  "advise / allow / expect + 人 + to + 動詞の原形": {
    points: [
      "advise + 人 + to + 動詞の原形：「人に〜するように忠告する（助言する）」",
      "allow + 人 + to + 動詞の原形：「人が〜するのを許す（許可する）」",
      "expect + 人 + to + 動詞の原形：「人が〜することを期待する（予期する）」",
      "否定形（〜しないように）：to の直前に not を置いて「not to + 動詞の原形」にする。",
      "動詞の advise（つづりは s）と、名詞の advice（つづりは c）のスペルに注意。"
    ],
    examples: [
      { en: "The doctor advised me to get enough sleep.", jp: "医者は私に十分な睡眠をとるように忠告しました。" },
      { en: "My mother allowed me to go to the concert.", jp: "母は私がコンサートに行くことを許してくれました。" },
      { en: "We expect him to win the race.", jp: "私たちは彼がレースに勝つことを期待しています。" }
    ]
  },
  "encourage / order + 人 + to + 動詞の原形": {
    points: [
      "encourage + 人 + to + 動詞の原形：「人に〜するように励ます（勧める）」",
      "order + 人 + to + 動詞の原形：「人に〜するように命じる」",
      "order は tell よりも強い「命令」のニュアンスで使われる。",
      "否定形（〜しないように）：「not to + 動詞の原形」の語順にする。",
      "「人」の部分が代名詞のときは、目的格（me, him, her, us, them など）を使う。"
    ],
    examples: [
      { en: "My teacher encouraged me to join the speech contest.", jp: "先生は私にスピーチコンテストに参加するように励ましました。" },
      { en: "The police officer ordered the man to stop his car.", jp: "警察官はその男に車を止めるように命じました。" },
      { en: "Our coach encouraged us not to give up.", jp: "私たちのコーチは私たちにあきらめないように励ましました。" }
    ]
  },
  "make / call / name + 人・モノ + 形容詞・名詞": {
    points: [
      "make + A + 形容詞 / 名詞：「Aを〜な状態にする / Aを（名詞）にする」",
      "call + A + B（名詞）：「AをBと呼ぶ」",
      "name + A + B（名詞）：「AをBと名付ける」",
      "A（人・モノ）と後ろの語（形容詞・名詞）の間に「A＝後ろの語」の関係が成り立つ。",
      "「Aを何と呼びますか」は What do you call A? の形を使う。"
    ],
    examples: [
      { en: "This song makes me happy.", jp: "この歌は私を幸せにします。" },
      { en: "My friends call me Ken.", jp: "私の友達は私をケンと呼びます。" },
      { en: "We named our dog Pochi.", jp: "私たちは犬をポチと名付けました。" }
    ]
  },
  "keep / leave / find / think + 人・モノ + 形容詞・名詞": {
    points: [
      "keep + A + 形容詞：「Aを〜な状態に保つ」",
      "leave + A + 形容詞：「Aを〜な状態のままにしておく」",
      "find + A + 形容詞 / 名詞：「Aが〜だと分かる（思う）」",
      "think + A + 形容詞 / 名詞：「Aを〜だと思う」",
      "過去形に注意：leave → left、find → found、think → thought。"
    ],
    examples: [
      { en: "Please keep your room clean.", jp: "あなたの部屋をきれいな状態に保ってください。" },
      { en: "Don't leave the door open.", jp: "ドアを開けたままにしないでください。" },
      { en: "I found this book very interesting.", jp: "私はこの本がとてもおもしろいと分かりました。" }
    ]
  },
  "Why ...?（Because 〜 / To + 動詞の原形）": {
    points: [
      "Why ...?（なぜ〜ですか）に対して、理由を文で答えるときは「Because + 主語 + 動詞 〜.」を使う。",
      "目的（〜するためです）を答えるときは、不定詞を使って「To + 動詞の原形 〜.」で答えられる。",
      "Because の後ろは必ず「主語 + 動詞」の形にする（時制も質問に合わせる）。",
      "To の後ろは必ず「動詞の原形」にする。"
    ],
    examples: [
      { en: "Why were you late? — Because I missed the bus.", jp: "なぜ遅れたのですか。— バスに乗り遅れたからです。" },
      { en: "Why did you go to the library? — To study English.", jp: "なぜ図書館に行ったのですか。— 英語を勉強するためです。" }
    ]
  }
};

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
  {
    id: "taw-jp-11",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "The teacher told the students to finish their homework.",
    jp: "先生は生徒たちに宿題を終えるように言いました。",
    note: "tell + 人 + to + 動詞の原形。their homework =「彼らの宿題」。"
  },
  {
    id: "taw-jp-12",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "Mary asked Ken to help her.",
    jp: "メアリーはケンに彼女を手伝ってくれるように頼みました。",
    note: "ask + 人 + to + 動詞の原形 =「人に〜するように頼む」。"
  },
  {
    id: "taw-jp-13",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "jp",
    en: "They want me to be a doctor.",
    jp: "彼らは私に医者になってほしいと思っています。",
    note: "「〜になる」は be動詞の原形 be を使います（to be a doctor）。"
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
  },
  {
    id: "taw-en-11",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "先生は生徒たちに宿題を終えるように言いました。",
    en: "The teacher told the students to finish their homework.",
    altAnswers: [],
    hint: "The teacher / tell / the students / finish / their homework",
    words: ["The", "teacher", "told", "the", "students", "to", "finish", "their", "homework."],
    note: "tell + the students + to finish で「生徒たちに終えるように言う」。"
  },
  {
    id: "taw-en-12",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "メアリーはケンに彼女を手伝ってくれるように頼みました。",
    en: "Mary asked Ken to help her.",
    altAnswers: [],
    hint: "Mary / ask / Ken / help / her",
    words: ["Mary", "asked", "Ken", "to", "help", "her."],
    note: "ask + Ken + to help her で「ケンに彼女を手伝うように頼む」。"
  },
  {
    id: "taw-en-13",
    unit: "tell / ask / want + 人 + to + 動詞の原形",
    type: "en",
    jp: "彼らは私に医者になってほしいと思っています。",
    en: "They want me to be a doctor.",
    altAnswers: ["They want me to become a doctor."],
    hint: "They / want / me / be / a doctor",
    words: ["They", "want", "me", "to", "be", "a", "doctor."],
    note: "want + me + to be a doctor で「私に医者になってほしい」。"
  },

  // =========================================================
  // 単元：advise / allow / expect + 人 + to + 動詞の原形
  // 日本語訳モード用（10問）
  // =========================================================
  {
    id: "aae-jp-01",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "jp",
    en: "The doctor advised me to get enough sleep.",
    jp: "医者は私に十分な睡眠をとるように忠告しました。",
    note: "advise + 人 + to + 動詞の原形 =「人に〜するように忠告する・助言する」。"
  },
  {
    id: "aae-jp-02",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "jp",
    en: "My parents allow me to use my smartphone after dinner.",
    jp: "両親は私が夕食後にスマホを使うことを許してくれます。",
    note: "allow + 人 + to + 動詞の原形 =「人が〜するのを許す・許可する」。"
  },
  {
    id: "aae-jp-03",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "jp",
    en: "We expect him to win the race.",
    jp: "私たちは彼がレースに勝つことを期待しています。",
    note: "expect + 人 + to + 動詞の原形 =「人が〜することを期待する・予期する」。"
  },
  {
    id: "aae-jp-04",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "jp",
    en: "Our teacher advised us to read more books.",
    jp: "私たちの先生は私たちにもっとたくさんの本を読むように助言しました。",
    note: "advise は動詞（つづりは s）、名詞の「助言」は advice（つづりは c）。"
  },
  {
    id: "aae-jp-05",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "jp",
    en: "This school does not allow students to bring games.",
    jp: "この学校は生徒がゲームを持ってくることを許していません。",
    note: "does not allow + 人 + to 〜 で「人が〜するのを許さない」。"
  },
  {
    id: "aae-jp-06",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "jp",
    en: "I did not expect her to come so early.",
    jp: "私は彼女がこんなに早く来るとは思っていませんでした。",
    note: "did not expect + 人 + to 〜 で「人が〜するとは思わなかった・予期しなかった」。"
  },
  {
    id: "aae-jp-07",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "jp",
    en: "She advised Ken not to eat too much fast food.",
    jp: "彼女はケンにファストフードを食べすぎないように忠告しました。",
    note: "「〜しないように忠告する」は advise + 人 + not to + 動詞の原形。"
  },
  {
    id: "aae-jp-08",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "jp",
    en: "My mother allowed me to go to the concert.",
    jp: "母は私がコンサートに行くことを許してくれました。",
    note: "allowed は allow の過去形。"
  },
  {
    id: "aae-jp-09",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "jp",
    en: "Everyone expects the team to do its best.",
    jp: "みんなそのチームが全力を尽くすことを期待しています。",
    note: "主語が Everyone（単数扱い）なので expects。do one's best =「全力を尽くす」。"
  },
  {
    id: "aae-jp-10",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "jp",
    en: "He advised me to take an umbrella today.",
    jp: "彼は私に今日は傘を持っていくように助言しました。",
    note: "take an umbrella =「傘を持っていく」。"
  },

  // =========================================================
  // 単元：advise / allow / expect + 人 + to + 動詞の原形
  // 並べ替えクイズ＆英作文モード用（10問）
  // =========================================================
  {
    id: "aae-en-01",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "en",
    jp: "医者は彼にもっと運動するように忠告しました。",
    en: "The doctor advised him to exercise more.",
    altAnswers: [],
    hint: "doctor / advise / exercise / more",
    words: ["The", "doctor", "advised", "him", "to", "exercise", "more."],
    note: "advise + 目的格(him) + to + 動詞の原形(exercise)。"
  },
  {
    id: "aae-en-02",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "en",
    jp: "父は私がテレビゲームをするのを許してくれました。",
    en: "My father allowed me to play video games.",
    altAnswers: ["My dad allowed me to play video games."],
    hint: "father / allow / play / video games",
    words: ["My", "father", "allowed", "me", "to", "play", "video", "games."],
    note: "allow + 人 + to + 動詞の原形 =「人が〜するのを許す」。"
  },
  {
    id: "aae-en-03",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "en",
    jp: "私はあなたが試験に合格することを期待しています。",
    en: "I expect you to pass the exam.",
    altAnswers: ["I expect you to pass the test."],
    hint: "expect / you / pass / the exam",
    words: ["I", "expect", "you", "to", "pass", "the", "exam."],
    note: "expect + 人 + to + 動詞の原形。「試験に合格する」は pass the exam。"
  },
  {
    id: "aae-en-04",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "en",
    jp: "彼女は私に早く寝るように助言しました。",
    en: "She advised me to go to bed early.",
    altAnswers: [],
    hint: "advise / me / go to bed / early",
    words: ["She", "advised", "me", "to", "go", "to", "bed", "early."],
    note: "「早く寝る」は go to bed early。"
  },
  {
    id: "aae-en-05",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "en",
    jp: "母は私が夜に外出するのを許しません。",
    en: "My mother does not allow me to go out at night.",
    altAnswers: ["My mother doesn't allow me to go out at night.", "My mom doesn't allow me to go out at night."],
    hint: "mother / does not allow / go out / at night",
    words: ["My", "mother", "does", "not", "allow", "me", "to", "go", "out", "at", "night."],
    note: "「外出する」は go out、「夜に」は at night。"
  },
  {
    id: "aae-en-06",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "en",
    jp: "私たちは彼女がよい歌手になることを期待しています。",
    en: "We expect her to become a good singer.",
    altAnswers: ["We expect her to be a good singer."],
    hint: "expect / her / become / a good singer",
    words: ["We", "expect", "her", "to", "become", "a", "good", "singer."],
    note: "expect + her + to become で「彼女が〜になることを期待する」。"
  },
  {
    id: "aae-en-07",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "en",
    jp: "先生は私たちに毎日英語を練習するように助言しました。",
    en: "The teacher advised us to practice English every day.",
    altAnswers: ["Our teacher advised us to practice English every day."],
    hint: "teacher / advise / practice / every day",
    words: ["The", "teacher", "advised", "us", "to", "practice", "English", "every", "day."],
    note: "advise + us + to practice で「私たちに練習するように助言する」。"
  },
  {
    id: "aae-en-08",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "en",
    jp: "この公園は人々が犬を散歩させることを許しています。",
    en: "This park allows people to walk their dogs.",
    altAnswers: [],
    hint: "This park / allow / people / walk their dogs",
    words: ["This", "park", "allows", "people", "to", "walk", "their", "dogs."],
    note: "主語が This park なので allows。「犬を散歩させる」は walk one's dog。"
  },
  {
    id: "aae-en-09",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "en",
    jp: "彼は私に時間通りに来ることを期待しています。",
    en: "He expects me to come on time.",
    altAnswers: ["He expects me to arrive on time."],
    hint: "expect / me / come / on time",
    words: ["He", "expects", "me", "to", "come", "on", "time."],
    note: "「時間通りに」は on time。主語が He なので expects。"
  },
  {
    id: "aae-en-10",
    unit: "advise / allow / expect + 人 + to + 動詞の原形",
    type: "en",
    jp: "彼は私にここで泳がないように忠告しました。",
    en: "He advised me not to swim here.",
    altAnswers: [],
    hint: "advise / me / not to / swim here",
    words: ["He", "advised", "me", "not", "to", "swim", "here."],
    note: "否定の不定詞は not to + 動詞の原形。"
  },

  // =========================================================
  // 単元：encourage / order + 人 + to + 動詞の原形
  // 日本語訳モード用（8問）
  // =========================================================
  {
    id: "eo-jp-01",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "jp",
    en: "My teacher encouraged me to join the speech contest.",
    jp: "先生は私にスピーチコンテストに参加するように励ましました。",
    note: "encourage + 人 + to + 動詞の原形 =「人に〜するように励ます・勧める」。"
  },
  {
    id: "eo-jp-02",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "jp",
    en: "The police officer ordered the man to stop his car.",
    jp: "警察官はその男に車を止めるように命じました。",
    note: "order + 人 + to + 動詞の原形 =「人に〜するように命じる」。"
  },
  {
    id: "eo-jp-03",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "jp",
    en: "She always encourages her children to try new things.",
    jp: "彼女はいつも子どもたちに新しいことに挑戦するように励まします。",
    note: "主語が She なので encourages。try new things =「新しいことに挑戦する」。"
  },
  {
    id: "eo-jp-04",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "jp",
    en: "The captain ordered the players to run around the field.",
    jp: "キャプテンは選手たちにグラウンドの周りを走るように命じました。",
    note: "ordered は order の過去形。run around 〜 =「〜の周りを走る」。"
  },
  {
    id: "eo-jp-05",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "jp",
    en: "My friends encouraged me to keep studying English.",
    jp: "友達は私に英語の勉強を続けるように励ましてくれました。",
    note: "keep + 動詞のing形 =「〜し続ける」。"
  },
  {
    id: "eo-jp-06",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "jp",
    en: "The king ordered his soldiers to protect the castle.",
    jp: "王様は兵士たちに城を守るように命じました。",
    note: "protect =「〜を守る」、castle =「城」。"
  },
  {
    id: "eo-jp-07",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "jp",
    en: "Our coach encouraged us not to give up.",
    jp: "私たちのコーチは私たちにあきらめないように励ましました。",
    note: "encourage + 人 + not to + 動詞の原形 =「人に〜しないように励ます」。give up =「あきらめる」。"
  },
  {
    id: "eo-jp-08",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "jp",
    en: "The teacher ordered the students to sit down.",
    jp: "先生は生徒たちに座るように命じました。",
    note: "sit down =「座る」。tell より強い「命令」のニュアンスが order です。"
  },

  // =========================================================
  // 単元：encourage / order + 人 + to + 動詞の原形
  // 並べ替えクイズ＆英作文モード用（8問）
  // =========================================================
  {
    id: "eo-en-01",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "en",
    jp: "母は私にもう一度挑戦するように励ましました。",
    en: "My mother encouraged me to try again.",
    altAnswers: ["My mom encouraged me to try again."],
    hint: "mother / encourage / try / again",
    words: ["My", "mother", "encouraged", "me", "to", "try", "again."],
    note: "encourage + 人 + to + 動詞の原形 =「人に〜するように励ます」。"
  },
  {
    id: "eo-en-02",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "en",
    jp: "警察官は私たちにそこに立つように命じました。",
    en: "The police officer ordered us to stand there.",
    altAnswers: ["The policeman ordered us to stand there."],
    hint: "police officer / order / stand / there",
    words: ["The", "police", "officer", "ordered", "us", "to", "stand", "there."],
    note: "order + 人 + to + 動詞の原形 =「人に〜するように命じる」。"
  },
  {
    id: "eo-en-03",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "en",
    jp: "私は彼に英語で話すように勧めました。",
    en: "I encouraged him to speak in English.",
    altAnswers: ["I encouraged him to speak English."],
    hint: "encourage / him / speak / in English",
    words: ["I", "encouraged", "him", "to", "speak", "in", "English."],
    note: "encourage には「（勇気づけて）〜するように勧める」という意味もあります。"
  },
  {
    id: "eo-en-04",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "en",
    jp: "彼は犬に待つように命じました。",
    en: "He ordered his dog to wait.",
    altAnswers: ["He ordered the dog to wait."],
    hint: "order / his dog / wait",
    words: ["He", "ordered", "his", "dog", "to", "wait."],
    note: "order + 対象 + to + 動詞の原形 で「〜するように命じる」。"
  },
  {
    id: "eo-en-05",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "en",
    jp: "先生は生徒たちに質問をするように励ましました。",
    en: "The teacher encouraged the students to ask questions.",
    altAnswers: [],
    hint: "teacher / encourage / the students / ask questions",
    words: ["The", "teacher", "encouraged", "the", "students", "to", "ask", "questions."],
    note: "「質問をする」は ask questions。"
  },
  {
    id: "eo-en-06",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "en",
    jp: "上司は彼にその仕事を今日終えるように命じました。",
    en: "His boss ordered him to finish the work today.",
    altAnswers: ["The boss ordered him to finish the work today."],
    hint: "His boss / order / finish / the work / today",
    words: ["His", "boss", "ordered", "him", "to", "finish", "the", "work", "today."],
    note: "「〜を終える」は finish。"
  },
  {
    id: "eo-en-07",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "en",
    jp: "彼女は私に夢を追いかけるように励ましました。",
    en: "She encouraged me to follow my dream.",
    altAnswers: ["She encouraged me to chase my dream."],
    hint: "encourage / me / follow / my dream",
    words: ["She", "encouraged", "me", "to", "follow", "my", "dream."],
    note: "「夢を追う」は follow one's dream。"
  },
  {
    id: "eo-en-08",
    unit: "encourage / order + 人 + to + 動詞の原形",
    type: "en",
    jp: "その男性は彼らに動かないように命じました。",
    en: "The man ordered them not to move.",
    altAnswers: [],
    hint: "The man / order / them / not to move",
    words: ["The", "man", "ordered", "them", "not", "to", "move."],
    note: "「〜しないように命じる」は order + 人 + not to + 動詞の原形。"
  },

  // =========================================================
  // 単元：make / call / name + 人・モノ + 形容詞・名詞
  // 日本語訳モード用（10問）
  // =========================================================
  {
    id: "mcn-jp-01",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "This song makes me happy.",
    jp: "この歌は私を幸せにします。",
    note: "make + 人・モノ + 形容詞 =「〜を…にする」。"
  },
  {
    id: "mcn-jp-02",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "My friends call me Ken.",
    jp: "私の友達は私をケンと呼びます。",
    note: "call + A + B =「AをBと呼ぶ」。"
  },
  {
    id: "mcn-jp-03",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "We named our dog Pochi.",
    jp: "私たちは犬をポチと名付けました。",
    note: "name + A + B =「AをBと名付ける」。"
  },
  {
    id: "mcn-jp-04",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "The news made everyone sad.",
    jp: "そのニュースはみんなを悲しくさせました。",
    note: "made は make の過去形。make + 人 + 形容詞で「人を〜な気持ちにさせる」。"
  },
  {
    id: "mcn-jp-05",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "People call Kyoto an old city.",
    jp: "人々は京都を古い都市と呼びます。",
    note: "call + Kyoto + an old city で「京都を古い都市と呼ぶ」。"
  },
  {
    id: "mcn-jp-06",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "They named their baby Hana.",
    jp: "彼らは赤ちゃんをハナと名付けました。",
    note: "name + 人 + 名前 で「〜と名付ける」。"
  },
  {
    id: "mcn-jp-07",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "His joke made us angry.",
    jp: "彼の冗談は私たちを怒らせました。",
    note: "make + us + angry =「私たちを怒らせる」。"
  },
  {
    id: "mcn-jp-08",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "We call this flower a sunflower.",
    jp: "私たちはこの花をヒマワリと呼びます。",
    note: "call + this flower + a sunflower。"
  },
  {
    id: "mcn-jp-09",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "She named her cat Momo.",
    jp: "彼女は自分の猫をモモと名付けました。",
    note: "named は name の過去形。"
  },
  {
    id: "mcn-jp-10",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "Hard work made him a great player.",
    jp: "一生懸命な努力が彼を素晴らしい選手にしました。",
    note: "make + A + 名詞 =「Aを（名詞）にする」。"
  },
  {
    id: "mcn-jp-11",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "Don't make the boy sad.",
    jp: "その男の子を悲しくさせないでください。",
    note: "否定の命令文 Don't + make + 人 + 形容詞。"
  },
  {
    id: "mcn-jp-12",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "Everyone calls you the star.",
    jp: "みんなあなたをそのスターと呼びます。",
    note: "Everyone は単数扱いなので calls。call + A + B =「AをBと呼ぶ」。"
  },
  {
    id: "mcn-jp-13",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "I named the cat Tama.",
    jp: "私はその猫をタマと名付けました。",
    note: "name + A + B =「AをBと名付ける」。"
  },

  // =========================================================
  // 単元：make / call / name + 人・モノ + 形容詞・名詞
  // 並べ替えクイズ＆英作文モード用（10問）
  // =========================================================
  {
    id: "mcn-en-01",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "音楽は私を幸せにします。",
    en: "Music makes me happy.",
    altAnswers: [],
    hint: "Music / make / me / happy",
    words: ["Music", "makes", "me", "happy."],
    note: "主語が Music（三人称単数）なので makes。"
  },
  {
    id: "mcn-en-02",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "私をユミと呼んでください。",
    en: "Please call me Yumi.",
    altAnswers: ["Call me Yumi, please."],
    hint: "Please / call / me / Yumi",
    words: ["Please", "call", "me", "Yumi."],
    note: "call + A + B =「AをBと呼ぶ」。命令文なので動詞の原形 call。"
  },
  {
    id: "mcn-en-03",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "私たちは猫をタマと名付けました。",
    en: "We named our cat Tama.",
    altAnswers: ["We named the cat Tama."],
    hint: "name / our cat / Tama",
    words: ["We", "named", "our", "cat", "Tama."],
    note: "name + A + B =「AをBと名付ける」。"
  },
  {
    id: "mcn-en-04",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "その映画は彼女を悲しくさせました。",
    en: "The movie made her sad.",
    altAnswers: [],
    hint: "The movie / make / her / sad",
    words: ["The", "movie", "made", "her", "sad."],
    note: "過去形なので made。her は目的格。"
  },
  {
    id: "mcn-en-05",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "みんな彼をトムと呼びます。",
    en: "Everyone calls him Tom.",
    altAnswers: [],
    hint: "Everyone / call / him / Tom",
    words: ["Everyone", "calls", "him", "Tom."],
    note: "Everyone は単数扱いなので calls。"
  },
  {
    id: "mcn-en-06",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "彼は自分の犬をラッキーと名付けました。",
    en: "He named his dog Lucky.",
    altAnswers: [],
    hint: "name / his dog / Lucky",
    words: ["He", "named", "his", "dog", "Lucky."],
    note: "name + his dog + Lucky。"
  },
  {
    id: "mcn-en-07",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "この仕事は私を疲れさせました。",
    en: "This work made me tired.",
    altAnswers: ["This job made me tired."],
    hint: "This work / make / me / tired",
    words: ["This", "work", "made", "me", "tired."],
    note: "「疲れた」は形容詞 tired。"
  },
  {
    id: "mcn-en-08",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "あなたはこの鳥を英語で何と呼びますか。",
    en: "What do you call this bird in English?",
    altAnswers: [],
    hint: "What / call / this bird / in English",
    words: ["What", "do", "you", "call", "this", "bird", "in", "English?"],
    note: "What do you call A? =「Aを何と呼びますか」。よく出る重要表現です。"
  },
  {
    id: "mcn-en-09",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "彼女たちはそのチームを「スターズ」と名付けました。",
    en: "They named the team Stars.",
    altAnswers: [],
    hint: "They / name / the team / Stars",
    words: ["They", "named", "the", "team", "Stars."],
    note: "name + the team + Stars。"
  },
  {
    id: "mcn-en-10",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "私たちは彼をキャプテンにしました。",
    en: "We made him our captain.",
    altAnswers: ["We made him captain.", "We made him the captain."],
    hint: "make / him / our captain",
    words: ["We", "made", "him", "our", "captain."],
    note: "make + 人 + 名詞 =「人を（役職・立場など）にする」。"
  },
  {
    id: "mcn-en-11",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "その男の子を悲しくさせないでください。",
    en: "Don't make the boy sad.",
    altAnswers: ["Do not make the boy sad.", "Please don't make the boy sad."],
    hint: "Don't / make / the boy / sad",
    words: ["Don't", "make", "the", "boy", "sad."],
    note: "否定の命令文 Don't + make + 人 + 形容詞。"
  },
  {
    id: "mcn-en-12",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "みんなあなたをそのスターと呼びます。",
    en: "Everyone calls you the star.",
    altAnswers: ["Everyone calls you a star."],
    hint: "Everyone / call / you / the star",
    words: ["Everyone", "calls", "you", "the", "star."],
    note: "Everyone は単数扱いなので calls。"
  },
  {
    id: "mcn-en-13",
    unit: "make / call / name + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "私はその猫をタマと名付けました。",
    en: "I named the cat Tama.",
    altAnswers: [],
    hint: "name / the cat / Tama",
    words: ["I", "named", "the", "cat", "Tama."],
    note: "name + the cat + Tama で「その猫をタマと名付ける」。"
  },

  // =========================================================
  // 単元：keep / leave / find / think + 人・モノ + 形容詞・名詞
  // 日本語訳モード用（12問）
  // =========================================================
  {
    id: "klft-jp-01",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "Please keep your room clean.",
    jp: "あなたの部屋をきれいな状態に保ってください。",
    note: "keep + A + 形容詞 =「Aを〜な状態に保つ」。"
  },
  {
    id: "klft-jp-02",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "Don't leave the door open.",
    jp: "ドアを開けたままにしないでください。",
    note: "leave + A + 形容詞 =「Aを〜な状態のままにしておく」。"
  },
  {
    id: "klft-jp-03",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "I found this book very interesting.",
    jp: "私はこの本がとてもおもしろいと分かりました。",
    note: "find + A + 形容詞 =「Aが〜だと分かる・思う」。found は find の過去形。"
  },
  {
    id: "klft-jp-04",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "I think him a kind person.",
    jp: "私は彼を親切な人だと思います。",
    note: "think + A + 名詞/形容詞 =「Aを〜だと思う」。"
  },
  {
    id: "klft-jp-05",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "This coat keeps me warm.",
    jp: "このコートは私を暖かく保ってくれます。",
    note: "keep + me + warm =「私を暖かく保つ」。"
  },
  {
    id: "klft-jp-06",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "He left the window closed.",
    jp: "彼は窓を閉めたままにしました。",
    note: "left は leave の過去形。closed は「閉まった」という形容詞。"
  },
  {
    id: "klft-jp-07",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "We found the math problem difficult.",
    jp: "私たちはその数学の問題が難しいと分かりました。",
    note: "find + the math problem + difficult。"
  },
  {
    id: "klft-jp-08",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "She thinks the plan very good.",
    jp: "彼女はその計画がとてもよいと思っています。",
    note: "主語が She なので thinks。"
  },
  {
    id: "klft-jp-09",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "We should keep the park clean.",
    jp: "私たちはその公園をきれいに保つべきです。",
    note: "should keep + A + clean で「Aをきれいに保つべきだ」。"
  },
  {
    id: "klft-jp-10",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "Please leave me alone.",
    jp: "私をひとりにしておいてください。",
    note: "leave + 人 + alone =「人をひとりにしておく・そっとしておく」。"
  },
  {
    id: "klft-jp-11",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "I found him a good friend.",
    jp: "私は彼がよい友達だと分かりました。",
    note: "find + A + 名詞 =「Aが（名詞）だと分かる」。"
  },
  {
    id: "klft-jp-12",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "jp",
    en: "Everyone thought the story true.",
    jp: "みんなその話が本当だと思いました。",
    note: "thought は think の過去形。true =「本当の」。"
  },

  // =========================================================
  // 単元：keep / leave / find / think + 人・モノ + 形容詞・名詞
  // 並べ替えクイズ＆英作文モード用（12問）
  // =========================================================
  {
    id: "klft-en-01",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "部屋をきれいにしておきなさい。",
    en: "Keep your room clean.",
    altAnswers: ["Keep the room clean."],
    hint: "Keep / your room / clean",
    words: ["Keep", "your", "room", "clean."],
    note: "keep + A + 形容詞 =「Aを〜な状態に保つ」。"
  },
  {
    id: "klft-en-02",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "窓を開けたままにしてください。",
    en: "Please leave the window open.",
    altAnswers: ["Leave the window open, please."],
    hint: "Please / leave / the window / open",
    words: ["Please", "leave", "the", "window", "open."],
    note: "leave + A + open =「Aを開けたままにする」。"
  },
  {
    id: "klft-en-03",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "私は英語が楽しいと分かりました。",
    en: "I found English fun.",
    altAnswers: ["I found English interesting."],
    hint: "find / English / fun",
    words: ["I", "found", "English", "fun."],
    note: "find + A + 形容詞 =「Aが〜だと分かる」。"
  },
  {
    id: "klft-en-04",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "私はこの映画がおもしろいと思います。",
    en: "I think this movie interesting.",
    altAnswers: [],
    hint: "think / this movie / interesting",
    words: ["I", "think", "this", "movie", "interesting."],
    note: "think + A + 形容詞 =「Aを〜だと思う」。"
  },
  {
    id: "klft-en-05",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "この飲み物はあなたを涼しく保ちます。",
    en: "This drink keeps you cool.",
    altAnswers: [],
    hint: "This drink / keep / you / cool",
    words: ["This", "drink", "keeps", "you", "cool."],
    note: "主語が This drink なので keeps。"
  },
  {
    id: "klft-en-06",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "彼女はかばんを空のままにしておきました。",
    en: "She left her bag empty.",
    altAnswers: ["She left the bag empty."],
    hint: "leave / her bag / empty",
    words: ["She", "left", "her", "bag", "empty."],
    note: "empty =「空の」。left は leave の過去形。"
  },
  {
    id: "klft-en-07",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "彼はその箱が空だと分かりました。",
    en: "He found the box empty.",
    altAnswers: [],
    hint: "find / the box / empty",
    words: ["He", "found", "the", "box", "empty."],
    note: "find + the box + empty で「箱が空だと分かる」。"
  },
  {
    id: "klft-en-08",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "私たちは彼女がよい先生だと思います。",
    en: "We think her a good teacher.",
    altAnswers: [],
    hint: "think / her / a good teacher",
    words: ["We", "think", "her", "a", "good", "teacher."],
    note: "think + A + 名詞 =「Aを（名詞）だと思う」。"
  },
  {
    id: "klft-en-09",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "彼はいつも机をきれいに保っています。",
    en: "He always keeps his desk clean.",
    altAnswers: [],
    hint: "always / keep / his desk / clean",
    words: ["He", "always", "keeps", "his", "desk", "clean."],
    note: "頻度を表す always は一般動詞 keeps の前に置きます。"
  },
  {
    id: "klft-en-10",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "私をひとりにしておかないでください。",
    en: "Don't leave me alone.",
    altAnswers: ["Do not leave me alone.", "Please don't leave me alone."],
    hint: "Don't / leave / me / alone",
    words: ["Don't", "leave", "me", "alone."],
    note: "否定の命令文 Don't + 動詞の原形。leave me alone =「私をひとりにしておく」。"
  },
  {
    id: "klft-en-11",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "彼女はその質問が簡単だと分かりました。",
    en: "She found the question easy.",
    altAnswers: [],
    hint: "find / the question / easy",
    words: ["She", "found", "the", "question", "easy."],
    note: "「簡単な」は easy。found は find の過去形。"
  },
  {
    id: "klft-en-12",
    unit: "keep / leave / find / think + 人・モノ + 形容詞・名詞",
    type: "en",
    jp: "私は彼の考えが正しいと思いました。",
    en: "I thought his idea right.",
    altAnswers: ["I thought his idea correct."],
    hint: "think / his idea / right",
    words: ["I", "thought", "his", "idea", "right."],
    note: "thought は think の過去形。「正しい」は right。"
  },

  // =========================================================
  // 単元：Why ...?（Because 〜 / To + 動詞の原形）
  // 日本語訳モード用（12問：Because 4問 / To+動詞 8問）
  // =========================================================
  {
    id: "why-jp-01",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "jp",
    en: "Why were you late? — Because I missed the bus.",
    jp: "なぜ遅れたのですか。— バスに乗り遅れたからです。",
    note: "Why ...? に対して理由を文で答えるときは Because + 主語 + 動詞 〜. を使います。"
  },
  {
    id: "why-jp-02",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "jp",
    en: "Why do you like summer? — Because I like swimming.",
    jp: "なぜ夏が好きなのですか。— 泳ぐのが好きだからです。",
    note: "Because + 主語 + 動詞 で「〜だからです」。"
  },
  {
    id: "why-jp-03",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "jp",
    en: "Why did she stay home yesterday? — Because she had a cold.",
    jp: "なぜ彼女は昨日家にいたのですか。— 風邪をひいていたからです。",
    note: "have a cold =「風邪をひいている」。過去形なので had a cold。"
  },
  {
    id: "why-jp-04",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "jp",
    en: "Why are you so happy? — Because I passed the exam.",
    jp: "なぜそんなにうれしいのですか。— 試験に合格したからです。",
    note: "pass the exam =「試験に合格する」。"
  },
  {
    id: "why-jp-05",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "jp",
    en: "Why did you go to the library? — To study English.",
    jp: "なぜ図書館に行ったのですか。— 英語を勉強するためです。",
    note: "目的を答えるときは不定詞を使って To + 動詞の原形（〜するためです）と答えられます。"
  },
  {
    id: "why-jp-06",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "jp",
    en: "Why did Ken go to the park? — To play soccer with his friends.",
    jp: "なぜケンは公園に行ったのですか。— 友達とサッカーをするためです。",
    note: "To play soccer =「サッカーをするため（です）」。"
  },
  {
    id: "why-jp-07",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "jp",
    en: "Why do you get up early every day? — To walk my dog.",
    jp: "なぜ毎日早く起きるのですか。— 犬の散歩をするためです。",
    note: "walk my dog =「犬を散歩させる」。"
  },
  {
    id: "why-jp-08",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "jp",
    en: "Why did she go to London? — To learn music.",
    jp: "なぜ彼女はロンドンに行ったのですか。— 音楽を学ぶためです。",
    note: "To learn music =「音楽を学ぶため（です）」。"
  },
  {
    id: "why-jp-09",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "jp",
    en: "Why did you buy those flowers? — To give them to my mother.",
    jp: "なぜその花を買ったのですか。— 母にあげるためです。",
    note: "give A to B =「AをBにあげる」。"
  },
  {
    id: "why-jp-10",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "jp",
    en: "Why did he come to Japan? — To visit his uncle.",
    jp: "なぜ彼は日本に来たのですか。— おじを訪ねるためです。",
    note: "To visit his uncle =「おじを訪ねるため（です）」。"
  },
  {
    id: "why-jp-11",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "jp",
    en: "Why do you save money? — To buy a new bike.",
    jp: "なぜお金を貯めているのですか。— 新しい自転車を買うためです。",
    note: "save money =「お金を貯める」。To buy 〜 =「〜を買うためです」。"
  },
  {
    id: "why-jp-12",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "jp",
    en: "Why did they go to the station? — To meet their grandmother.",
    jp: "なぜ彼らは駅に行ったのですか。— 祖母に会う（迎えに行く）ためです。",
    note: "To meet 〜 =「〜に会うため（迎えに行くため）です」。"
  },

  // =========================================================
  // 単元：Why ...?（Because 〜 / To + 動詞の原形）
  // 並べ替えクイズ＆英作文モード用（12問：Because 4問 / To+動詞 8問）
  // =========================================================
  {
    id: "why-en-01",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "en",
    jp: "Q: Why did you go to bed early? / A: 疲れていたからです。（Aを英語に）",
    en: "Because I was tired.",
    altAnswers: [],
    hint: "Because / I / was / tired",
    words: ["Because", "I", "was", "tired."],
    note: "過去の理由なので Because I was tired. と答えます。"
  },
  {
    id: "why-en-02",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "en",
    jp: "Q: Why do you like English? / A: おもしろいからです。（Aを英語に）",
    en: "Because it is interesting.",
    altAnswers: ["Because it's interesting."],
    hint: "Because / it / is / interesting",
    words: ["Because", "it", "is", "interesting."],
    note: "English を受けて主語は it にします。"
  },
  {
    id: "why-en-03",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "en",
    jp: "Q: Why didn't you go out yesterday? / A: 雨が降っていたからです。（Aを英語に）",
    en: "Because it rained.",
    altAnswers: ["Because it was rainy.", "Because it was raining."],
    hint: "Because / it / rained",
    words: ["Because", "it", "rained."],
    note: "天気を表す主語は it を使います。"
  },
  {
    id: "why-en-04",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "en",
    jp: "Q: Why did he run so fast? / A: 彼は急いでいたからです。（Aを英語に）",
    en: "Because he was in a hurry.",
    altAnswers: [],
    hint: "Because / he / was / in a hurry",
    words: ["Because", "he", "was", "in", "a", "hurry."],
    note: "be in a hurry =「急いでいる」。"
  },
  {
    id: "why-en-05",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "en",
    jp: "Q: Why did you go to the store? / A: 牛乳を買うためです。（Aを英語に）",
    en: "To buy some milk.",
    altAnswers: ["To buy milk."],
    hint: "To / buy / some milk",
    words: ["To", "buy", "some", "milk."],
    note: "目的を答えるときは To + 動詞の原形 を使います。"
  },
  {
    id: "why-en-06",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "en",
    jp: "Q: Why did she go to the library? / A: 本を借りるためです。（Aを英語に）",
    en: "To borrow a book.",
    altAnswers: ["To borrow some books.", "To borrow books."],
    hint: "To / borrow / a book",
    words: ["To", "borrow", "a", "book."],
    note: "「借りる」は borrow。To borrow a book. =「本を借りるためです」。"
  },
  {
    id: "why-en-07",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "en",
    jp: "Q: Why did you get up early? / A: 一番電車に乗るためです。（Aを英語に）",
    en: "To catch the first train.",
    altAnswers: ["To take the first train."],
    hint: "To / catch / the first train",
    words: ["To", "catch", "the", "first", "train."],
    note: "「電車に乗る・間に合う」は catch the train。"
  },
  {
    id: "why-en-08",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "en",
    jp: "Q: Why does Ken practice every day? / A: 次の試合に勝つためです。（Aを英語に）",
    en: "To win the next game.",
    altAnswers: [],
    hint: "To / win / the next game",
    words: ["To", "win", "the", "next", "game."],
    note: "To win 〜 =「〜に勝つためです」。"
  },
  {
    id: "why-en-09",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "en",
    jp: "Q: Why did you call Yumi? / A: 彼女をパーティーに招待するためです。（Aを英語に）",
    en: "To invite her to the party.",
    altAnswers: [],
    hint: "To / invite / her / to the party",
    words: ["To", "invite", "her", "to", "the", "party."],
    note: "invite A to B =「AをBに招待する」。"
  },
  {
    id: "why-en-10",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "en",
    jp: "Q: Why did he go to Kyoto? / A: 古いお寺を見るためです。（Aを英語に）",
    en: "To see old temples.",
    altAnswers: ["To visit old temples."],
    hint: "To / see / old temples",
    words: ["To", "see", "old", "temples."],
    note: "temple =「お寺」。複数形 temples にします。"
  },
  {
    id: "why-en-11",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "en",
    jp: "Q: Why do you study math hard? / A: 先生になるためです。（Aを英語に）",
    en: "To become a teacher.",
    altAnswers: ["To be a teacher."],
    hint: "To / become / a teacher",
    words: ["To", "become", "a", "teacher."],
    note: "To become a teacher. =「先生になるためです」。"
  },
  {
    id: "why-en-12",
    unit: "Why ...?（Because 〜 / To + 動詞の原形）",
    type: "en",
    jp: "Q: Why did she open the window? / A: 新鮮な空気を入れるためです。（Aを英語に）",
    en: "To get some fresh air.",
    altAnswers: ["To get fresh air."],
    hint: "To / get / some fresh air",
    words: ["To", "get", "some", "fresh", "air."],
    note: "fresh air =「新鮮な空気」。"
  }
];
