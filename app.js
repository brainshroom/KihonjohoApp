// --- Embedded Question Data ---
const questionsAll = [
	// --- R6年度模擬試験 ---
	{ number: 1, question: "XとYは0または1をとる変数。X□Yを演算としたとき、真理値表に一致するものはどれか。", choices: { ア: "X□Y = ANDの真理値表", イ: "X□Y = ORの真理値表", ウ: "X□Y = XORの真理値表", エ: "X□Y = NANDの真理値表" }, answer: "ウ", explanation: "与えられた表はXORの動作（排他的論理和）と一致する。", category: "mogishiken", year: "R6" },
	{ number: 2, question: "キーが小文字アルファベット1文字のデータを、ASCIIコードの1の位をハッシュ関数として大きさ10のハッシュ表に格納する。衝突する組はどれか。", choices: { ア: "a と i", イ: "b と r", ウ: "c と l", エ: "d と x" }, answer: "エ", explanation: "ASCIIコードの1の位が同じ組が衝突。d(100)とx(120)で両方とも末尾0。", category: "mogishiken", year: "R6" },
	{ number: 3, question: "CPU XとYで実行時間が等しかった。このときのキャッシュヒット率は幾らか。", choices: { ア: "0.75", イ: "0.90", ウ: "0.95", エ: "0.96" }, answer: "イ", explanation: "平均アクセス時間の式を立てると、ヒット率0.9で両者の実行時間が一致する。", category: "mogishiken", year: "R6" },
	{ number: 4, question: "MTBF=3000時間, MTTR=1000時間。今年度から20%改善と10%改善を行った翌年度の稼働率は？", choices: { ア: "69", イ: "73", ウ: "77", エ: "80" }, answer: "エ", explanation: "翌年度MTBF=3600, MTTR=900 → 稼働率=3600/(3600+900)=0.80。", category: "mogishiken", year: "R6" },
	{ number: 5, question: "複数のWebサービス入出力処理を連結して新サービスを作る“ロジックマッシュアップ”の例はどれか。", choices: { ア: "飲食店情報＋地図を表示", イ: "投資情報＋経済指標をグラフ化", ウ: "宿泊施設リスト＋空室情報を統合", エ: "地図を部分更新して表示" }, answer: "ウ", explanation: "複数のサービスを連結して処理を組み合わせているのは宿泊＋空室情報統合。", category: "mogishiken", year: "R6" },
	{ number: 6, question: "液晶ディスプレイなどで傾いた直線の境界を滑らかにする手法は？", choices: { ア: "アンチエイリアシング", イ: "シェーディング", ウ: "テクスチャマッピング", エ: "バンプマッピング" }, answer: "ア", explanation: "アンチエイリアシングはギザギザを滑らかにする技術。", category: "mogishiken", year: "R6" },
	{ number: 7, question: "DBMSに実装すべき原子性(atomicity)とはどれか。", choices: { ア: "同じ処理は何度やっても同じ結果", イ: "障害があっても更新内容は保証される", ウ: "処理は全て実行されるか全て取り消されるか", エ: "一つのトランザクションの結果は他に影響しない" }, answer: "ウ", explanation: "原子性はトランザクションがオールオアナッシングであること。", category: "mogishiken", year: "R6" },
	{ number: 8, question: "LAN間接続装置について正しいのはどれか。", choices: { ア: "ゲートウェイは第1～3層だけ変換", イ: "ブリッジはIPアドレスで中継", ウ: "リピータは信号を増幅して伝送距離を延ばす", エ: "ルータはMACアドレスで中継" }, answer: "ウ", explanation: "リピータは物理層で信号を増幅して中継する。", category: "mogishiken", year: "R6" },
	{ number: 9, question: "ペネトレーションテストに該当するのはどれか。", choices: { ア: "設計書やソースコードにセキュリティ問題がないか確認", イ: "コンテンツファイルのハッシュ値を確認", ウ: "脆弱性を探索し実際に侵入できるか確認", エ: "IPFIXから異常な通信を確認" }, answer: "ウ", explanation: "ペネトレーションテストは実際に侵入可能かを試すテスト。", category: "mogishiken", year: "R6" },
	{ number: 10, question: "SQLインジェクション対策として有効なのはどれか。", choices: { ア: "URL出力をhttp/httpsに限定", イ: "外部パラメータで直接ファイル名を指定しない", ウ: "スタイルシートを任意サイトから取り込まない", エ: "プレースホルダを使って命令文を組み立てる" }, answer: "エ", explanation: "SQLインジェクションはプレースホルダ使用で防止できる。", category: "mogishiken", year: "R6" },
	{ number: 11, question: "階層構造のモジュール結合テストで下位モジュールの代替となるものはどれか。", choices: { ア: "エミュレータ", イ: "シミュレータ", ウ: "スタブ", エ: "ドライバ" }, answer: "ウ", explanation: "トップダウンテストではスタブを使用する。", category: "mogishiken", year: "R6" },
	{ number: 12, question: "スクラムのイベントで毎日決まった時間に進捗を共有するのはどれか。", choices: { ア: "スプリントプランニング", イ: "スプリントレトロスペクティブ", ウ: "スプリントレビュー", エ: "デイリースクラム" }, answer: "エ", explanation: "デイリースクラムは毎日短時間で進捗共有を行う。", category: "mogishiken", year: "R6" },
	{ number: 13, question: "アローダイアグラムで表されるプロジェクトは完了まで最少で何日か。", choices: { ア: "105", イ: "115", ウ: "120", エ: "125" }, answer: "ウ", explanation: "クリティカルパスを計算すると120日となる。", category: "mogishiken", year: "R6" },
	{ number: 14, question: "開発部門と運用部門が別組織のとき、新規サービス設計移行を円滑に進める方法はどれか。", choices: { ア: "運用テスト後に開発部門が説明", イ: "運用テストは運用部門だけで実施", ウ: "運用部門も要件抽出に積極参加する", エ: "開発部門が運用マニュアルを作成して引き渡す" }, answer: "ウ", explanation: "開発と運用の連携強化が重要であり、要件抽出に運用部門が参加すべき。", category: "mogishiken", year: "R6" },
	{ number: 15, question: "ビッグデータ分析の前段階で非構造化データを構造化に加工する例はどれか。", choices: { ア: "財務データを抽出して表計算に加工", イ: "個人情報を匿名化加工", ウ: "住所データの表記を統一", エ: "SNS口コミを分解して要約・データ化" }, answer: "エ", explanation: "口コミを単語ごとに分解して要約し、分析可能な構造化データにする例。", category: "mogishiken", year: "R6" },
	{ number: 16, question: "コアコンピタンスを説明したものはどれか。", choices: { ア: "経営活動の基本精神", イ: "事業戦略の到達目標", ウ: "環境に関する機会と脅威", エ: "競争優位の源泉となる経営資源や能力" }, answer: "エ", explanation: "コアコンピタンスは他社に対する競争優位の源泉。", category: "mogishiken", year: "R6" },
	{ number: 17, question: "ブルーオーシャンの説明として適切なのはどれか。", choices: { ア: "競争が存在していない未知の市場", イ: "コモディティ化した既存市場", ウ: "アイディアを事業化するまでの期間", エ: "市場化における障壁" }, answer: "ア", explanation: "ブルーオーシャンは競争のない未開拓市場。", category: "mogishiken", year: "R6" },
	{ number: 18, question: "HRテックの説明はどれか。", choices: { ア: "住宅のエネルギー管理を支援するソリューション", イ: "業界秩序を破壊する新しいICTやビジネスモデル", ウ: "金融サービスのための新しい情報技術", エ: "人事領域でICTを活用し業務改善や社員満足を図る" }, answer: "エ", explanation: "HRテックは人事領域にICTを適用するソリューション。", category: "mogishiken", year: "R6" },
	{ number: 19, question: "要因xと品質特性yの関係を示す図から読み取れることはどれか。", choices: { ア: "2次回帰係数の計算が必要", イ: "yからxを推定する回帰式は同じ", ウ: "xとyの相関係数は正", エ: "xとyの相関係数は負" }, answer: "エ", explanation: "図から負の傾向が見られるため相関は負。", category: "mogishiken", year: "R6" },
	{ number: 20, question: "日本で産業財産権と総称される四つの権利はどれか。", choices: { ア: "意匠権, 実用新案権, 商標権, 特許権", イ: "意匠権, 実用新案権, 著作権, 特許権", ウ: "意匠権, 商標権, 著作権, 特許権", エ: "実用新案権, 商標権, 著作権, 特許権" }, answer: "ア", explanation: "産業財産権は特許権、実用新案権、意匠権、商標権の4つ。", category: "mogishiken", year: "R6" },
	{"number": 1, "question": "大規模言語モデルを用いた自然言語処理において，事前学習済みのモデルに対して行う，ファインチューニングに関する記述として，最も適切なものはどれか。", "choices": {"ア": "強化学習を行い，最適な結果が得られるようにする。", "イ": "事前学習と同じデータを繰り返し用いて学習を行い，モデルの精度を高めるようにする。", "ウ": "大量のテキストデータを用いて学習を行い，モデルの精度を高めるようにする。", "エ": "特定のデータを用いて追加で学習を行い，目的とするタスクに適用できるようにする。"}, "answer": "エ", "explanation": "ファインチューニングは、事前学習済みモデルを特定タスク用のデータで追加学習し、目的タスクに適用可能にする手法。", "category": "mogishiken", "year": "R7"},
	{"number": 2, "question": "浮動小数点形式で表現された数値の演算結果における丸め誤差の説明はどれか。", "choices": {"ア": "演算結果がコンピュータの扱える最大値を超えることによって生じる誤差である。", "イ": "数表現のけた数に限度があるので，最下位けたより小さい部分について四捨五入や切上げ，切捨てを行うことによって生じる誤差である。", "ウ": "乗除算において，指数部が小さい方の数値の仮数部の下位部分が失われることによって生じる誤差である。", "エ": "絶対値がほぼ等しい数値の加減算において，上位の有効数字が失われることによって生じる誤差である。"}, "answer": "イ", "explanation": "丸め誤差は有限桁数で表せない部分を四捨五入や切り捨てすることによって発生する。", "category": "mogishiken", "year": "R7"},
	{"number": 3, "question": "図の木構造は2分探索木である。a～gの値の大小関係として，適切なものはどれか。", "choices": {"ア": "a ＜ b ＜ d ＜ e ＜ c ＜ f ＜ g", "イ": "d ＜ b ＜ e ＜ a ＜ f ＜ c ＜ g", "ウ": "d ＜ e ＜ f ＜ g ＜ b ＜ c ＜ a", "エ": "g ＜ f ＜ c ＜ e ＜ d ＜ b ＜ a"}, "answer": "イ", "explanation": "2分探索木は「左部分木 < 根 < 右部分木」が成り立つため、イが正しい。", "category": "mogishiken", "year": "R7"},
	{"number": 4, "question": "MTBFは4000時間，MTTRは1000時間の装置がある。今後6年間，毎年MTBFを100時間ずつ改善し，MTTRを100時間ずつ改善する。6年後の稼働率は幾らか。", "choices": {"ア": "0.88", "イ": "0.90", "ウ": "0.92", "エ": "0.94"}, "answer": "ウ", "explanation": "6年後: MTBF=4600, MTTR=400 → 稼働率=4600/(4600+400)=0.92。", "category": "mogishiken", "year": "R7"},
	{"number": 5, "question": "ローコード開発ツールを用いたソフトウェア開発の説明はどれか。", "choices": {"ア": "GUIで部品を組み合わせ，一部コードも記述してアプリを作成する。", "イ": "GUIで部品を組み合わせるだけでソースコードを記述せずに作成する。", "ウ": "枠組みを参照し，独自コードを書いてアプリを作成する。", "エ": "ユーザ操作を登録し，自動化ツールに代行させる。"}, "answer": "ア", "explanation": "ローコードはGUI操作＋必要に応じて少量のコード記述でアプリを作成する。", "category": "mogishiken", "year": "R7"},
	{"number": 6, "question": "“商品”表に対するSQL文と同じ結果が得られるSELECT文はどれか。 SELECT * FROM 商品 WHERE 仕入先ID IN ('M002', 'M004')", "choices": {"ア": "仕入先ID = 'M002' AND 仕入先ID = 'M004'", "イ": "SELECT * ... INTERSECT ...", "ウ": "仕入先ID = 'M002' OR 仕入先ID = 'M004'", "エ": "仕入先ID BETWEEN 'M002' AND 'M004'"}, "answer": "ウ", "explanation": "IN句はOR条件と等価。よってウが正しい。", "category": "mogishiken", "year": "R7"},
	{"number": 7, "question": "1GBの動画データを40Mbit/sの回線でダウンロードしたところ5分掛かった。制御情報が20%付加されるとき，回線利用率はおよそ何%か。", "choices": {"ア": "10", "イ": "53", "ウ": "67", "エ": "80"}, "answer": "エ", "explanation": "1GB=8Gbit。制御情報20%で9.6Gbit。300秒で→32Mbit/s。40に対して利用率=80%。", "category": "mogishiken", "year": "R7"},
	{"number": 8, "question": "HTTPとHTTPSを比較した場合，HTTPSだけがもつ特徴はどれか。", "choices": {"ア": "cookieを用いたセッション管理", "イ": "IDとパスワード認証", "ウ": "Webブラウザキャッシュ", "エ": "サーバ証明書で通信相手を確認可能"}, "answer": "エ", "explanation": "HTTPSはSSL/TLSによりサーバ証明書で通信相手を確認できる。", "category": "mogishiken", "year": "R7"},
	{"number": 9, "question": "暗号の危殆化に該当するものはどれか。", "choices": {"ア": "CAの公開鍵証明書の有効期限切れ", "イ": "秘密鍵が漏洩", "ウ": "ハッシュ関数で衝突が現実的時間で発見可能に", "エ": "ランサムウェアの復号鍵公開"}, "answer": "ウ", "explanation": "安全とされていたアルゴリズムが実用的攻撃により脆弱化することを危殆化という。", "category": "mogishiken", "year": "R7"},
	{"number": 10, "question": "WAFの説明はどれか。", "choices": {"ア": "Webサイトへの不正アクセスを監視・遮断する。", "イ": "Wi-Fiの暗号規格", "ウ": "ログを一元管理し脅威を検知", "エ": "統合セキュリティ製品"}, "answer": "ア", "explanation": "WAFはWebアプリへの攻撃パターンを監視・遮断する仕組み。", "category": "mogishiken", "year": "R7"},
	{"number": 11, "question": "E-Rモデルにおけるエンティティの特徴はどれか。", "choices": {"ア": "エンティティとインスタンスは1対1対応", "イ": "エンティティは物的に存在するもののみ", "ウ": "エンティティは属性をもつ", "エ": "異なるエンティティ間は状態遷移で表現"}, "answer": "ウ", "explanation": "エンティティは特性を表すために属性を持つ。", "category": "mogishiken", "year": "R7"},
	{"number": 12, "question": "オブジェクト指向プログラミングの特徴で、同一インタフェースで異なる動作を可能にする性質は何と呼ぶか。", "choices": {"ア": "委譲", "イ": "継承", "ウ": "コンポジション", "エ": "多相性"}, "answer": "エ", "explanation": "同じ操作で異なる動作をするのは多相性（ポリモーフィズム）。", "category": "mogishiken", "year": "R7"},
	{"number": 13, "question": "スクラムでプロダクトバックログの内容や並び順を決定する役割は誰か。", "choices": {"ア": "開発者", "イ": "顧客", "ウ": "スクラムマスタ", "エ": "プロダクトオーナー"}, "answer": "エ", "explanation": "プロダクトオーナーがバックログを管理し、優先順位を決定する。", "category": "mogishiken", "year": "R7"},
	{"number": 14, "question": "あるプロジェクトの作業A～Iと日数が与えられた。最短所要日数は何日か。", "choices": {"ア": "27", "イ": "28", "ウ": "29", "エ": "31"}, "answer": "エ", "explanation": "クリティカルパスを計算すると31日となる。", "category": "mogishiken", "year": "R7"},
	{"number": 15, "question": "サーバ室の物理的な安全対策のうち、監査報告書で指摘すべきものはどれか。", "choices": {"ア": "無人領域で警報装置作動", "イ": "非常口や避難器具を設置", "ウ": "社外から直接出入りするドアが常時施錠されていない", "エ": "サーバ室の所在を表示していない"}, "answer": "ウ", "explanation": "外部から直接入れるドアが施錠されていないのは重大な欠陥。", "category": "mogishiken", "year": "R7"},
	{"number": 16, "question": "POSデータから“一緒に買われる商品”の組合せを発見する分析手法はどれか。", "choices": {"ア": "3C分析", "イ": "ABC分析", "ウ": "コンジョイント分析", "エ": "マーケットバスケット分析"}, "answer": "エ", "explanation": "一緒に購入される商品の分析はマーケットバスケット分析。", "category": "mogishiken", "year": "R7"},
	{"number": 17, "question": "生成AIサービス利用時にオプトアウトを設定することが有効なのはどんな場合か。", "choices": {"ア": "生成AIの情報に著作権を主張したい", "イ": "入力した情報を学習に利用させたくない", "ウ": "入力情報を他利用者に知ってほしい", "エ": "生成AIの信ぴょう性を高めたい"}, "answer": "イ", "explanation": "オプトアウトは入力データを学習に使わせないための仕組み。", "category": "mogishiken", "year": "R7"},
	{"number": 18, "question": "ロングテールをビジネスとして成功させるために必要な施策はどれか。", "choices": {"ア": "有名ブランド店を集めたモール構築", "イ": "利便性が高い地域に生活必需品を広く浅く揃える", "ウ": "店舗購入品を近隣に無償配送", "エ": "豊富な品揃えと大規模物流センタによるコスト削減"}, "answer": "エ", "explanation": "ロングテール成功には多品目＋効率的物流が必要。", "category": "mogishiken", "year": "R7"},
	{"number": 19, "question": "表の条件で喫茶店を開業する。月10万円の利益を出すために、1客席あたり1日平均必要な客数は何人か。", "choices": {"ア": "3.75", "イ": "4", "ウ": "4.2", "エ": "5"}, "answer": "エ", "explanation": "1人あたり利益=400円。必要売上40万円→1000人/月→50人/日。10席→1席あたり5人。", "category": "mogishiken", "year": "R7"},
	{"number": 20, "question": "カーボンフットプリントの説明として適切なものはどれか。", "choices": {"ア": "排出量から吸収・除去量を差し引いてゼロにする取組", "イ": "ライフサイクル全体で排出される温室効果ガスをCO2換算し表示すること", "ウ": "自動車の大気汚染物質排出量の規定", "エ": "商品の製造・流通・販売の場所を把握する仕組み"}, "answer": "イ", "explanation": "カーボンフットプリントは製品ライフサイクル全体のCO2換算排出量を表示する仕組み。", "category": "mogishiken", "year": "R7"},
		// --- General/other questions ---
		{"number": 21, "question": "OSI参照モデルの第3層はどれか。", "choices": {"ア": "ネットワーク層", "イ": "トランスポート層", "ウ": "データリンク層", "エ": "セッション層"}, "answer": "ア", "explanation": "第3層はネットワーク層。IPなどが該当。", "category": "general"},
		{"number": 22, "question": "IPv6アドレスの長さは何ビットか。", "choices": {"ア": "32", "イ": "64", "ウ": "128", "エ": "256"}, "answer": "ウ", "explanation": "IPv6は128ビットアドレス。", "category": "general"},
		{"number": 23, "question": "DRAMの特徴として正しいものはどれか。", "choices": {"ア": "揮発性であり、リフレッシュが必要。", "イ": "不揮発性であり、リフレッシュ不要。", "ウ": "主にキャッシュメモリに使われる。", "エ": "書き換え回数に制限がある。"}, "answer": "ア", "explanation": "DRAMは揮発性でリフレッシュが必要。", "category": "general"},
		{"number": 24, "question": "TCPとUDPの違いとして正しいものはどれか。", "choices": {"ア": "TCPはコネクションレス型、UDPはコネクション型。", "イ": "TCPは信頼性が高く、UDPは低い。", "ウ": "UDPはフロー制御を持つ。", "エ": "TCPはブロードキャスト通信が可能。"}, "answer": "イ", "explanation": "TCPは信頼性が高く、UDPは低い。", "category": "general"},
		{"number": 25, "question": "データベースの正規化の目的はどれか。", "choices": {"ア": "データの重複を排除し、整合性を保つ。", "イ": "検索速度を上げる。", "ウ": "データ容量を増やす。", "エ": "バックアップを容易にする。"}, "answer": "ア", "explanation": "正規化は重複排除と整合性維持が目的。", "category": "general"},
		{"number": 26, "question": "バッチ処理の特徴はどれか。", "choices": {"ア": "即時に結果が得られる。", "イ": "大量データを一括処理する。", "ウ": "対話的に操作する。", "エ": "リアルタイム性が高い。"}, "answer": "イ", "explanation": "バッチ処理は大量データの一括処理。", "category": "general"},
		{"number": 27, "question": "システム開発におけるウォーターフォールモデルの特徴はどれか。", "choices": {"ア": "工程が順次進む。", "イ": "反復的に開発する。", "ウ": "常に顧客と協働する。", "エ": "短期間でリリースする。"}, "answer": "ア", "explanation": "ウォーターフォールは工程が順次進むモデル。", "category": "general"},
		{"number": 28, "question": "パリティビットの主な用途はどれか。", "choices": {"ア": "誤り検出", "イ": "暗号化", "ウ": "圧縮", "エ": "同期"}, "answer": "ア", "explanation": "パリティビットは誤り検出に使われる。", "category": "general"},
		{"number": 29, "question": "クラウドサービスのIaaSの説明はどれか。", "choices": {"ア": "仮想サーバやストレージなど基盤を提供する。", "イ": "アプリケーションを提供する。", "ウ": "開発環境を提供する。", "エ": "ネットワーク機器のみを提供する。"}, "answer": "ア", "explanation": "IaaSは仮想サーバやストレージなど基盤を提供。", "category": "general"},
		{"number": 30, "question": "情報セキュリティの3要素に含まれないものはどれか。", "choices": {"ア": "可用性", "イ": "完全性", "ウ": "機密性", "エ": "拡張性"}, "answer": "エ", "explanation": "拡張性は3要素に含まれない。", "category": "general"},
	];

function shuffle(arr) {
	return arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
}
function saveProgress(score, total) {
	let hist = JSON.parse(localStorage.getItem('kihon_progress') || '[]');
	hist.push({ date: new Date().toISOString(), score, total });
	localStorage.setItem('kihon_progress', JSON.stringify(hist));
}
function getProgress() {
	return JSON.parse(localStorage.getItem('kihon_progress') || '[]');
}

// --- UI Navigation ---
const mainContent = document.getElementById('main-content');
document.getElementById('yuruBtn').onclick = showYuruManabi;
document.getElementById('customBtn').onclick = showCustomMon;
document.getElementById('mogiBtn').onclick = showMogiShiken;
document.getElementById('graphBtn').onclick = showGraph;

// --- ゆる学び ---
function showYuruManabi() {
	mainContent.innerHTML = `<h2 style='color:#7f53ac;'>ゆる学び</h2><p>ランダムな問題で気軽に練習できます。</p><button class='choice-btn' style='max-width:200px;' onclick="startYuruPractice()">スタート</button><div id="yuru-area"></div>`;
}
async function startYuruPractice() {
	const area = document.getElementById('yuru-area');
	area.innerHTML = '読み込み中...';
	const questions = shuffle(questionsAll);
	const selected = questions.slice(0, 10);
	await runQuiz(selected, area, 'ゆる学び');
}

// --- カスタム問 ---
function showCustomMon() {
	mainContent.innerHTML = `<h2 style='color:#7f53ac;'>カスタム問</h2><label>問題数: <input type='number' id='customCount' min='1' max='${Math.min(50,  questionsCount())}' value='5' style='width:60px;'></label><button class='choice-btn' style='max-width:120px;' onclick="startCustomPractice()">スタート</button><div id="custom-area"></div><br><button class='choice-btn' style='max-width:200px;background:#d1d5fa;color:#fff;' onclick="startEasyPractice()">簡単練習（5問）</button>`;
}
function questionsCount() { return 25; } // update if more questions added
async function startCustomPractice() {
	const count = Math.max(1, Math.min(50, Number(document.getElementById('customCount').value)));
	const area = document.getElementById('custom-area');
	area.innerHTML = '読み込み中...';
	const questions = shuffle(questionsAll);
	const selected = questions.slice(0, count);
	await runQuiz(selected, area, 'カスタム問');
}
async function startEasyPractice() {
	const area = document.getElementById('custom-area');
	area.innerHTML = '読み込み中...';
	const questions = shuffle(questionsAll);
	const selected = questions.slice(0, 5);
	await runQuiz(selected, area, '簡単練習');
}

// --- 模擬試験 ---
function showMogiShiken() {
	// Find all unique years in mogishiken questions, sort descending (R7, R6, ...)
	let years = Array.from(new Set(questionsAll.filter(q => q.category === 'mogishiken').map(q => q.year)));
	years = years.sort((a, b) => {
		// Sort by numeric part descending (e.g., R7 > R6)
		const numA = Number(a.replace(/\D/g, ''));
		const numB = Number(b.replace(/\D/g, ''));
		return numB - numA;
	});
	let yearSelect = '';
	if (years.length > 0) {
		yearSelect = `<label>年度: <select id='mogiYear'>${years.map(y=>`<option value='${y}'>${y}</option>`).join('')}</select></label>`;
	}
	mainContent.innerHTML = `<h2 style='color:#7f53ac;'>模擬試験</h2><p>本番形式の模擬試験に挑戦できます</p>${yearSelect}<button class='choice-btn' style='max-width:200px;' id='mogiStartBtn'>スタート</button><div id="mogi-area"></div>`;
	// Attach event handler to button to ensure correct year is passed
	document.getElementById('mogiStartBtn').onclick = function() {
		const yearSel = document.getElementById('mogiYear');
		let year = years[0];
		if (yearSel) year = yearSel.value;
		startMogiShiken(year);
	};
}
async function startMogiShiken(year) {
  // Hide header/nav for immersive quiz mode
  document.querySelector('header').style.display = 'none';
  mainContent.style.maxWidth = '100vw';
  mainContent.style.margin = '0';
  mainContent.style.borderRadius = '0';
  mainContent.style.boxShadow = 'none';
  mainContent.style.padding = '0';
  mainContent.style.background = '#fff';
  mainContent.innerHTML = '<div id="mogi-area">読み込み中...</div>';
  const area = document.getElementById('mogi-area');
  // Only select questions with matching year and category, and ensure number is 1-20 for that year
  const questions = [];
  for (let n = 1; n <= 20; n++) {
    const q = questionsAll.find(q => q.category === 'mogishiken' && q.year === year && Number(q.number) === n);
    if (q) questions.push(q);
  }
  await runMogiQuiz(questions, area, `模擬試験（${year}年度）`);
}

// --- Quiz Engine (General) ---
async function runQuiz(selected, area, mode, immersive = false) {
	let current = 0, correct = 0;
	let answered = Array(selected.length).fill(null);
	function showQuestion(idx) {
		const q = selected[idx];
		let html = `<div class='question-block'><b>Q${idx+1}.</b> ${q.question}<ul style='list-style:none;padding:0;'>`;
		for (const key of Object.keys(q.choices)) {
			html += `<li><button class='choice-btn' data-ans='${key}' ${answered[idx]!==null?'disabled':''}>${key}: ${q.choices[key]}</button></li>`;
		}
		html += '</ul>';
		html += `<div id='feedback'></div>`;
		if(answered[idx]!==null) {
			// Show feedback and continue button
			if (answered[idx] === q.answer) {
				html += `<span style='color:#4caf50;'>正解！</span><br>${q.explanation}`;
			} else {
				html += `<span style='color:#e53935;'>不正解</span> 正解は「${q.answer}」<br>${q.explanation}`;
			}
			html += `<br><button class='choice-btn' id='nextBtn'>つぎへ</button>`;
		}
		html += `</div>`;
		area.innerHTML = html;
		document.querySelectorAll('.choice-btn[data-ans]').forEach(btn => {
			btn.onclick = function() {
				const ans = this.getAttribute('data-ans');
				answered[idx] = ans;
				if (ans === q.answer) correct++;
				showQuestion(idx);
			};
		});
		if(document.getElementById('nextBtn')) {
			document.getElementById('nextBtn').onclick = function() {
				if (idx + 1 < selected.length) {
					showQuestion(idx + 1);
				} else {
					area.innerHTML = `<b>終了！</b><br>正解数: ${correct} / ${selected.length}`;
					saveProgress(correct, selected.length);
					if (immersive) {
						area.innerHTML += `<br><button class='choice-btn' style='margin-top:2rem;' onclick='window.location.reload()'>トップに戻る</button>`;
					}
				}
			};
		}
	}
	showQuestion(current);
}

// --- Quiz Engine (MogiShiken: review before submit) ---
async function runMogiQuiz(selected, area, mode) {
	let answers = Array(selected.length).fill(null);
	let current = 0;
	function renderNav() {
		// 4x5 grid boxed nav on the left
		let grid = '<div id="mogi-nav" style="display:grid;grid-template-columns:repeat(4,2.5em);grid-template-rows:repeat(5,2.5em);gap:0.4em;margin-right:1.5rem;">';
		for(let i=0;i<selected.length;i++){
			grid += `<button class='choice-btn' style='
				width:2.5em;height:2.5em;font-size:1em;border-radius:0.5em;padding:0;
				${current===i?'background:#7f53ac;color:#fff;':''}
				${answers[i]!==null?';border:2px solid #4caf50':''}
			' onclick='window.mogiNavToQ(${i})'>${i+1}</button>`;
		}
		grid += '</div>';
		return grid;
	}
	window.mogiNavToQ = function(idx) {
		current = idx;
		showQuestion(idx);
	};
	function showQuestion(idx) {
		const q = selected[idx];
		let html = `<div style='display:flex;align-items:flex-start;'>`;
		html += renderNav();
		html += `<div style='flex:1;'>`;
		html += `<div class='question-block'>`;
		// Show image if R7 and number is 3, 6, 14, 19 (centered and sized)
		if(q.year === 'R7' && [3,6,14,19].includes(q.number)) {
			html += `<div style='display:flex;justify-content:center;'><img src='data/r7/r7number${q.number}.png' alt='Q${q.number}画像' style='width:100%;max-width:520px;max-height:260px;object-fit:contain;box-shadow:0 2px 8px #ccc;border-radius:8px;margin-bottom:1em;'></div>`;
		}
		html += `<b>Q${idx+1}.</b> ${q.question}<ul style='list-style:none;padding:0;'>`;
		for (const key of Object.keys(q.choices)) {
			html += `<li><button class='choice-btn' data-ans='${key}' ${answers[idx]!==null?'disabled':''}>${key}: ${q.choices[key]}</button></li>`;
		}
		html += '</ul>';
		html += `<div id='feedback'></div>`;
		if(answers[idx]!==null) {
			html += `<span style='color:#4caf50;'>選択: ${answers[idx]}</span>`;
		}
		// CBT-style nav buttons
		html += `<div style='display:flex;justify-content:center;gap:1.5em;margin-top:2em;'>`;
		html += `<button class='choice-btn' id='prevBtn' ${idx===0?'disabled':''}>まえへ</button>`;
		if(idx < selected.length-1) {
			html += `<button class='choice-btn' id='nextBtn' ${answers[idx]===null?'disabled':''}>つぎへ</button>`;
		} else if(answers.every(a=>a!==null)) {
			html += `<button class='choice-btn' id='submitBtn' style='background:#e53935;color:#fff;'>提出</button>`;
		}
		html += `</div>`;
		html += `</div>`;
		html += `</div></div>`;
		area.innerHTML = html;
		document.querySelectorAll('.choice-btn[data-ans]').forEach(btn => {
			btn.onclick = function() {
				const ans = this.getAttribute('data-ans');
				answers[idx] = ans;
				showQuestion(idx);
			};
		});
		if(document.getElementById('nextBtn')) {
			document.getElementById('nextBtn').onclick = function() {
				if (idx + 1 < selected.length) {
					showQuestion(idx + 1);
				}
			};
		}
		if(document.getElementById('prevBtn')) {
			document.getElementById('prevBtn').onclick = function() {
				if (idx > 0) {
					showQuestion(idx - 1);
				}
			};
		}
		if(document.getElementById('submitBtn')) {
			document.getElementById('submitBtn').onclick = function() {
				let correct = 0;
				for(let i=0;i<selected.length;i++){
					if(answers[i]===selected[i].answer) correct++;
				}
				let resultHtml = `<b>終了！</b><br>正解数: ${correct} / ${selected.length}`;
				saveProgress(correct, selected.length);
				// 解説リスト
				resultHtml += `<h3 style='margin-top:2em;color:#7f53ac;'>解説一覧</h3><div style='max-width:700px;'>`;
				resultHtml += `<ol style='padding-left:1.5em;'>`;
				for(let i=0;i<selected.length;i++){
					const q = selected[i];
					const userAns = answers[i] || '-';
					const isCorrect = userAns === q.answer;
					resultHtml += `<li style='margin-bottom:1.2em;'>`;
					// Show 解説 image if R7 and number is 3,6,14,19 (centered and sized)
					if(q.year === 'R7' && [3,6,14,19].includes(q.number)) {
						resultHtml += `<div style='display:flex;justify-content:center;'><img src='data/r7/r7number${q.number}.png' alt='Q${q.number}画像' style='width:100%;max-width:420px;max-height:180px;object-fit:contain;box-shadow:0 2px 8px #ccc;border-radius:8px;margin-bottom:0.5em;'></div>`;
					}
					resultHtml += `<b>Q${i+1}.</b> ${q.question}<br>`;
					resultHtml += `<span style='color:${isCorrect?'#4caf50':'#e53935'};'>あなたの解答: ${userAns}　${isCorrect?'（正解）':'（不正解）'}</span><br>`;
					resultHtml += `<span>正解: ${q.answer}</span><br>`;
					resultHtml += `<span style='color:#555;'>${q.explanation}</span>`;
					resultHtml += `</li>`;
				}
				resultHtml += `</ol></div>`;
				resultHtml += `<br><button class='choice-btn' style='margin-top:2rem;' onclick='window.location.reload()'>トップに戻る</button>`;
				area.innerHTML = resultHtml;
			};
		}
	}
	showQuestion(current);
}

// --- 学習状況グラフ ---
function showGraph() {
	mainContent.innerHTML = `<h2 style='color:#7f53ac;'>学習状況グラフ</h2><canvas id="progressChart" width="400" height="200"></canvas><div id='graph-info'></div>`;
	drawProgressGraph();
}
function drawProgressGraph() {
	const data = getProgress();
	const canvas = document.getElementById('progressChart');
	if (!canvas || data.length === 0) {
		document.getElementById('graph-info').innerHTML = 'まだ記録がありません。';
		return;
	}
	const ctx = canvas.getContext('2d');
	ctx.clearRect(0,0,canvas.width,canvas.height);
	// Draw axes
	ctx.strokeStyle = '#7f53ac';
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.moveTo(40, 10);
	ctx.lineTo(40, 180);
	ctx.lineTo(390, 180);
	ctx.stroke();
	// Plot points
	const maxScore = Math.max(...data.map(d=>d.total));
	ctx.fillStyle = '#657ced';
	data.forEach((d,i) => {
		const x = 50 + (i * ((340)/(data.length-1||1)));
		const y = 180 - (150 * (d.score/d.total));
		ctx.beginPath();
		ctx.arc(x, y, 6, 0, 2*Math.PI);
		ctx.fill();
		ctx.font = '12px sans-serif';
		ctx.fillText(`${d.score}/${d.total}`, x-12, y-12);
	});
	ctx.fillStyle = '#7f53ac';
	ctx.font = '13px sans-serif';
	ctx.fillText('回数', 370, 195);
	ctx.save();
	ctx.translate(10, 100);
	ctx.rotate(-Math.PI/2);
	ctx.fillText('正答率', 0, 0);
	ctx.restore();
}

// --- Show default ---
showYuruManabi();
