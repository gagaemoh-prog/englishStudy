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
  }
];
