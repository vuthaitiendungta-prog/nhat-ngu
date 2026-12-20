// N1 — các mẫu ngữ pháp cốt lõi theo Shin Kanzen Master N1 (Ngữ pháp) và Soumatome N1.
LV.push({id:'n1',name:'N1',title:'Cao cấp',months:'khoảng 12 tháng',
books:'Shin Kanzen Master N1 (Ngữ pháp, Đọc hiểu, Nghe hiểu), Soumatome N1, Mimikara Oboeru N1 Từ vựng; đọc báo Asahi/NHK, xã luận, nghe podcast tin tức',
goal:'Hiểu tiếng Nhật trong nhiều tình huống: đọc xã luận, bài bình luận phức tạp; nghe tin tức, bài giảng ở tốc độ tự nhiên và nắm được lập luận. Khoảng 2.000 chữ Hán, 10.000 từ.',
lessons:[
{t:'Khởi đầu, nhân dịp, bằng',g:[
{p:'〜を皮切りに',m:'bắt đầu từ ~ (rồi lan rộng)',n:'Mở đầu chuỗi sự kiện.',e:['東京 公演 [を 皮切りに]、 全国 ツアー が 始まった。|Bắt đầu từ buổi diễn ở Tokyo, chuyến lưu diễn toàn quốc đã khởi động.','彼 の 発言 [を 皮切りに]、 次々 と 意見 が 出た。|Bắt đầu từ phát biểu của anh ấy, ý kiến lần lượt được đưa ra.']},
{p:'〜を契機に',m:'nhân cơ hội ~ (bước ngoặt)',n:'Văn viết của をきっかけに.',e:['震災 [を 契機に]、 防災 意識 が 高まった。|Nhân trận động đất, ý thức phòng chống thiên tai được nâng cao.','入社 [を 契機に]、 一人 暮らし を 始めた。|Nhân dịp vào công ty, tôi bắt đầu sống một mình.']},
{p:'〜をもって',m:'bằng ~ / vào thời điểm ~ (trang trọng)',n:'本日 を もって: kể từ hôm nay (kết thúc).',e:['本日 [を もって]、 営業 を 終了 いたします。|Hôm nay chúng tôi xin kết thúc kinh doanh.','書面 [を もって] お知らせ します。|Chúng tôi xin thông báo bằng văn bản.']},
{p:'〜に至るまで',m:'cho tới tận ~',n:'Nhấn mạnh phạm vi đến cực điểm.',e:['子供 から お年寄り [に 至るまで]、 だれ もが 楽しめる。|Từ trẻ em cho tới tận người già, ai cũng có thể vui chơi.','服装 から 言葉遣い [に 至るまで]、 厳しく 指導 された。|Từ trang phục cho tới tận cách ăn nói đều được hướng dẫn nghiêm khắc.']}],
v:['公演|こうえん|buổi biểu diễn','次々|つぎつぎ|lần lượt','震災|しんさい|thảm họa động đất','防災|ぼうさい|phòng chống thiên tai','意識|いしき|ý thức','営業|えいぎょう|kinh doanh','終了|しゅうりょう|kết thúc','書面|しょめん|văn bản','服装|ふくそう|trang phục','言葉遣い|ことばづかい|cách dùng từ'],
k:['皮|ヒ / かわ|da, vỏ|皮切り かわきり','契|ケイ|khế (ôn)|契機 けいき','災|サイ / わざわ.い|tai họa|震災 しんさい','識|シキ|thức|意識 いしき','至|シ / いた.る|chí, đến|至る いたる'],
r:'東日本 大震災 を 契機に、 日本 で は 防災 教育 が 見直された。 学校 から 企業 に 至るまで、 定期的 に 避難 訓練 が 行われて いる。|Nhân thảm họa động đất Đông Nhật Bản, giáo dục phòng chống thiên tai ở Nhật được xem xét lại. Từ trường học cho tới doanh nghiệp đều tổ chức diễn tập sơ tán định kỳ.'},

{t:'Tùy thuộc, bất chấp',g:[
{p:'〜いかんで ・ 〜いかんによっては',m:'tùy thuộc vào ~',n:'Văn viết trang trọng.',e:['結果 [いかんで]、 今後 の 方針 を 決める。|Tùy kết quả sẽ quyết định phương châm sau này.','成績 [いかん によっては]、 奨学金 が 停止 される。|Tùy thành tích mà học bổng có thể bị dừng.']},
{p:'〜いかんにかかわらず ・ 〜いかんによらず',m:'bất kể ~ thế nào',n:'Không phụ thuộc.',e:['理由 の [いかん に かかわらず]、 返金 は できません。|Bất kể lý do gì cũng không thể hoàn tiền.','国籍 の [いかん によらず]、 応募 できる。|Bất kể quốc tịch nào cũng có thể ứng tuyển.']},
{p:'〜をものともせず(に)',m:'bất chấp ~ (khó khăn), không hề nao núng',n:'Ca ngợi người vượt khó.',e:['彼 は 怪我 [を ものともせず]、 試合 に 出場 した。|Anh ấy bất chấp chấn thương, vẫn ra sân thi đấu.','嵐 [を ものともせず]、 救助 隊 は 出発 した。|Bất chấp bão tố, đội cứu hộ đã xuất phát.']},
{p:'〜をよそに',m:'mặc kệ, phớt lờ ~',n:'Không để ý đến lo lắng, ý kiến người khác.',e:['親 の 心配 [を よそに]、 息子 は 遊んで ばかり いる。|Mặc kệ bố mẹ lo lắng, con trai chỉ toàn chơi.','住民 の 反対 [を よそに]、 工事 が 始まった。|Phớt lờ sự phản đối của cư dân, công trình đã khởi công.']}],
v:['方針|ほうしん|phương châm','成績|せいせき|thành tích','奨学金|しょうがくきん|học bổng','停止|ていし|đình chỉ','返金|へんきん|hoàn tiền','怪我|けが|chấn thương','出場|しゅつじょう|tham gia thi đấu','嵐|あらし|bão tố','救助|きゅうじょ|cứu hộ','住民|じゅうみん|cư dân'],
k:['針|シン / はり|kim|方針 ほうしん','績|セキ|tích|成績 せいせき','奨|ショウ|khuyến|奨学金 しょうがくきん','救|キュウ / すく.う|cứu|救助 きゅうじょ','嵐|あらし|bão|嵐 あらし'],
r:'周囲 の 心配 を よそに、 彼女 は 病気 を ものともせず 研究 を 続けた。 その 成果 いかんで、 治療法 が 大きく 変わる かもしれない。|Mặc kệ người xung quanh lo lắng, cô ấy bất chấp bệnh tật tiếp tục nghiên cứu. Tùy vào thành quả đó mà phương pháp điều trị có thể thay đổi lớn.'},

{t:'Ở cương vị, theo cách riêng',g:[
{p:'〜ともなると ・ 〜ともなれば',m:'khi đã đến mức ~ thì',n:'Ở vị trí, giai đoạn cao hơn thì đương nhiên.',e:['社長 [とも なると]、 忙しくて 休み も ない。|Đã là giám đốc thì bận đến không có ngày nghỉ.','12月 [とも なれば]、 街 は クリスマス 一色 だ。|Đến tháng 12 thì phố phường toàn sắc Giáng sinh.']},
{p:'〜ともあろう',m:'đã là ~ (vị trí cao) mà lại',n:'Chê trách hành động không xứng với địa vị.',e:['教師 [とも あろう] 者 が、 そんな こと を する なんて。|Đã là giáo viên mà lại làm chuyện như thế.','大臣 [とも あろう] 人 が 嘘 を つく とは。|Đã là bộ trưởng mà lại nói dối.']},
{p:'〜たる(もの)',m:'đã là ~ thì phải',n:'Đòi hỏi tư cách tương xứng.',e:['教師 [たる もの]、 生徒 の 手本 で なければ ならない。|Đã là giáo viên thì phải là tấm gương cho học sinh.','リーダー [たる もの]、 責任 から 逃げて は いけない。|Đã là người lãnh đạo thì không được trốn tránh trách nhiệm.']},
{p:'〜なりに ・ 〜なりの',m:'theo cách riêng của ~, tương xứng với ~',n:'私なりに: theo cách của tôi.',e:['私 [なりに] 精一杯 頑張りました。|Tôi đã cố gắng hết sức theo cách của mình.','子供 には 子供 [なりの] 考え が ある。|Trẻ con cũng có suy nghĩ riêng của trẻ con.']}],
v:['一色|いっしょく|một màu, toàn bộ','者|もの|người (văn viết)','大臣|だいじん|bộ trưởng','手本|てほん|tấm gương','生徒|せいと|học sinh','逃げる|にげる|chạy trốn','精一杯|せいいっぱい|hết sức','立場|たちば|lập trường, vị trí','役割|やくわり|vai trò','自覚|じかく|tự giác'],
k:['臣|シン, ジン|thần|大臣 だいじん','徒|ト|đồ|生徒 せいと','精|セイ|tinh|精一杯 せいいっぱい','杯|ハイ / さかずき|chén|一杯 いっぱい','割|カツ / わ.る|cắt, chia|役割 やくわり'],
r:'管理職 とも なれば、 自分 の 仕事 だけ で なく 部下 の 育成 も 求められる。 私 なりに 努力 して いる が、 まだ 学ぶ こと は 多い。|Khi đã là quản lý thì không chỉ việc của mình mà còn phải đào tạo cấp dưới. Tôi đang nỗ lực theo cách của mình nhưng vẫn còn nhiều điều phải học.'},

{t:'Vừa ~ thì ngay lập tức',g:[
{p:'〜が早いか',m:'vừa ~ là ngay lập tức',n:'Văn viết, miêu tả hành động người khác.',e:['ベル が 鳴る [が 早いか]、 生徒 たち は 教室 を 飛び出した。|Chuông vừa reo là học sinh đã lao ra khỏi lớp.','彼 は 家 に 帰る [が 早いか]、 寝て しまった。|Anh ta vừa về đến nhà đã lăn ra ngủ.']},
{p:'〜や否や ・ 〜や',m:'ngay khi ~',n:'Rất trang trọng.',e:['ドア が 開く [や 否や]、 客 が 店 に なだれ込んだ。|Cửa vừa mở, khách hàng ùa vào cửa hàng.','新製品 は 発売 される [や 否や]、 売り切れた。|Sản phẩm mới vừa phát hành đã bán hết.']},
{p:'〜なり',m:'vừa ~ liền (hành động bất ngờ)',n:'V る + なり; chủ ngữ hai vế giống nhau.',e:['彼女 は 部屋 に 入る [なり]、 泣き出した。|Cô ấy vừa vào phòng là òa khóc.','父 は 帰る [なり]、 テレビ を つけた。|Bố vừa về là bật tivi.']},
{p:'〜そばから',m:'vừa ~ xong thì lại (lặp lại)',n:'Việc lặp đi lặp lại gây bực bội.',e:['覚える [そばから] 忘れて しまう。|Vừa nhớ xong là lại quên.','片付ける [そばから]、 子供 が 散らかす。|Vừa dọn xong là con lại bày bừa.']}],
v:['飛び出す|とびだす|lao ra','雪崩れ込む|なだれこむ|ùa vào','新製品|しんせいひん|sản phẩm mới','発売|はつばい|phát hành','売り切れる|うりきれる|bán hết','泣き出す|なきだす|òa khóc','散らかす|ちらかす|bày bừa','否|ひ / いな|không','途端|とたん|vừa lúc (ôn)','瞬間|しゅんかん|khoảnh khắc'],
k:['否|ヒ / いな|phủ định|否定 ひてい','崩|ホウ / くず.れる|sụp|雪崩 なだれ','製|セイ|chế|製品 せいひん','散|サン / ち.る|tán, rải|散らかす ちらかす','瞬|シュン / またた.く|chớp mắt|瞬間 しゅんかん'],
r:'限定 商品 は 販売 開始 の アナウンス が 流れる や 否や、 わずか 数分 で 売り切れた。|Sản phẩm giới hạn ngay khi thông báo mở bán vang lên, chỉ vài phút đã bán hết.'},

{t:'Để, cấm (văn cổ)',g:[
{p:'〜べく',m:'để ~ (mục đích, văn viết)',n:'する→すべく.',e:['夢 を 実現 [す べく]、 毎日 努力 して いる。|Để thực hiện ước mơ, tôi nỗ lực mỗi ngày.','事故 の 原因 を 究明 [す べく]、 調査 が 行われた。|Để làm rõ nguyên nhân tai nạn, cuộc điều tra đã được tiến hành.']},
{p:'〜んがため(に)',m:'để ~ (bằng mọi giá)',n:'V ない bỏ ない + んがため; する→せんがため.',e:['勝た [んがため]、 彼ら は 厳しい 練習 に 耐えた。|Để chiến thắng, họ đã chịu đựng luyện tập khắc nghiệt.','生き [んがため に]、 何 でも した。|Để sống sót, tôi đã làm mọi thứ.']},
{p:'〜べからず',m:'cấm ~ (biển báo)',n:'V る + べからず; する→すべからず.',e:['芝生 に 入る [べからず]。|Cấm giẫm lên cỏ.','初心 忘る [べからず]。|Chớ quên tâm niệm ban đầu.']},
{p:'〜まじき',m:'không được phép ~ (về đạo đức)',n:'N に あるまじき: không xứng với ~.',e:['教師 に ある [まじき] 行為 だ。|Đó là hành vi không thể chấp nhận ở một giáo viên.','許す [まじき] 犯罪。|Tội ác không thể tha thứ.']}],
v:['実現|じつげん|thực hiện','究明|きゅうめい|làm rõ','耐える|たえる|chịu đựng','芝生|しばふ|bãi cỏ','初心|しょしん|tâm niệm ban đầu','行為|こうい|hành vi','許す|ゆるす|tha thứ','犯罪|はんざい|tội phạm','目指す|めざす|nhắm tới','達成|たっせい|đạt được'],
k:['究|キュウ / きわ.める|cứu|究明 きゅうめい','耐|タイ / た.える|nại|耐える たえる','為|イ|vi|行為 こうい','許|キョ / ゆる.す|hứa, tha|許す ゆるす','罪|ザイ / つみ|tội|犯罪 はんざい'],
r:'目標 を 達成 すべく、 彼 は 毎朝 5時 に 起きて 勉強 を 続けた。 「初心 忘る べからず」 は 彼 の 座右 の 銘 で ある。|Để đạt mục tiêu, anh ấy dậy lúc 5 giờ mỗi sáng học tập. "Chớ quên tâm niệm ban đầu" là châm ngôn của anh ấy.'},

{t:'Vì (văn viết)',g:[
{p:'〜とあって',m:'vì là ~ (tình huống đặc biệt)',n:'Vế sau là hiện tượng xảy ra.',e:['連休 [と あって]、 観光地 は 大変 な 人出 だ。|Vì là kỳ nghỉ dài nên khu du lịch rất đông người.','人気 歌手 が 来る [と あって]、 会場 は 満員 だった。|Vì ca sĩ nổi tiếng đến nên hội trường chật kín.']},
{p:'〜ゆえ(に)',m:'vì ~ (văn viết cổ)',n:'N(の)ゆえに.',e:['若さ [ゆえ] の 過ち。|Lỗi lầm do tuổi trẻ.','貧しさ [ゆえに] 進学 を 諦めた。|Vì nghèo mà phải từ bỏ việc học lên.']},
{p:'〜こととて',m:'vì ~ (xin lỗi, văn cổ)',n:'Dùng khi xin lỗi, biện minh lịch sự.',e:['慣れぬ [こと とて]、 ご迷惑 を おかけ しました。|Vì chưa quen việc nên đã làm phiền quý vị.','子供 の した [こと とて]、 お許し ください。|Vì là việc trẻ con làm, xin hãy bỏ qua.']},
{p:'〜ばこそ',m:'chính vì ~',n:'Nhấn mạnh lý do tích cực.',e:['あなた の こと を 思え [ば こそ]、 忠告 する の だ。|Chính vì nghĩ cho bạn nên tôi mới khuyên.','健康 で あれ [ば こそ]、 仕事 が できる。|Chính vì khỏe mạnh mới làm việc được.']}],
v:['連休|れんきゅう|nghỉ dài (ôn)','人出|ひとで|lượng người ra đường','満員|まんいん|chật kín','過ち|あやまち|lỗi lầm','貧しい|まずしい|nghèo','進学|しんがく|học lên','迷惑|めいわく|phiền hà','忠告|ちゅうこく|khuyên bảo','慣れる|なれる|quen','若さ|わかさ|tuổi trẻ'],
k:['満|マン / み.ちる|mãn, đầy|満員 まんいん','過|カ / あやま.ち|quá, lỗi (ôn)|過ち あやまち','貧|ヒン / まず.しい|bần|貧しい まずしい','迷|メイ / まよ.う|mê|迷惑 めいわく','忠|チュウ|trung|忠告 ちゅうこく'],
r:'年末 と あって、 駅 は 帰省 客 で 大変 混雑 して いた。 不慣れ な こと とて、 案内 係 の 対応 に も 時間 が かかった。|Vì là cuối năm, nhà ga rất đông khách về quê. Vì chưa quen việc nên nhân viên hướng dẫn xử lý cũng mất thời gian.'},

{t:'Đã đành, huống chi, chỉ có ở',g:[
{p:'〜ならいざ知らず',m:'~ thì không nói, chứ ~',n:'Trường hợp A có thể chấp nhận, nhưng B thì không.',e:['子供 [なら いざ 知らず]、 大人 が そんな こと を する なんて。|Trẻ con thì không nói, người lớn mà làm thế thì...','初心者 [なら いざ 知らず]、 プロ が この ミス は ない。|Người mới thì không nói, dân chuyên mà mắc lỗi này thì không được.']},
{p:'〜はおろか',m:'~ thì không nói, ngay cả ~ cũng không',n:'Thường đi với phủ định.',e:['漢字 [は おろか]、 ひらがな も 読めない。|Chữ Hán thì không nói, ngay cả hiragana cũng không đọc được.','旅行 [は おろか]、 近所 の 散歩 も できない。|Du lịch thì không nói, ngay cả đi dạo quanh nhà cũng không được.']},
{p:'〜もさることながら',m:'~ đã đành, ~ còn hơn thế',n:'Nhấn mạnh yếu tố sau.',e:['味 [も さる こと ながら]、 盛り付け が 美しい。|Hương vị đã đành, cách bày biện còn đẹp hơn.','能力 [も さる こと ながら]、 人柄 が 大切 だ。|Năng lực đã đành, nhân cách còn quan trọng hơn.']},
{p:'〜ならでは',m:'chỉ có ở ~',n:'Đặc trưng riêng có.',e:['これ は 京都 [なら では] の 景色 だ。|Đây là phong cảnh chỉ có ở Kyoto.','手作り [なら では] の 温かさ が ある。|Có sự ấm áp chỉ đồ thủ công mới có.']}],
v:['初心者|しょしんしゃ|người mới bắt đầu','近所|きんじょ|hàng xóm, quanh nhà','盛り付け|もりつけ|bày biện món ăn','人柄|ひとがら|nhân cách','手作り|てづくり|làm thủ công','温かさ|あたたかさ|sự ấm áp','伝統|でんとう|truyền thống','郷土|きょうど|quê hương, địa phương','名物|めいぶつ|đặc sản','職人|しょくにん|thợ thủ công'],
k:['柄|ヘイ / がら|cán, tính cách|人柄 ひとがら','統|トウ / す.べる|thống|伝統 でんとう','伝|デン / つた.える|truyền|伝統 でんとう','職|ショク|chức|職人 しょくにん','盛|セイ / も.る|thịnh, đơm|盛り付け もりつけ'],
r:'この 店 の 料理 は 味 も さる こと ながら、 職人 なら では の 美しい 盛り付け で 有名 だ。|Món ăn của quán này hương vị đã đành, còn nổi tiếng với cách bày biện đẹp chỉ thợ lành nghề mới có.'},

{t:'Không thể không, buộc phải',g:[
{p:'〜を禁じ得ない',m:'không thể kìm nén ~ (cảm xúc)',n:'同情, 怒り, 涙 を 禁じ得ない.',e:['被害者 の 話 に、 同情 [を 禁じ得ない]。|Nghe câu chuyện nạn nhân, không thể không cảm thông.','不正 に 対して 怒り [を 禁じ得ない]。|Không kìm được tức giận trước sự gian lận.']},
{p:'〜を余儀なくされる',m:'buộc phải ~ (do hoàn cảnh)',n:'Bị động, không có lựa chọn.',e:['大雨 で、 試合 は 中止 [を 余儀なく された]。|Do mưa lớn, trận đấu buộc phải hủy.','不況 で、 工場 は 閉鎖 [を 余儀なく された]。|Do suy thoái, nhà máy buộc phải đóng cửa.']},
{p:'〜ずにはおかない',m:'chắc chắn sẽ ~ (tác động mạnh)',n:'Gây ra cảm xúc, kết quả tất yếu.',e:['この 映画 は 見る 人 を 感動 させ [ずには おかない]。|Bộ phim này chắc chắn làm người xem xúc động.','彼 の 発言 は 問題 に なら [ずには おかない] だろう。|Phát biểu của anh ta chắc chắn sẽ thành vấn đề.']},
{p:'〜ないではすまない ・ 〜ずにはすまない',m:'không thể không ~ (theo lẽ thường)',n:'Nghĩa vụ xã hội.',e:['迷惑 を かけた の だ から、 謝ら [ないでは すまない]。|Đã gây phiền phức thì không thể không xin lỗi.','壊した 以上、 弁償 せ [ずには すまない]。|Đã làm hỏng thì không thể không bồi thường.']}],
v:['被害者|ひがいしゃ|nạn nhân','同情|どうじょう|đồng cảm','不正|ふせい|gian lận','怒り|いかり|cơn giận','不況|ふきょう|suy thoái','閉鎖|へいさ|đóng cửa','感動|かんどう|cảm động','発言|はつげん|phát ngôn','謝る|あやまる|xin lỗi','弁償|べんしょう|bồi thường'],
k:['禁|キン|cấm (ôn)|禁じる きんじる','儀|ギ|nghi|余儀 よぎ','況|キョウ|huống|不況 ふきょう','鎖|サ / くさり|xích|閉鎖 へいさ','償|ショウ / つぐな.う|thường|弁償 べんしょう'],
r:'円高 の 影響 で、 多く の 中小 企業 が 事業 の 縮小 を 余儀なく された。 経営者 たち の 苦労 を 思う と、 同情 を 禁じ得ない。|Do ảnh hưởng của đồng yên tăng giá, nhiều doanh nghiệp vừa và nhỏ buộc phải thu hẹp kinh doanh. Nghĩ đến nỗi vất vả của các chủ doanh nghiệp, không thể không cảm thông.'},

{t:'Có vẻ, đầy, toàn là',g:[
{p:'〜めく',m:'có vẻ, mang dáng dấp ~',n:'春めく, 皮肉めいた.',e:['日差し が 暖かく、 だいぶ [春めいて] きた。|Nắng ấm, trời đã khá có không khí xuân.','彼 は [皮肉めいた] 言い方 を した。|Anh ta nói giọng có vẻ mỉa mai.']},
{p:'〜じみる',m:'có vẻ như ~ (tiêu cực)',n:'子供じみた, 年寄りじみた, 汗じみた.',e:['そんな [子供じみた] こと は やめなさい。|Thôi đừng làm chuyện trẻ con như thế.','[説教じみた] 話 は 聞きたく ない。|Tôi không muốn nghe chuyện có giọng răn dạy.']},
{p:'〜ずくめ',m:'toàn là ~ (tốt)',n:'いいこと ずくめ, 黒ずくめ.',e:['今年 は いい こと [ずくめ] の 一年 だった。|Năm nay là một năm toàn chuyện tốt.','彼 は 黒 [ずくめ] の 服装 で 現れた。|Anh ta xuất hiện toàn đồ đen.']},
{p:'〜まみれ',m:'bám đầy, phủ đầy ~',n:'汗まみれ, 泥まみれ, 血まみれ.',e:['子供たち は 泥 [まみれ] に なって 遊んだ。|Lũ trẻ chơi đến lấm lem bùn đất.','汗 [まみれ] で 働く 坑夫 たち。|Những người thợ lò làm việc mồ hôi nhễ nhại.']}],
v:['日差し|ひざし|ánh nắng','皮肉|ひにく|mỉa mai','言い方|いいかた|cách nói','説教|せっきょう|răn dạy','現れる|あらわれる|xuất hiện','汗|あせ|mồ hôi','血|ち|máu','坑夫|こうふ|thợ mỏ','埃|ほこり|bụi','謎|なぞ|bí ẩn'],
k:['肉|ニク|thịt|皮肉 ひにく','汗|カン / あせ|mồ hôi|汗 あせ','血|ケツ / ち|máu|血 ち','坑|コウ|hầm lò|坑道 こうどう','謎|メイ / なぞ|bí ẩn|謎 なぞ'],
r:'炭鉱 で 働く 人々 は、 毎日 汗 と 炭塵 に まみれ ながら 地下 深く で 作業 を して いる。 彼ら の 仕事 は 危険 と 隣り合わせ だ。|Những người làm việc ở mỏ than mỗi ngày làm việc sâu dưới lòng đất, người phủ đầy mồ hôi và bụi than. Công việc của họ luôn cận kề nguy hiểm.'},

{t:'Mặc dù (văn viết)',g:[
{p:'〜ものを',m:'giá mà ~ thì đã (tiếc nuối)',n:'Trách móc nhẹ.',e:['言って くれれば 手伝った [ものを]。|Giá nói với tôi thì tôi đã giúp rồi.','早く 病院 に 行けば よかった [ものを]。|Giá đi bệnh viện sớm thì đã tốt.']},
{p:'〜とはいえ',m:'tuy nói là ~ nhưng',n:'Thừa nhận rồi nêu thực tế khác.',e:['春 [とは いえ]、 まだ 寒い 日 が 続く。|Tuy là mùa xuân nhưng những ngày lạnh vẫn kéo dài.','仕事 [とは いえ]、 毎日 の 残業 は つらい。|Tuy nói là công việc nhưng ngày nào cũng làm thêm thì khổ.']},
{p:'〜といえども',m:'cho dù là ~ (cũng)',n:'Văn viết, trang trọng.',e:['専門家 [と いえども]、 すべて を 知って いる わけ では ない。|Cho dù là chuyên gia cũng không phải biết tất cả.','子供 [と いえども]、 ルール は 守る べき だ。|Cho dù là trẻ con cũng nên tuân thủ quy tắc.']},
{p:'〜ながらも',m:'mặc dù ~ nhưng',n:'狭いながらも楽しい我が家.',e:['狭い [ながらも]、 楽しい 我が家 だ。|Tuy chật nhưng là ngôi nhà vui vẻ của chúng tôi.','彼 は 文句 を 言い [ながらも]、 手伝って くれた。|Anh ấy tuy càu nhàu nhưng vẫn giúp tôi.']}],
v:['残業|ざんぎょう|làm thêm giờ','辛い|つらい|khổ sở (ôn)','専門家|せんもんか|chuyên gia','我が家|わがや|nhà mình','規模|きぼ|quy mô','不十分|ふじゅうぶん|không đủ','不景気|ふけいき|kinh tế khó khăn','黒字|くろじ|có lãi','赤字|あかじ|thua lỗ','業績|ぎょうせき|kết quả kinh doanh'],
k:['専|セン / もっぱ.ら|chuyên|専門 せんもん','門|モン / かど|môn, cửa|専門 せんもん','我|ガ / われ|ta|我が家 わがや','模|モ, ボ|mô|規模 きぼ','字|ジ / あざ|chữ|赤字 あかじ'],
r:'不景気 とは いえ、 この 会社 は 小規模 ながらも 毎年 黒字 を 出して いる。 大企業 と いえども 油断 は できない 時代 だ。|Tuy kinh tế khó khăn nhưng công ty này tuy quy mô nhỏ vẫn có lãi hằng năm. Đây là thời đại mà cho dù là doanh nghiệp lớn cũng không thể lơ là.'},

{t:'Căn cứ theo, chiếu theo',g:[
{p:'〜に即して',m:'phù hợp với, theo đúng ~ (thực tế, luật)',n:'事実 に 即して, 実態 に 即して.',e:['事実 [に 即して] 報告 して ください。|Hãy báo cáo đúng theo sự thật.','現場 の 実態 [に 即した] 対策 が 必要 だ。|Cần biện pháp phù hợp với thực trạng hiện trường.']},
{p:'〜に照らして',m:'đối chiếu với ~',n:'Chuẩn mực để phán xét.',e:['法律 [に 照らして] 判断 する。|Phán quyết đối chiếu với pháp luật.','過去 の 例 [に 照らして] みる と、 成功 は 難しい。|Đối chiếu với các ví dụ trước đây, thành công là khó.']},
{p:'〜を踏まえて',m:'dựa trên, trên cơ sở ~',n:'Cân nhắc điều đã có để làm tiếp.',e:['前回 の 反省 [を 踏まえて]、 計画 を 見直した。|Trên cơ sở rút kinh nghiệm lần trước, chúng tôi xem lại kế hoạch.','調査 結果 [を 踏まえ]、 新しい 方針 を 決定 した。|Dựa trên kết quả khảo sát, đã quyết định phương châm mới.']},
{p:'〜にのっとって',m:'theo đúng ~ (luật lệ, truyền thống)',n:'規則 に のっとって, 伝統 に のっとって.',e:['伝統 [に のっとって] 式 が 行われた。|Buổi lễ được tiến hành theo đúng truyền thống.','規則 [に のっとって] 処理 する。|Xử lý theo đúng quy định.']}],
v:['事実|じじつ|sự thật','実態|じったい|thực trạng','対策|たいさく|đối sách','現場|げんば|hiện trường','前回|ぜんかい|lần trước','反省|はんせい|kiểm điểm, rút kinh nghiệm','見直す|みなおす|xem lại','決定|けってい|quyết định','式|しき|nghi lễ','処理|しょり|xử lý'],
k:['即|ソク|tức, ngay|即して そくして','照|ショウ / て.らす|chiếu|照らす てらす','踏|トウ / ふ.む|đạp|踏まえる ふまえる','策|サク|sách lược|対策 たいさく','省|セイ, ショウ / かえり.みる|tỉnh, tự xét|反省 はんせい'],
r:'鉱山 の 安全 対策 は、 過去 の 事故 の 教訓 を 踏まえ、 現場 の 実態 に 即して 見直す 必要 が ある。 また、 法令 に のっとって 定期的 に 点検 を 行わなければ ならない。|Biện pháp an toàn mỏ cần được xem lại dựa trên bài học các vụ tai nạn trước, phù hợp với thực trạng hiện trường. Ngoài ra phải kiểm tra định kỳ theo đúng quy định pháp luật.'},

{t:'Vô cùng, tột độ',g:[
{p:'〜極まりない ・ 〜極まる',m:'vô cùng ~ (cực điểm, thường tiêu cực)',n:'失礼極まりない, 危険極まる.',e:['彼 の 態度 は [失礼 極まりない]。|Thái độ của anh ta vô cùng thất lễ.','この 道 を 夜 歩く の は [危険 極まる]。|Đi đường này ban đêm cực kỳ nguy hiểm.']},
{p:'〜の極み',m:'tột đỉnh ~',n:'感激の極み, 贅沢の極み.',e:['このような 賞 を いただき、 [感激 の 極み] です。|Được nhận giải thưởng này, tôi vô cùng xúc động.','[贅沢 の 極み] と も いえる 料理。|Món ăn có thể gọi là đỉnh cao xa xỉ.']},
{p:'〜の至り',m:'vô cùng ~ (trang trọng, khiêm)',n:'光栄の至り, 若気の至り.',e:['お目 に かかれて、 [光栄 の 至り] です。|Được gặp ngài, tôi vô cùng vinh dự.','あれ は [若気 の 至り] でした。|Đó là sự bồng bột tuổi trẻ.']},
{p:'〜といったらない',m:'~ không gì tả nổi',n:'Cảm xúc cực độ.',e:['あの 時 の 恥ずかしさ [と いったら なかった]。|Sự xấu hổ lúc đó không gì tả nổi.','頂上 から の 眺め の 美しさ [と いったら ない]。|Vẻ đẹp của khung cảnh từ đỉnh núi không gì tả nổi.']}],
v:['失礼|しつれい|thất lễ','賞|しょう|giải thưởng','感激|かんげき|xúc động','贅沢|ぜいたく|xa xỉ','光栄|こうえい|vinh dự','若気|わかげ|bồng bột tuổi trẻ','頂上|ちょうじょう|đỉnh','眺め|ながめ|khung cảnh','恥ずかしさ|はずかしさ|sự xấu hổ','極める|きわめる|đạt đến cực điểm'],
k:['極|キョク, ゴク / きわ.める|cực|極み きわみ','賞|ショウ|thưởng|賞 しょう','激|ゲキ|kích (ôn)|感激 かんげき','栄|エイ / さか.える|vinh|光栄 こうえい','頂|チョウ / いただ.く|đỉnh|頂上 ちょうじょう'],
r:'このような 名誉 ある 賞 を いただき、 光栄 の 至り です。 支えて くださった 皆様 に 心 から 感謝 申し上げます。|Được nhận giải thưởng vinh dự như thế này, tôi vô cùng vinh hạnh. Xin chân thành cảm ơn tất cả mọi người đã ủng hộ.'},

{t:'Dù là ~ hay ~',g:[
{p:'〜であれ',m:'dù là ~ đi nữa',n:'Trang trọng của でも.',e:['どんな 理由 [で あれ]、 暴力 は 許されない。|Dù là lý do gì, bạo lực cũng không được tha thứ.','誰 [で あれ]、 規則 は 守らなければ ならない。|Dù là ai cũng phải tuân thủ quy tắc.']},
{p:'〜であれ〜であれ',m:'dù là ~ hay ~',n:'Liệt kê hai trường hợp.',e:['晴れ [で あれ] 雨 [で あれ]、 行事 は 行う。|Dù nắng hay mưa, sự kiện vẫn được tổ chức.','大人 [で あれ] 子供 [で あれ]、 料金 は 同じ だ。|Dù người lớn hay trẻ em, giá vé như nhau.']},
{p:'〜といい〜といい',m:'cả ~ lẫn ~ (đều)',n:'Nêu hai mặt để đánh giá chung.',e:['色 [と いい] 形 [と いい]、 申し分 ない。|Cả màu sắc lẫn hình dáng đều không chê vào đâu được.','味 [と いい] 値段 [と いい]、 最高 の 店 だ。|Cả vị lẫn giá, đây là quán tuyệt nhất.']},
{p:'〜なり〜なり',m:'hoặc ~ hoặc ~ (gợi ý)',n:'Đưa ra lựa chọn ví dụ.',e:['電話 [なり] メール [なり] で 連絡 して ください。|Hãy liên lạc bằng điện thoại hoặc email.','わからなければ、 先生 に 聞く [なり]、 辞書 で 調べる [なり] しなさい。|Nếu không hiểu thì hỏi thầy hoặc tra từ điển.']}],
v:['暴力|ぼうりょく|bạo lực','行事|ぎょうじ|sự kiện','料金|りょうきん|phí','申し分ない|もうしぶんない|không chê vào đâu được','形|かたち|hình dáng','最高|さいこう|tuyệt nhất','雰囲気|ふんいき|bầu không khí','品質|ひんしつ|chất lượng','手段|しゅだん|phương tiện','選択|せんたく|lựa chọn'],
k:['暴|ボウ / あば.れる|bạo|暴力 ぼうりょく','形|ケイ / かたち|hình|形 かたち','質|シツ|chất|品質 ひんしつ','段|ダン|đoạn, bậc|手段 しゅだん','択|タク|trạch|選択 せんたく'],
r:'この 旅館 は 料理 と いい 雰囲気 と いい、 申し分 ない。 平日 で あれ 週末 で あれ、 予約 は すぐ に いっぱい に なる。|Lữ quán này cả món ăn lẫn không khí đều không chê vào đâu được. Dù ngày thường hay cuối tuần, đặt chỗ luôn nhanh chóng kín.'},

{t:'Vô cùng mong, đáng ~',g:[
{p:'〜てやまない',m:'luôn mong, không ngừng ~',n:'願う, 祈る, 愛する + てやまない.',e:['皆様 の ご 健康 を 祈って [やみません]。|Tôi luôn cầu chúc mọi người khỏe mạnh.','彼 は 故郷 を 愛して [やまない]。|Anh ấy luôn yêu quê hương tha thiết.']},
{p:'〜にたえない',m:'không nỡ ~ / vô cùng ~',n:'見るにたえない (không nỡ nhìn); 感謝にたえない (vô cùng biết ơn).',e:['事故 現場 は 見る [に たえない] 惨状 だった。|Hiện trường tai nạn thảm khốc không nỡ nhìn.','皆様 の ご 支援 に は 感謝 [に たえません]。|Vô cùng biết ơn sự hỗ trợ của mọi người.']},
{p:'〜に足る',m:'đáng để ~',n:'信頼するに足る人物.',e:['彼 は 信頼 する [に 足る] 人物 だ。|Anh ấy là người đáng tin cậy.','取る [に 足らない] 問題 だ。|Đó là vấn đề không đáng bận tâm.']},
{p:'〜にかたくない',m:'không khó để ~ (tưởng tượng)',n:'想像にかたくない.',e:['彼女 の 悲しみ は 想像 [に かたくない]。|Không khó để tưởng tượng nỗi buồn của cô ấy.','親 の 苦労 は 察する [に かたくない]。|Không khó để thấu hiểu nỗi vất vả của cha mẹ.']}],
v:['祈る|いのる|cầu nguyện','愛する|あいする|yêu','惨状|さんじょう|cảnh thảm khốc','支援|しえん|hỗ trợ','信頼|しんらい|tin cậy','人物|じんぶつ|nhân vật','想像|そうぞう|tưởng tượng','察する|さっする|thấu hiểu','願う|ねがう|mong','発展|はってん|phát triển (ôn)'],
k:['祈|キ / いの.る|cầu nguyện|祈る いのる','愛|アイ|ái, yêu|愛する あいする','惨|サン / みじ.め|thảm|惨状 さんじょう','援|エン|viện trợ|支援 しえん','頼|ライ / たよ.る|nhờ cậy|信頼 しんらい'],
r:'本校 の 卒業生 が 社会 で 活躍 する こと を 願って やみません。 皆様 の 温かい ご 支援 に は 感謝 に たえません。|Tôi luôn mong các cựu sinh viên của trường thành công ngoài xã hội. Vô cùng biết ơn sự hỗ trợ ấm áp của mọi người.'},

{t:'Không cần, chỉ việc, ngay cả',g:[
{p:'〜までもない',m:'không cần phải ~',n:'言うまでもない: khỏi phải nói.',e:['[言う まで も なく]、 健康 は 何より 大切 だ。|Khỏi phải nói, sức khỏe quan trọng hơn hết.','こんな 簡単 な こと は 説明 する [まで も ない]。|Việc đơn giản thế này không cần phải giải thích.']},
{p:'〜までだ ・ 〜までのことだ',m:'chỉ việc ~ thôi / chỉ là ~ thôi',n:'Quyết tâm (nếu không được thì chỉ việc...) hoặc biện minh.',e:['だめ なら、 もう 一度 やる [まで だ]。|Nếu không được thì chỉ việc làm lại lần nữa.','聞かれた から 答えた [まで の こと だ]。|Được hỏi thì tôi trả lời thôi.']},
{p:'〜には及ばない',m:'không cần phải ~ / không bằng ~',n:'わざわざ来るには及ばない.',e:['わざわざ 来る [には 及ばない]。|Không cần phải mất công đến.','私 の 実力 は 彼 [には 及ばない]。|Thực lực của tôi không bằng anh ấy.']},
{p:'〜すら',m:'ngay cả ~ (cũng)',n:'Văn viết của さえ.',e:['忙しくて 寝る 時間 [すら] ない。|Bận đến ngay cả thời gian ngủ cũng không có.','彼 は 自分 の 名前 [すら] 書けなかった。|Anh ấy ngay cả tên mình cũng không viết được.']}],
v:['何より|なにより|hơn hết','説明|せつめい|giải thích (ôn)','実力|じつりょく|thực lực','及ぶ|およぶ|đạt tới','わざわざ|cất công (ôn)','見込み|みこみ|triển vọng','断念|だんねん|từ bỏ','再挑戦|さいちょうせん|thử thách lại','確信|かくしん|tin chắc','一切|いっさい|hoàn toàn'],
k:['及|キュウ / およ.ぶ|cập|及ぶ およぶ','込|こ.む|vào (ôn)|見込み みこみ','念|ネン|niệm|断念 だんねん','再|サイ / ふたた.び|tái|再挑戦 さいちょうせん','切|サイ|thiết (ôn)|一切 いっさい'],
r:'言う まで も なく、 語学 は 一日 に して ならず。 試験 に 落ちたら、 また 挑戦 する まで だ。 大切 なの は 毎日 続ける こと で ある。|Khỏi phải nói, ngôn ngữ không thể học xong trong một ngày. Nếu thi trượt thì chỉ việc thử lại. Điều quan trọng là kiên trì mỗi ngày.'}
]});
