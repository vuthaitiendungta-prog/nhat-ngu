// N5 — bám theo trình tự Minna no Nihongo Sơ cấp I (bài 1–25), đối chiếu Genki I.
// Quy ước: câu ví dụ 'tiếng Nhật|cách đọc kana (nếu có kanji)|nghĩa'. Dấu cách chia cụm (để luyện sắp xếp câu), [ ] là phần ngữ pháp trọng tâm.
LV.push({id:'n5',name:'N5',title:'Sơ cấp 1',months:'khoảng 4 tháng',
books:'Minna no Nihongo Sơ cấp I (bài 1–25), Genki I; ôn thi: Soumatome N5, Try! N5',
goal:'Hiểu câu đơn giản trong đời sống hằng ngày, đọc hiragana, katakana và khoảng 100 chữ Hán; nghe được hội thoại chậm, ngắn.',
lessons:[
{t:'Giới thiệu bản thân',g:[
{p:'N1 は N2 です',m:'N1 là N2',n:'は làm trợ từ chủ đề thì đọc là "wa". Phủ định: N1 は N2 じゃありません (trang trọng: ではありません).',e:['わたし [は] がくせい です。|Tôi là sinh viên.','ミラーさん は せんせい [じゃありません]。|Anh Miller không phải là giáo viên.']},
{p:'Câu hỏi 〜か',m:'Thêm か vào cuối câu để hỏi',n:'Trả lời có: はい、そうです. Trả lời không: いいえ、ちがいます.',e:['あなた は にほんじん です[か]。|Bạn là người Nhật phải không?','いいえ、ベトナムじん [です]。|Không, tôi là người Việt Nam.']},
{p:'N も ・ N1 の N2',m:'"cũng" ・ "N2 của/thuộc N1"',n:'も thay cho は khi muốn nói "cũng vậy". の nối hai danh từ, danh từ đứng trước bổ nghĩa cho danh từ đứng sau.',e:['わたし [も] ベトナムじん です。|Tôi cũng là người Việt Nam.','マイさん は さくら だいがく [の] がくせい です。|Chị Mai là sinh viên Đại học Sakura.']}],
v:['わたし|tôi','あなた|bạn, anh, chị','先生|せんせい|giáo viên','学生|がくせい|học sinh, sinh viên','会社員|かいしゃいん|nhân viên công ty','医者|いしゃ|bác sĩ','大学|だいがく|trường đại học','日本|にほん|Nhật Bản','だれ|ai','なんさい|mấy tuổi','はじめまして|rất hân hạnh (lần đầu gặp)','よろしく おねがいします|rất mong được giúp đỡ'],
k:['日|ニチ, ジツ / ひ, か|ngày, mặt trời|日本 にほん','本|ホン / もと|sách, gốc|本 ほん','人|ジン, ニン / ひと|người|日本人 にほんじん','学|ガク / まな.ぶ|học|学生 がくせい'],
r:'はじめまして。 わたし は マイ です。 ベトナムじん です。 かいしゃいん です。 よろしく おねがいします。|Rất hân hạnh. Tôi là Mai. Tôi là người Việt Nam. Tôi là nhân viên công ty. Rất mong được giúp đỡ.'},

{t:'Đây là cái gì?',g:[
{p:'これ ・ それ ・ あれ',m:'cái này ・ cái đó ・ cái kia',n:'これ: gần người nói; それ: gần người nghe; あれ: xa cả hai. Đứng một mình làm chủ ngữ.',e:['[これ] は ほん です。|Đây là quyển sách.','[あれ] は なん です か。|Kia là cái gì?']},
{p:'この N ・ その N ・ あの N',m:'N này ・ N đó ・ N kia',n:'Luôn đi kèm danh từ phía sau: この ほん (quyển sách này).',e:['[この] かばん は わたし の です。|Cái cặp này là của tôi.','[あの] ひと は だれ です か。|Người kia là ai?']},
{p:'N の (sở hữu, bỏ danh từ)',m:'của ...',n:'Khi đã rõ vật gì, có thể bỏ danh từ sau の: わたしの (của tôi).',e:['それ は だれ [の] です か。|Cái đó là của ai?','この かさ は せんせい [の] です。|Cái ô này là của thầy giáo.']}],
v:['これ|cái này','それ|cái đó','あれ|cái kia','本|ほん|sách','辞書|じしょ|từ điển','かばん|cặp, túi xách','かさ|ô, dù','時計|とけい|đồng hồ','くるま|ô tô','なん|cái gì','そう です|đúng vậy','ちがいます|không phải, sai'],
k:['何|カ / なに, なん|cái gì|何 なん','本|ホン|sách (ôn)|本 ほん','大|ダイ, タイ / おお.きい|to, lớn|大学 だいがく','小|ショウ / ちい.さい|nhỏ|小さい ちいさい'],
r:'これ は わたし の じしょ です。 それ は せんせい の ほん です。 あれ は だれ の かさ です か。|Đây là từ điển của tôi. Đó là sách của thầy. Kia là ô của ai vậy?'},

{t:'Ở đâu? Bao nhiêu tiền?',g:[
{p:'ここ ・ そこ ・ あそこ ・ どこ',m:'chỗ này ・ chỗ đó ・ chỗ kia ・ ở đâu',n:'Dạng lịch sự: こちら ・ そちら ・ あちら ・ どちら.',e:['トイレ は [どこ] です か。|Nhà vệ sinh ở đâu?','うけつけ は [あそこ] です。|Quầy lễ tân ở đằng kia.']},
{p:'N は いくら です か',m:'N bao nhiêu tiền?',n:'Số đếm tiền: 百 (ひゃく) = 100, 千 (せん) = 1.000, 万 (まん) = 10.000.',e:['この とけい は [いくら] です か。|Cái đồng hồ này bao nhiêu tiền?','3000えん [です]。|3.000 yên.']},
{p:'N の N (xuất xứ)',m:'N sản xuất ở ...',n:'どこ の N ですか: N của nước nào / hãng nào?',e:['これ は [どこ] の ワイン です か。|Đây là rượu vang của nước nào?','イタリア [の] ワイン です。|Rượu vang Ý.']}],
v:['ここ|chỗ này','そこ|chỗ đó','あそこ|chỗ kia','どこ|ở đâu','教室|きょうしつ|lớp học','食堂|しょくどう|nhà ăn','トイレ|nhà vệ sinh','うけつけ|quầy lễ tân','いくら|bao nhiêu tiền','〜えん|~ yên','百|ひゃく|một trăm','千|せん|một nghìn'],
k:['一|イチ / ひと.つ|một|一つ ひとつ','二|ニ / ふた.つ|hai|二つ ふたつ','三|サン / みっ.つ|ba|三つ みっつ','百|ヒャク|trăm|三百 さんびゃく'],
r:'すみません。 デパート は どこ です か。 あそこ です。 この ネクタイ は いくら です か。 2500えん です。|Xin lỗi, cửa hàng bách hóa ở đâu ạ? Ở đằng kia. Cái cà vạt này bao nhiêu tiền? 2.500 yên.'},

{t:'Giờ giấc, động từ ます',g:[
{p:'いま 〜じ 〜ふん です',m:'Bây giờ là ~ giờ ~ phút',n:'4 giờ: よじ; 7 giờ: しちじ; 9 giờ: くじ. Phút: 1 いっぷん, 5 ごふん, 10 じゅっぷん.',e:['いま [なんじ] です か。|Bây giờ là mấy giờ?','いま 9じ はん [です]。|Bây giờ là 9 giờ rưỡi.']},
{p:'V ます ・ ません ・ ました ・ ませんでした',m:'Động từ lịch sự: hiện tại/tương lai ・ phủ định ・ quá khứ ・ quá khứ phủ định',n:'Đây là thể lịch sự, dùng khi nói với người không thân hoặc lớn hơn.',e:['まいあさ 6じ に [おきます]。|Mỗi sáng tôi dậy lúc 6 giờ.','きのう [べんきょうしませんでした]。|Hôm qua tôi đã không học.']},
{p:'〜から 〜まで ・ thời điểm + に',m:'từ ~ đến ~ ・ vào lúc ~',n:'に dùng với giờ, ngày cụ thể; không dùng に với きょう, あした, まいにち.',e:['ぎんこう は 9じ [から] 3じ [まで] です。|Ngân hàng mở từ 9 giờ đến 3 giờ.','よる 11じ [に] ねます。|Tôi đi ngủ lúc 11 giờ đêm.']}],
v:['起きます|おきます|thức dậy','寝ます|ねます|ngủ','働きます|はたらきます|làm việc','休みます|やすみます|nghỉ','勉強します|べんきょうします|học','終わります|おわります|kết thúc','今|いま|bây giờ','〜時|〜じ|~ giờ','〜分|〜ふん/ぷん|~ phút','半|はん|rưỡi','毎朝|まいあさ|mỗi sáng','きのう|hôm qua'],
k:['時|ジ / とき|giờ, lúc|〜時 〜じ','分|フン, ブン / わ.かる|phút, chia|〜分 〜ふん','今|コン / いま|bây giờ|今 いま','半|ハン / なか.ば|một nửa|半 はん'],
r:'わたし は まいあさ 6じ に おきます。 8じ から 5じ まで はたらきます。 よる 11じ に ねます。|Mỗi sáng tôi dậy lúc 6 giờ. Tôi làm việc từ 8 giờ đến 5 giờ. Tôi đi ngủ lúc 11 giờ đêm.'},

{t:'Đi đâu, với ai, bằng gì?',g:[
{p:'Nơi chốn へ 行きます ・ 来ます ・ 帰ります',m:'đi ・ đến ・ về nơi ~',n:'へ làm trợ từ chỉ hướng thì đọc là "e".',e:['あした きょうと [へ] いきます。|Ngày mai tôi đi Kyoto.','10じ に うち [へ] かえりました。|Tôi đã về nhà lúc 10 giờ.']},
{p:'Phương tiện で',m:'bằng (phương tiện)',n:'Đi bộ thì nói あるいて, không dùng で.',e:['でんしゃ [で] かいしゃ へ いきます。|Tôi đi làm bằng tàu điện.','バス [で] がっこう へ きます。|Tôi đến trường bằng xe buýt.']},
{p:'Người と ・ いつ',m:'cùng với ai ・ khi nào',n:'Đi một mình: ひとりで.',e:['ともだち [と] にほん へ きました。|Tôi đã đến Nhật cùng bạn.','[いつ] ベトナム へ かえります か。|Khi nào bạn về Việt Nam?']}],
v:['行きます|いきます|đi','来ます|きます|đến','帰ります|かえります|về','電車|でんしゃ|tàu điện','バス|xe buýt','飛行機|ひこうき|máy bay','自転車|じてんしゃ|xe đạp','歩いて|あるいて|đi bộ','友達|ともだち|bạn bè','家族|かぞく|gia đình','あした|ngày mai','先週|せんしゅう|tuần trước'],
k:['行|コウ / い.く|đi|行きます いきます','来|ライ / く.る|đến|来ます きます','月|ゲツ, ガツ / つき|tháng, mặt trăng|一月 いちがつ','年|ネン / とし|năm|来年 らいねん'],
r:'せんしゅう かぞく と ハロン へ いきました。 バス で いきました。 にちようび に ハノイ へ かえりました。|Tuần trước tôi đi Hạ Long cùng gia đình. Chúng tôi đi bằng xe buýt. Chủ nhật thì về Hà Nội.'},

{t:'Ăn, uống, rủ rê',g:[
{p:'N を V',m:'trợ từ chỉ đối tượng của hành động',n:'を đọc là "o".',e:['あさ パン [を] たべます。|Buổi sáng tôi ăn bánh mì.','コーヒー [を] のみます か。|Bạn uống cà phê không?']},
{p:'Nơi chốn で V',m:'làm gì ở đâu',n:'で chỉ nơi hành động diễn ra (khác に/へ chỉ nơi đến).',e:['としょかん [で] ほん を よみます。|Tôi đọc sách ở thư viện.','デパート [で] くつ を かいました。|Tôi đã mua giày ở cửa hàng bách hóa.']},
{p:'V ませんか ・ V ましょう',m:'mời, rủ ・ cùng làm nhé',n:'V ませんか lịch sự hơn V ましょうか khi mời người khác.',e:['いっしょ に えいが を [みませんか]。|Cùng đi xem phim không?','ええ、[みましょう]。|Vâng, cùng xem nhé.']}],
v:['食べます|たべます|ăn','飲みます|のみます|uống','見ます|みます|xem, nhìn','聞きます|ききます|nghe','読みます|よみます|đọc','書きます|かきます|viết','買います|かいます|mua','ご飯|ごはん|cơm, bữa ăn','水|みず|nước','映画|えいが|phim','いっしょに|cùng nhau','ちょっと|một chút'],
k:['食|ショク / た.べる|ăn|食べます たべます','飲|イン / の.む|uống|飲みます のみます','見|ケン / み.る|xem|見ます みます','水|スイ / みず|nước|水 みず'],
r:'にちようび に ともだち と レストラン で ばんごはん を たべました。 それから いっしょ に えいが を みました。|Chủ nhật tôi ăn tối ở nhà hàng với bạn. Sau đó chúng tôi cùng xem phim.'},

{t:'Cho, nhận, dụng cụ',g:[
{p:'Dụng cụ で ・ Ngôn ngữ で',m:'bằng (dụng cụ, ngôn ngữ)',n:'はし で たべます: ăn bằng đũa.',e:['はし [で] ごはん を たべます。|Tôi ăn cơm bằng đũa.','にほんご [で] レポート を かきます。|Tôi viết báo cáo bằng tiếng Nhật.']},
{p:'Người に あげます ・ もらいます',m:'cho ai ・ nhận từ ai',n:'Nhận từ ai: Người に/から もらいます.',e:['はは [に] はな を あげました。|Tôi đã tặng hoa cho mẹ.','ともだち [に] プレゼント を もらいました。|Tôi đã nhận quà từ bạn.']},
{p:'もう V ました',m:'đã ~ rồi',n:'Trả lời chưa: いいえ、まだです.',e:['[もう] ひるごはん を たべました か。|Bạn đã ăn trưa chưa?','いいえ、[まだ] です。|Chưa, vẫn chưa ăn.']}],
v:['あげます|cho, tặng','もらいます|nhận','切ります|きります|cắt','送ります|おくります|gửi','教えます|おしえます|dạy','習います|ならいます|học (từ ai)','はし|đũa','花|はな|hoa','手紙|てがみ|thư','父|ちち|bố (mình)','母|はは|mẹ (mình)','もう|đã, rồi'],
k:['父|フ / ちち|bố|父 ちち','母|ボ / はは|mẹ|母 はは','手|シュ / て|tay|手紙 てがみ','花|カ / はな|hoa|花 はな'],
r:'きのう は はは の たんじょうび でした。 わたし は はは に はな を あげました。 はは は とても よろこびました。|Hôm qua là sinh nhật mẹ. Tôi tặng hoa cho mẹ. Mẹ rất vui.'},

{t:'Tính từ đuôi い và đuôi な',g:[
{p:'Tính từ い ・ な + です',m:'miêu tả tính chất',n:'Phủ định: い→くないです (おおきくないです); な→じゃありません (しずかじゃありません). Ngoại lệ: いい→よくないです.',e:['この へや は [ひろい] です。|Căn phòng này rộng.','ハノイ は あまり [しずかじゃありません]。|Hà Nội không yên tĩnh lắm.']},
{p:'Tính từ + N',m:'tính từ bổ nghĩa danh từ',n:'い giữ nguyên: たかい やま. な thêm な: きれいな はな.',e:['ふじさん は [たかい] やま です。|Phú Sĩ là ngọn núi cao.','[きれいな] まち です ね。|Thành phố đẹp nhỉ.']},
{p:'とても ・ あまり 〜ない ・ どう ・ どんな',m:'rất ・ không ~ lắm ・ thế nào ・ ~ như thế nào',n:'あまり luôn đi với thể phủ định.',e:['にほん の せいかつ は [どう] です か。|Cuộc sống ở Nhật thế nào?','[とても] たのしい です。|Rất vui.']}],
v:['大きい|おおきい|to','小さい|ちいさい|nhỏ','新しい|あたらしい|mới','古い|ふるい|cũ','高い|たかい|cao, đắt','安い|やすい|rẻ','暑い|あつい|nóng (thời tiết)','寒い|さむい|lạnh (thời tiết)','おいしい|ngon','きれい(な)|đẹp, sạch','静か(な)|しずか(な)|yên tĩnh','元気(な)|げんき(な)|khỏe'],
k:['高|コウ / たか.い|cao, đắt|高い たかい','安|アン / やす.い|rẻ, yên|安い やすい','新|シン / あたら.しい|mới|新しい あたらしい','古|コ / ふる.い|cũ|古い ふるい'],
r:'わたし の まち は ちいさい です が、 とても きれい です。 ひと は しんせつ です。 たべもの も おいしい です。|Thành phố của tôi nhỏ nhưng rất đẹp. Người dân tốt bụng. Đồ ăn cũng ngon.'},

{t:'Thích, giỏi, hiểu',g:[
{p:'N が 好きです ・ 上手です ・ わかります',m:'thích ・ giỏi ・ hiểu N',n:'Những từ chỉ cảm xúc, năng lực dùng が thay cho を. Kém: へた.',e:['わたし は りょうり [が] すき です。|Tôi thích nấu ăn.','つま は にほんご [が] じょうず です。|Vợ tôi giỏi tiếng Nhật.']},
{p:'よく ・ だいたい ・ すこし ・ ぜんぜん 〜ない',m:'mức độ: rõ ・ đại khái ・ một chút ・ hoàn toàn không',n:'ぜんぜん luôn đi với phủ định.',e:['かんじ が [すこし] わかります。|Tôi hiểu một chút chữ Hán.','タイご が [ぜんぜん] わかりません。|Tôi hoàn toàn không hiểu tiếng Thái.']},
{p:'〜から (lý do)',m:'vì ~ nên',n:'Câu lý do đứng trước から. Hỏi lý do: どうして.',e:['じかん が ありません [から]、 いきません。|Vì không có thời gian nên tôi không đi.','[どうして] たべません か。|Tại sao bạn không ăn?']}],
v:['好き(な)|すき(な)|thích','嫌い(な)|きらい(な)|ghét','上手(な)|じょうず(な)|giỏi','下手(な)|へた(な)|kém','わかります|hiểu','あります|có','料理|りょうり|món ăn, nấu ăn','音楽|おんがく|âm nhạc','歌|うた|bài hát','時間|じかん|thời gian','用事|ようじ|việc bận','どうして|tại sao'],
k:['好|コウ / す.き|thích|好き すき','上|ジョウ / うえ|trên|上手 じょうず','下|カ, ゲ / した|dưới|下手 へた','間|カン / あいだ|khoảng|時間 じかん'],
r:'わたし は おんがく が すき です。 でも、 うた は あまり じょうず じゃありません。 ピアノ が すこし できます。|Tôi thích âm nhạc. Nhưng hát thì không giỏi lắm. Tôi chơi được piano một chút.'},

{t:'Có ở đâu? あります・います',g:[
{p:'Nơi に N が あります ・ います',m:'ở ~ có N',n:'あります: đồ vật, cây cối; います: người, động vật.',e:['こうえん に き が [あります]。|Trong công viên có cây.','あそこ に おとこ の ひと が [います]。|Ở đằng kia có một người đàn ông.']},
{p:'N は Nơi に あります ・ います',m:'N ở ~',n:'Đưa vật/người lên làm chủ đề với は.',e:['ねこ は つくえ の [した] に います。|Con mèo ở dưới bàn.','ゆうびんきょく は えき の [ちかく] に あります。|Bưu điện ở gần nhà ga.']},
{p:'N1 や N2 (など)',m:'N1, N2 v.v.',n:'と liệt kê đủ; や chỉ nêu vài ví dụ.',e:['はこ の なか に てがみ [や] しゃしん が あります。|Trong hộp có thư, ảnh v.v.','れいぞうこ に たまご [や] ぎゅうにゅう [など] が あります。|Trong tủ lạnh có trứng, sữa, v.v.']}],
v:['います|có (người, vật)','あります|có (đồ vật)','上|うえ|trên','下|した|dưới','中|なか|trong','前|まえ|trước','後ろ|うしろ|sau','横|よこ|bên cạnh','近く|ちかく|gần','机|つくえ|bàn','いす|ghế','犬|いぬ|con chó'],
k:['中|チュウ / なか|trong|中 なか','前|ゼン / まえ|trước|前 まえ','後|ゴ / うし.ろ, あと|sau|後ろ うしろ','外|ガイ / そと|ngoài|外国 がいこく'],
r:'わたし の へや に つくえ と ベッド が あります。 つくえ の うえ に パソコン が あります。 ベッド の した に ねこ が います。|Trong phòng tôi có bàn và giường. Trên bàn có máy tính. Dưới giường có con mèo.'},

{t:'Đếm số lượng',g:[
{p:'Số đếm つ ・ 人 ・ 枚 ・ 台',m:'đếm đồ vật ・ người ・ vật mỏng ・ máy móc',n:'ひとつ, ふたつ, みっつ ... とお. Người: ひとり, ふたり, さんにん. Số đếm đứng sau trợ từ: りんご を みっつ かいます.',e:['りんご を [みっつ] かいました。|Tôi đã mua ba quả táo.','きょうしつ に がくせい が [ごにん] います。|Trong lớp có năm sinh viên.']},
{p:'Khoảng thời gian に 〜回',m:'bao nhiêu lần trong ~',n:'いっしゅうかん に 2かい: một tuần hai lần.',e:['1しゅうかん [に] 3かい ジム へ いきます。|Một tuần tôi đến phòng tập ba lần.','1にち [に] 2かい くすり を のみます。|Một ngày tôi uống thuốc hai lần.']},
{p:'どのくらい ・ 〜だけ',m:'mất bao lâu ・ chỉ',n:'Thời lượng: 〜じかん (tiếng), 〜にち (ngày), 〜かげつ (tháng).',e:['ハノイ から フエ まで [どのくらい] かかります か。|Từ Hà Nội đến Huế mất bao lâu?','やすみ は にちようび [だけ] です。|Ngày nghỉ chỉ có Chủ nhật.']}],
v:['ひとつ|một cái','ふたつ|hai cái','みっつ|ba cái','一人|ひとり|một người','二人|ふたり|hai người','〜枚|〜まい|~ tờ (vật mỏng)','〜台|〜だい|~ chiếc (máy)','〜回|〜かい|~ lần','かかります|mất (thời gian, tiền)','切手|きって|tem','兄弟|きょうだい|anh chị em','だけ|chỉ'],
k:['四|シ / よ.ん, よっ.つ|bốn|四つ よっつ','五|ゴ / いつ.つ|năm|五つ いつつ','六|ロク / むっ.つ|sáu|六つ むっつ','円|エン / まる.い|yên (tiền), tròn|百円 ひゃくえん'],
r:'わたし の かぞく は 4にん です。 おっと と こども が ふたり います。 いぬ も 1ぴき います。|Gia đình tôi có 4 người. Có chồng và hai con. Còn có một con chó nữa.'},

{t:'So sánh, quá khứ tính từ',g:[
{p:'Quá khứ của tính từ',m:'đã ~',n:'い: あつい→あつかったです; な/danh từ: しずか→しずかでした. Phủ định quá khứ: あつくなかったです, しずかじゃありませんでした.',e:['きのう は [さむかった] です。|Hôm qua trời lạnh.','りょこう は [たのしかった] です。|Chuyến du lịch đã rất vui.']},
{p:'N1 は N2 より Adj',m:'N1 ~ hơn N2',n:'Hỏi: N1 と N2 と どちらが Adj ですか. Trả lời: N1 のほうが Adj です.',e:['ハノイ は ホーチミン [より] さむい です。|Hà Nội lạnh hơn TP Hồ Chí Minh.','コーヒー と こうちゃ と [どちら] が すき です か。|Cà phê và hồng trà, bạn thích cái nào hơn?']},
{p:'N の 中で 何/どこ/だれ が いちばん Adj',m:'trong ~ cái gì ... nhất',n:'いちばん: nhất.',e:['くだもの の なか で なに が [いちばん] すき です か。|Trong các loại hoa quả, bạn thích loại nào nhất?','マンゴー が [いちばん] すき です。|Tôi thích xoài nhất.']}],
v:['近い|ちかい|gần','遠い|とおい|xa','速い|はやい|nhanh','遅い|おそい|chậm, muộn','多い|おおい|nhiều','少ない|すくない|ít','簡単(な)|かんたん(な)|đơn giản','季節|きせつ|mùa','天気|てんき|thời tiết','旅行|りょこう|du lịch','どちら|cái nào (trong hai)','いちばん|nhất'],
k:['多|タ / おお.い|nhiều|多い おおい','少|ショウ / すく.ない, すこ.し|ít|少し すこし','天|テン / あま|trời|天気 てんき','気|キ, ケ|khí, tinh thần|元気 げんき'],
r:'せんげつ ダラット へ いきました。 ダラット は ハノイ より すずしかった です。 けしき が いちばん きれい でした。|Tháng trước tôi đi Đà Lạt. Đà Lạt mát hơn Hà Nội. Phong cảnh là đẹp nhất.'},

{t:'Muốn có, muốn làm',g:[
{p:'N が ほしいです',m:'muốn có N',n:'Dùng cho mong muốn của bản thân (ngôi thứ nhất).',e:['あたらしい パソコン [が] ほしい です。|Tôi muốn có máy tính mới.','いま なに が [ほしい] です か。|Bây giờ bạn muốn có gì?']},
{p:'V (bỏ ます) たいです',m:'muốn làm V',n:'たべます→たべたいです; phủ định: たべたくないです.',e:['にほん へ [いきたい] です。|Tôi muốn đi Nhật.','きょう は なに も [たべたくない] です。|Hôm nay tôi không muốn ăn gì cả.']},
{p:'Nơi へ V (bỏ ます)/N に 行きます',m:'đi đâu để làm gì',n:'mục đích dùng に: かいもの に いきます (đi mua sắm).',e:['スーパー へ やさい を [かい に] いきます。|Tôi đi siêu thị để mua rau.','こうえん へ さんぽ [に] いきました。|Tôi đã đi công viên để đi dạo.']}],
v:['ほしい|muốn có','遊びます|あそびます|chơi','泳ぎます|およぎます|bơi','迎えます|むかえます|đón','疲れます|つかれます|mệt','買い物|かいもの|mua sắm','散歩|さんぽ|đi dạo','食事|しょくじ|bữa ăn','野菜|やさい|rau','お腹が すきます|おなかが すきます|đói bụng','のどが かわきます|khát nước','なにか|cái gì đó'],
k:['買|バイ / か.う|mua|買います かいます','休|キュウ / やす.む|nghỉ|休みます やすみます','物|ブツ, モツ / もの|vật|買い物 かいもの','名|メイ / な|tên|名前 なまえ'],
r:'しゅうまつ は つま と いっしょ に かいもの に いきたい です。 あたらしい くつ が ほしい です。|Cuối tuần tôi muốn đi mua sắm cùng vợ. Tôi muốn có đôi giày mới.'},

{t:'Thể て: nhờ vả, đang làm',g:[
{p:'Cách chia thể て',m:'nhóm 1: う・つ・る→って; む・ぶ・ぬ→んで; く→いて; ぐ→いで; す→して. Nhóm 2: bỏ る thêm て. Nhóm 3: して, きて',n:'Ngoại lệ: いきます→いって.',e:['ちょっと [まって] ください。|Xin hãy đợi một chút.','ここ に なまえ を [かいて] ください。|Xin hãy viết tên vào đây.']},
{p:'V て ください',m:'xin hãy làm V',n:'Dùng để nhờ hoặc chỉ dẫn lịch sự.',e:['もう いちど [いって] ください。|Xin hãy nói lại một lần nữa.','ゆっくり [はなして] ください。|Xin hãy nói chậm.']},
{p:'V て います (đang)',m:'đang làm V',n:'Diễn tả hành động đang tiếp diễn.',e:['いま あめ が [ふっています]。|Bây giờ trời đang mưa.','つま は だいどころ で りょうり を [しています]。|Vợ tôi đang nấu ăn trong bếp.']}],
v:['待ちます|まちます|đợi','持ちます|もちます|cầm, mang','手伝います|てつだいます|giúp đỡ','呼びます|よびます|gọi','話します|はなします|nói chuyện','見せます|みせます|cho xem','降ります|ふります|rơi (mưa)','雨|あめ|mưa','名前|なまえ|tên','住所|じゅうしょ|địa chỉ','ゆっくり|chậm rãi','すぐ|ngay lập tức'],
k:['言|ゲン / い.う|nói|言います いいます','話|ワ / はな.す|nói chuyện|話します はなします','待|タイ / ま.つ|đợi|待ちます まちます','雨|ウ / あめ|mưa|雨 あめ'],
r:'すみません、 ちょっと てつだって ください。 この にもつ を もって ください。 ありがとう ございます。|Xin lỗi, giúp tôi một chút. Hãy cầm giúp hành lý này. Cảm ơn nhiều.'},

{t:'Được phép, không được phép',g:[
{p:'V て も いいです',m:'được phép làm V',n:'Hỏi xin phép: V て も いいですか.',e:['しゃしん を [とって も いい] です か。|Tôi chụp ảnh có được không?','ええ、[いい] です よ。|Vâng, được chứ.']},
{p:'V て は いけません',m:'không được làm V',n:'Dùng để cấm, thường cho quy định.',e:['ここ で たばこ を [すって は いけません]。|Không được hút thuốc ở đây.','びじゅつかん で しゃしん を [とって は いけません]。|Không được chụp ảnh trong bảo tàng mỹ thuật.']},
{p:'V て います (trạng thái, nghề nghiệp)',m:'đã (và vẫn) ~',n:'けっこんしています: đã kết hôn; すんでいます: đang sống; しっています: biết (phủ định: しりません).',e:['わたし は ハノイ に [すんでいます]。|Tôi đang sống ở Hà Nội.','あに は けっこん [しています]。|Anh trai tôi đã kết hôn.']}],
v:['撮ります|とります|chụp (ảnh)','吸います|すいます|hút','置きます|おきます|đặt, để','住みます|すみます|sống','知ります|しります|biết','結婚します|けっこんします|kết hôn','売ります|うります|bán','作ります|つくります|làm, chế tạo','写真|しゃしん|ảnh','たばこ|thuốc lá','製品|せいひん|sản phẩm','専門|せんもん|chuyên môn'],
k:['住|ジュウ / す.む|sống, cư trú|住みます すみます','知|チ / し.る|biết|知ります しります','売|バイ / う.る|bán|売ります うります','作|サク / つく.る|làm ra|作ります つくります'],
r:'わたし は ハイフォン に すんでいます。 にほん の かいしゃ で はたらいています。 その かいしゃ は くるま の ぶひん を つくっています。|Tôi sống ở Hải Phòng. Tôi làm việc ở một công ty Nhật. Công ty đó sản xuất phụ tùng ô tô.'},

{t:'Nối hành động, miêu tả',g:[
{p:'V1 て、V2 て、V3',m:'làm V1, rồi V2, rồi V3',n:'Nối các hành động theo trình tự thời gian.',e:['あさ おきて、 シャワー を [あびて]、 かいしゃ へ いきます。|Sáng dậy, tắm rồi đi làm.','ぎんこう へ [いって]、 おかね を おろしました。|Tôi đến ngân hàng rồi rút tiền.']},
{p:'Nối tính từ: 〜くて ・ 〜で',m:'vừa ~ vừa ~',n:'い: ちいさい→ちいさくて; な/danh từ: きれい→きれいで.',e:['この へや は [ひろくて] あかるい です。|Phòng này vừa rộng vừa sáng.','かのじょ は [きれいで] やさしい です。|Cô ấy vừa xinh vừa hiền.']},
{p:'V て から ・ N1 は N2 が Adj',m:'sau khi V ・ N1 thì N2 ~',n:'N1 は N2 が: miêu tả bộ phận/đặc điểm. Ví dụ: ぞう は はな が ながい.',e:['しごと が おわって [から]、 スーパー へ いきます。|Sau khi xong việc, tôi đi siêu thị.','ダラット は くうき [が] きれい です。|Đà Lạt không khí trong lành.']}],
v:['浴びます|あびます|tắm (vòi sen)','入ります|はいります|vào','出ます|でます|ra','乗ります|のります|lên (xe)','降ります|おります|xuống (xe)','引き出します|ひきだします|rút (tiền)','若い|わかい|trẻ','長い|ながい|dài','短い|みじかい|ngắn','明るい|あかるい|sáng','暗い|くらい|tối','体|からだ|cơ thể'],
k:['入|ニュウ / はい.る, い.れる|vào|入ります はいります','出|シュツ / で.る, だ.す|ra|出ます でます','長|チョウ / なが.い|dài, trưởng|長い ながい','明|メイ / あか.るい|sáng|明るい あかるい'],
r:'まいにち 6じ に おきて、 ジョギング を して、 あさごはん を たべます。 それから でんしゃ に のって かいしゃ へ いきます。|Mỗi ngày tôi dậy lúc 6 giờ, chạy bộ, ăn sáng. Sau đó lên tàu đi làm.'},

{t:'Thể ない: phải làm, không cần làm',g:[
{p:'Thể ない',m:'nhóm 1: đổi い→あ + ない (かきます→かかない; かいます→かわない). Nhóm 2: bỏ ます + ない. Nhóm 3: しない, こない',n:'V ないで ください: xin đừng làm V.',e:['ここ に くるま を [とめないで] ください。|Xin đừng đỗ xe ở đây.','しんぱい [しないで] ください。|Xin đừng lo lắng.']},
{p:'V なければ なりません',m:'phải làm V',n:'Hội thoại thường nói gọn: V なきゃ / V ないと.',e:['あした まで に レポート を [ださなければ なりません]。|Phải nộp báo cáo trước ngày mai.','まいにち くすり を [のまなければ なりません]。|Mỗi ngày phải uống thuốc.']},
{p:'V なくても いいです',m:'không cần làm V cũng được',n:'Ngược nghĩa với なければなりません.',e:['あした は こなくても [いい] です。|Ngày mai không cần đến cũng được.','くつ を [ぬがなくても] いい です。|Không cần cởi giày cũng được.']}],
v:['覚えます|おぼえます|nhớ','忘れます|わすれます|quên','なくします|làm mất','払います|はらいます|trả tiền','返します|かえします|trả lại','出かけます|でかけます|ra ngoài','脱ぎます|ぬぎます|cởi','心配します|しんぱいします|lo lắng','薬|くすり|thuốc','病気|びょうき|bệnh','パスポート|hộ chiếu','〜までに|trước ~ (hạn chót)'],
k:['病|ビョウ / や.む|bệnh|病気 びょうき','院|イン|viện|病院 びょういん','薬|ヤク / くすり|thuốc|薬 くすり','払|フツ / はら.う|trả tiền|払います はらいます'],
r:'あした は びょういん へ いかなければ なりません。 でも、 かいしゃ を やすまなくても いい です。 ごご から いきます から。|Ngày mai tôi phải đi bệnh viện. Nhưng không cần nghỉ làm. Vì tôi đi từ buổi chiều.'},

{t:'Thể từ điển: có thể, sở thích',g:[
{p:'Thể từ điển (る形)',m:'nhóm 1: い→う (かきます→かく); nhóm 2: bỏ ます + る; nhóm 3: する, くる',n:'Là dạng gốc tra trong từ điển.',e:['しゅみ は えいが を [みる] こと です。|Sở thích của tôi là xem phim.','わたし は にほんご を [はなす] こと が できます。|Tôi có thể nói tiếng Nhật.']},
{p:'N/V る こと が できます',m:'có thể làm ~',n:'Chỉ khả năng hoặc điều kiện cho phép.',e:['ここ で は カード で はらう こと が [できます]。|Ở đây có thể trả bằng thẻ.','つま は ピアノ を ひく こと が [できます]。|Vợ tôi có thể chơi piano.']},
{p:'V る まえに ・ N の まえに',m:'trước khi ~',n:'ねる まえに: trước khi ngủ; しょくじ の まえに: trước bữa ăn.',e:['ねる [まえに]、 はを みがきます。|Trước khi ngủ tôi đánh răng.','しょくじ [の まえに]、 てを あらいます。|Trước bữa ăn tôi rửa tay.']}],
v:['できます|có thể','洗います|あらいます|rửa','弾きます|ひきます|chơi (nhạc cụ)','歌います|うたいます|hát','集めます|あつめます|sưu tầm','捨てます|すてます|vứt','換えます|かえます|đổi','運転します|うんてんします|lái xe','趣味|しゅみ|sở thích','ピアノ|đàn piano','ほとんど|hầu như','ぜひ|nhất định'],
k:['書|ショ / か.く|viết|書きます かきます','読|ドク / よ.む|đọc|読みます よみます','聞|ブン / き.く|nghe, hỏi|聞きます ききます','語|ゴ / かた.る|ngôn ngữ|日本語 にほんご'],
r:'わたし の しゅみ は りょうり を する こと です。 ベトナム りょうり も にほん りょうり も つくる こと が できます。|Sở thích của tôi là nấu ăn. Tôi có thể nấu cả món Việt lẫn món Nhật.'},

{t:'Thể た: kinh nghiệm, liệt kê',g:[
{p:'V た ことが あります',m:'đã từng làm V',n:'Thể た chia giống thể て, đổi て→た, で→だ.',e:['ふじさん に [のぼった] こと が あります。|Tôi đã từng leo núi Phú Sĩ.','すし を たべた こと が [あります] か。|Bạn đã từng ăn sushi chưa?']},
{p:'V1 たり、V2 たり します',m:'lúc thì V1, lúc thì V2 (liệt kê vài việc)',n:'Không theo trình tự, chỉ nêu ví dụ.',e:['にちようび は テニス を [したり]、 かいもの に [いったり] します。|Chủ nhật tôi khi thì chơi tennis, khi thì đi mua sắm.','やすみ は ほん を よんだり、 ねたり [しました]。|Ngày nghỉ tôi đọc sách, ngủ, v.v.']},
{p:'Adj く/に なります ・ N に なります',m:'trở nên ~',n:'さむい→さむくなります; げんき→げんきになります; せんせい→せんせいになります.',e:['だんだん [さむく] なりました。|Trời dần dần lạnh rồi.','むすめ は いしゃ [に] なりたい です。|Con gái tôi muốn trở thành bác sĩ.']}],
v:['登ります|のぼります|leo','泊まります|とまります|trọ lại','掃除します|そうじします|dọn dẹp','洗濯します|せんたくします|giặt giũ','練習します|れんしゅうします|luyện tập','なります|trở thành','眠い|ねむい|buồn ngủ','強い|つよい|mạnh','弱い|よわい|yếu','調子|ちょうし|tình trạng','だんだん|dần dần','いちど|một lần'],
k:['山|サン / やま|núi|富士山 ふじさん','川|セン / かわ|sông|川 かわ','田|デン / た|ruộng|田中 たなか','森|シン / もり|rừng|森 もり'],
r:'わたし は ふじさん に のぼった こと が あります。 とても さむかった です が、 きれい な あさひ を みました。|Tôi đã từng leo núi Phú Sĩ. Rất lạnh nhưng tôi đã ngắm được bình minh đẹp.'},

{t:'Thể thông thường (nói chuyện thân mật)',g:[
{p:'Thể lịch sự → thể thông thường',m:'いきます→いく, いきません→いかない, いきました→いった, いきませんでした→いかなかった',n:'Dùng với gia đình, bạn thân. Danh từ/な: です→だ (あめだ).',e:['あした ひま？ いっしょ に [いかない]？|Mai rảnh không? Đi cùng không?','うん、 [いく]。|Ừ, đi.']},
{p:'Câu hỏi thân mật',m:'bỏ か, lên giọng cuối câu',n:'Không dùng だ trong câu hỏi danh từ: げんき？',e:['コーヒー [のむ]？|Uống cà phê không?','ううん、 [いらない]。|Không, không cần.']},
{p:'Tính từ thể thông thường',m:'あつい ・ あつくない ・ あつかった ・ あつくなかった',n:'な: しずかだ ・ しずかじゃない ・ しずかだった.',e:['きょう は [さむい] ね。|Hôm nay lạnh nhỉ.','きのう の しけん、 [むずかしかった]？|Bài thi hôm qua khó không?']}],
v:['要ります|いります|cần','調べます|しらべます|tìm hiểu','直します|なおします|sửa','修理します|しゅうりします|sửa chữa','電話します|でんわします|gọi điện','僕|ぼく|tôi (nam, thân mật)','君|きみ|cậu, em','うん|ừ','ううん|không','暇(な)|ひま(な)|rảnh','言葉|ことば|từ ngữ','でも|nhưng'],
k:['電|デン|điện|電話 でんわ','車|シャ / くるま|xe|電車 でんしゃ','気|キ|khí (ôn)|天気 てんき','白|ハク / しろ.い|trắng|白い しろい'],
r:'A： あした ひま？ B： うん、 ひま だよ。 A： えいが みに いかない？ B： いいね。 いこう。|A: Mai rảnh không? B: Ừ, rảnh. A: Đi xem phim không? B: Hay đấy. Đi thôi.'},

{t:'Nghĩ rằng, nói rằng',g:[
{p:'Thể thông thường + と 思います',m:'tôi nghĩ là ~',n:'Danh từ/な: あめだ と おもいます.',e:['あした は あめ が [ふる と おもいます]。|Tôi nghĩ ngày mai trời sẽ mưa.','この ほん は おもしろい [と おもいます]。|Tôi nghĩ quyển sách này hay.']},
{p:'「câu」と 言いました',m:'đã nói rằng ~',n:'Trích dẫn trực tiếp dùng 「 」, gián tiếp dùng thể thông thường + と.',e:['ねる まえに 「おやすみなさい」[と いいます]。|Trước khi ngủ người ta nói "Chúc ngủ ngon".','たなかさん は あした こない [と いいました]。|Anh Tanaka nói rằng mai không đến.']},
{p:'〜でしょう？ (xác nhận)',m:'~ đúng không?',n:'Lên giọng cuối câu để tìm sự đồng tình.',e:['あした パーティー に いく [でしょう]？|Mai bạn đi tiệc phải không?','ハノイ の なつ は あつい [でしょう]？|Mùa hè Hà Nội nóng phải không?']}],
v:['思います|おもいます|nghĩ','言います|いいます|nói','勝ちます|かちます|thắng','負けます|まけます|thua','役に立ちます|やくにたちます|có ích','首相|しゅしょう|thủ tướng','意見|いけん|ý kiến','話|はなし|câu chuyện','試合|しあい|trận đấu','きっと|chắc chắn','たぶん|có lẽ','もちろん|tất nhiên'],
k:['思|シ / おも.う|nghĩ|思います おもいます','言|ゲン / い.う|nói (ôn)|言います いいます','国|コク / くに|nước, quốc gia|外国 がいこく','会|カイ / あ.う|gặp|会社 かいしゃ'],
r:'あした の しあい は ベトナム が かつ と おもいます。 ともだち も きっと かつ と いいました。|Tôi nghĩ trận đấu ngày mai Việt Nam sẽ thắng. Bạn tôi cũng nói chắc chắn sẽ thắng.'},

{t:'Mệnh đề bổ nghĩa danh từ',g:[
{p:'Câu (thể thông thường) + N',m:'N mà ~',n:'Cả câu đứng trước để bổ nghĩa cho danh từ. Chủ ngữ trong mệnh đề dùng が, không dùng は.',e:['これ は [わたし が つくった] ケーキ です。|Đây là cái bánh mà tôi làm.','[めがね を かけている] ひと は だれ です か。|Người đang đeo kính là ai?']},
{p:'V る 時間 ・ 約束 ・ 用事',m:'thời gian/hẹn/việc để làm V',n:'あさごはん を たべる じかん が ありません: không có thời gian ăn sáng.',e:['きょう は [ともだち と あう] やくそく が あります。|Hôm nay tôi có hẹn gặp bạn.','あさごはん を [たべる] じかん が ありません。|Không có thời gian ăn sáng.']},
{p:'Ôn: bổ nghĩa bằng tính từ',m:'Adj + N',n:'So sánh: あたらしい くるま / わたし が きのう かった くるま.',e:['[きのう かった] くつ は ちょっと ちいさい です。|Đôi giày mua hôm qua hơi nhỏ.','[かみ が ながい] ひと が マイさん です。|Người tóc dài là chị Mai.']}],
v:['着ます|きます|mặc (áo)','履きます|はきます|đi (giày), mặc (quần)','かぶります|đội (mũ)','かけます|đeo (kính)','生まれます|うまれます|sinh ra','約束|やくそく|lời hẹn','眼鏡|めがね|kính','帽子|ぼうし|mũ','セーター|áo len','アパート|căn hộ','家賃|やちん|tiền thuê nhà','部屋|へや|phòng'],
k:['生|セイ / い.きる, う.まれる|sinh, sống|生まれます うまれます','着|チャク / き.る|mặc, đến|着ます きます','服|フク|quần áo|洋服 ようふく','家|カ / いえ, うち|nhà|家族 かぞく'],
r:'これ は わたし が うまれた まち の しゃしん です。 まんなか に うつっている おおきい たてもの は わたし が かよった がっこう です。|Đây là ảnh thị trấn nơi tôi sinh ra. Tòa nhà lớn ở giữa là ngôi trường tôi từng học.'},

{t:'Khi ~, hễ ~ thì',g:[
{p:'〜 とき',m:'khi ~',n:'V る とき: trước khi hành động xong; V た とき: sau khi xong. N の とき, Adj い とき, Adj な とき.',e:['にほん へ [いく とき]、 カメラ を かいました。|Khi (sắp) đi Nhật tôi đã mua máy ảnh.','こども [の とき]、 よく かわ で およぎました。|Hồi nhỏ tôi hay bơi ở sông.']},
{p:'V る と、〜',m:'hễ ~ thì (kết quả tất yếu)',n:'Dùng cho quy luật, chỉ đường, máy móc. Không dùng cho ý chí, nhờ vả ở vế sau.',e:['この ボタン を [おす と]、 おつり が でます。|Hễ ấn nút này thì tiền thừa sẽ ra.','まっすぐ [いく と]、 えき が あります。|Đi thẳng thì sẽ có nhà ga.']},
{p:'Ôn: どうやって',m:'làm thế nào',n:'Hỏi cách làm, cách đi.',e:['えき まで [どうやって] いきます か。|Đi đến ga bằng cách nào?','つぎ の かど を みぎ へ [まがる と]、 みえます。|Rẽ phải ở góc tiếp theo là thấy.']}],
v:['押します|おします|ấn, đẩy','引きます|ひきます|kéo','回します|まわします|vặn, xoay','曲がります|まがります|rẽ','渡ります|わたります|băng qua','お釣り|おつり|tiền thừa','音|おと|âm thanh','角|かど|góc phố','信号|しんごう|đèn giao thông','右|みぎ|bên phải','左|ひだり|bên trái','まっすぐ|thẳng'],
k:['右|ウ / みぎ|phải|右 みぎ','左|サ / ひだり|trái|左 ひだり','道|ドウ / みち|đường|道 みち','止|シ / と.まる|dừng|止まります とまります'],
r:'えき を でて、 まっすぐ いく と、 しんごう が あります。 しんごう を みぎ へ まがる と、 びょういん が みえます。|Ra khỏi ga đi thẳng sẽ có đèn giao thông. Rẽ phải ở đèn giao thông sẽ thấy bệnh viện.'},

{t:'Cho nhận hành động',g:[
{p:'Người が (わたしに) くれます',m:'ai đó cho tôi',n:'くれます: người khác cho mình/người nhà mình. あげます: mình cho người khác.',e:['ともだち が わたし に ほん を [くれました]。|Bạn tôi đã cho tôi quyển sách.','はは が セーター を [くれました]。|Mẹ đã cho tôi áo len.']},
{p:'V て あげます ・ もらいます ・ くれます',m:'làm giúp ai ・ được ai làm giúp ・ ai làm giúp mình',n:'Thể hiện lòng biết ơn khi được giúp.',e:['わたし は むすこ に ほん を よんで [あげました]。|Tôi đọc sách cho con trai.','つま に にほんご を おしえて [もらいました]。|Tôi được vợ dạy tiếng Nhật.']},
{p:'Câu hỏi đề nghị giúp',m:'V て あげましょうか: để tôi làm giúp nhé?',n:'Không nên dùng với người trên, dễ thành bề trên; nên dùng V ましょうか.',e:['にもつ を [もちましょう か]。|Để tôi cầm hành lý giúp nhé?','しゃしん を [とって くれません か]。|Chụp ảnh giúp tôi được không?']}],
v:['くれます|cho (mình)','連れて行きます|つれていきます|dẫn đi','送ります|おくります|tiễn, đưa','紹介します|しょうかいします|giới thiệu','案内します|あんないします|hướng dẫn','説明します|せつめいします|giải thích','祖父|そふ|ông','祖母|そぼ|bà','孫|まご|cháu','準備|じゅんび|chuẩn bị','引っ越し|ひっこし|chuyển nhà','全部|ぜんぶ|toàn bộ'],
k:['教|キョウ / おし.える|dạy|教えます おしえます','送|ソウ / おく.る|gửi, tiễn|送ります おくります','切|セツ / き.る|cắt|切手 きって','貸|タイ / か.す|cho mượn|貸します かします'],
r:'せんしゅう ひっこし を しました。 ともだち が てつだって くれました。 おれい に ばんごはん を つくって あげました。|Tuần trước tôi chuyển nhà. Bạn tôi đã giúp tôi. Để cảm ơn, tôi nấu bữa tối cho bạn.'},

{t:'Nếu ~, dù ~',g:[
{p:'〜たら',m:'nếu ~ / sau khi ~',n:'Chia từ thể た + ら: いったら, たかかったら, ひまだったら, あめだったら.',e:['おかね が [あったら]、 せかい りょこう を したい です。|Nếu có tiền tôi muốn đi du lịch vòng quanh thế giới.','うち へ [かえったら]、 すぐ でんわ します。|Về đến nhà tôi sẽ gọi điện ngay.']},
{p:'〜ても',m:'dù ~ cũng',n:'Chia từ thể て + も: いっても, たかくても, ひまでも.',e:['あめ が [ふっても]、 しあい は あります。|Dù trời mưa trận đấu vẫn diễn ra.','いくら [かんがえても]、 わかりません。|Nghĩ bao nhiêu cũng không hiểu.']},
{p:'もし 〜たら ・ いくら 〜ても',m:'nhấn mạnh giả định',n:'もし đi với たら; いくら đi với ても.',e:['[もし] 1おくえん あったら、 なに を します か。|Nếu có 100 triệu yên thì bạn sẽ làm gì?','[いくら] たかくても、 かいます。|Dù đắt đến mấy tôi cũng mua.']}],
v:['考えます|かんがえます|suy nghĩ','着きます|つきます|đến nơi','留学します|りゅうがくします|du học','年を取ります|としをとります|có tuổi','田舎|いなか|quê','大使館|たいしかん|đại sứ quán','億|おく|trăm triệu','もし|nếu','いくら|dù bao nhiêu','意味|いみ|ý nghĩa','転勤|てんきん|chuyển công tác','一生懸命|いっしょうけんめい|chăm chỉ hết sức'],
k:['考|コウ / かんが.える|suy nghĩ|考えます かんがえます','意|イ|ý|意味 いみ','味|ミ / あじ|vị|意味 いみ','足|ソク / あし, た.りる|chân, đủ|足 あし'],
r:'もし にほん に りゅうがく したら、 いろいろ な ところ へ いきたい です。 たいへん でも、 いっしょうけんめい べんきょう します。|Nếu được du học Nhật, tôi muốn đi nhiều nơi. Dù vất vả tôi cũng sẽ học chăm chỉ.'}
]});
