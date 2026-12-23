"""Nguồn duy nhất của lời dẫn. Sinh lines.json (cho giọng đọc và dựng hình), voiceover.md, voiceover.txt.
Từ và tên nước ngoài trong lời đọc bọc <en>...</en> để VieNeu đọc theo âm tiếng Anh; chữ sạch nằm ở narration, bản có thẻ ở speech.
Chạy: python3 jobs/ronaldo-xe-dap-chong-nguoc-juventus-2018/script/build-script.py"""
import json, re
from pathlib import Path
D = Path(__file__).resolve().parent
TEMPO = {"Nhẹ": 1.0, "Dồn": 1.05, "Nhấn": 0.92, "Lặng": 0.92}
BASE = 1.25
V, M = "Video thực", "Mô phỏng"
# (tên phần, câu hỏi đang mở, [(lời, nhịp, nghỉ sau, hình, chú thích/bằng chứng, nguồn)])
S = [
("1. Hook", "Không có điểm tựa, lực ở đâu ra?", [
("<en>Ronaldo</en> ơi, anh tới từ hành tinh nào vậy?", "Nhấn", .35, V+": mở ngay ở khoảnh khắc chạm bóng, DỪNG HÌNH", "Quỹ đạo hành tinh vẽ quanh người", ""),
("Hãy nhìn pha bóng này, và cảm nhận.", "Nhẹ", .15, V+": trở về đầu pha bóng", "", ""),
("...", "Lặng", 8.2, V+": trọn bàn thắng ở tốc độ thật, bóng nằm trong lưới, Ronaldo chạy ra góc sân ăn mừng", "Không chú thích", "J2 J3"),
("Khoan. Tua lại. Dừng ở đây.", "Lặng", .7, V+": tua ngược, DỪNG HÌNH khi cả hai chân rời cỏ", "Nhạc tắt, nền tối dần, viền sáng chạy quanh thân người", ""),
("Nhìn xuống dưới lưng anh mà xem. Không có gì cả.", "Nhẹ", .4, V+": đẩy máy vào khoảng trống dưới lưng", "Khoảng trống giữa lưng và cỏ sáng lên", ""),
("Muốn đấm mạnh, ta phải đứng vững. Muốn đẩy một chiếc xe, chân ta phải đạp xuống đường.", "Nhẹ", .35, V+": giữ khung hình", "", ""),
("Vậy một người đang lơ lửng giữa trời, thì đạp vào đâu, để tung ra một cú sút như thế này?", "Nhấn", .5, V+": thả hình, tua chậm cú sút", "", ""),
("Không hành tinh nào cả. Anh dùng đúng thứ vật lý của trái đất này. Chỉ là, theo một cách ít ai để ý.", "Nhấn", .4, V+": khung hình chạm bóng", "Quỹ đạo hành tinh vỡ ra, mũi tên trọng lực kéo xuống", "P1"),
("Hãy cùng Giải Phẫu Bàn Thắng, đưa siêu phẩm này lên bàn mổ nhé.", "Nhẹ", .5, "Khung hình thu thành tấm ảnh trên bàn giải phẫu", "Vạch quét, tên kênh", ""),
]),
("2. Lời dẫn", "Cú sút ấy khó đến mức nào?", [
("<en>Turin</en>, mùng ba tháng tư, năm hai nghìn không trăm mười tám. Tứ kết <en>Champions League</en>, <en>Juventus</en> gặp <en>Real Madrid</en>.", "Nhẹ", .35, V+": toàn cảnh sân", "Nhãn ngày, địa điểm", "J2 J4"),
("Phút sáu mươi tư, chính <en>Ronaldo</en> mở đầu pha bóng này. Anh đuổi tới sát đường biên ngang, rồi trả ngược về cho <en>Vázquez</en>.", "Dồn", .25, V, "Viền sáng bám Ronaldo", "J1 J2"),
("<en>Vázquez</en> dứt điểm. <en>Buffon</en> bay người, đẩy được.", "Dồn", .3, V, "", "J1 J2"),
("Bóng văng ra cánh phải. <en>Carvajal</en> nhấc nhẹ nó trở lại.", "Nhẹ", .35, V, "Vệt bóng màu vàng", "J2 J3"),
("Và <en>Ronaldo</en> thì, đang chạy lùi.", "Nhấn", .6, V+": tua chậm", "Mũi tên hướng chạy, ngược hướng khung thành", "J3"),
("Đa số chúng ta xem tới đây sẽ nhìn vào chân phải. Phải rồi. Nó là cái chân ghi bàn mà.", "Nhẹ", .35, V+": tua chậm cú sút", "Viền sáng ở chân phải", "J2"),
("Nhưng trong khung hình này, có một nhân vật khác, làm xong việc của mình rồi lặng lẽ rút lui.", "Nhấn", .4, V+": vẫn khung hình đó", "Chân phải tắt sáng; một vùng khác bị che mờ, chưa tiết lộ", ""),
("Hãy nhớ khung hình này. Cuối <en>video</en> ta sẽ xem lại, và tôi tin, bạn sẽ không nhìn vào chân phải nữa.", "Nhẹ", .8, V+": giữ khung hình", "Khung hình thu lại thành tấm ảnh bằng chứng", ""),
]),
("2b. Hai nhân vật", "Ai gặp ai, trong bao lâu?", [
('Trước khi cầm dao mổ, xin giới thiệu hai nhân vật.', 'Nhẹ', 0.3, 'Video thực', '', ''),
('Ngày còn bé, ở hòn đảo <en>Madeira</en>, cậu nhóc <en>Ronaldo</en> có một biệt danh: Chú Ong Nhỏ. Vì nhỏ con, và nhanh tới mức, chẳng ai bắt nổi.', 'Nhẹ', 0.4, 'Video thực: Ronaldo chạy ăn mừng', 'Biệt danh, chú ong vẽ', 'N1'),
('Còn đối thủ đêm nay, người Ý gọi bằng một cái tên kiêu hãnh: Bà Đầm Già.', 'Nhẹ', 0.4, 'Video thực: hàng thủ Juventus', 'Biệt danh của Juventus', 'N2'),
('Bà Đầm Già thành <en>Turin</en>, có <en>Buffon</en> gác đền, có một hàng thủ dày dạn. Muốn đốt được bà, Chú Ong phải tìm ra một khe hở.', 'Nhẹ', 0.4, 'Video thực', 'Khoanh Buffon và các hậu vệ', ''),
('Và khe hở đêm đó, chỉ dài chừng, hai phẩy một giây.', 'Nhấn', 0.8, 'Mô phỏng', 'Đồng hồ 2,1 giây', 'F2 khung 0-53,6'),
('Hai phẩy một giây, từ lúc <en>Carvajal</en> nhấc bóng, tới lúc bóng qua vạch vôi. Ngắn hơn một lần bạn hít vào, rồi thở ra.', 'Nhẹ', 0.4, 'Mô phỏng', 'Hai thanh cùng tỉ lệ: 2,1 giây và một nhịp thở', 'F2, N6'),
('Ta sẽ mổ từng phần, của quãng thời gian ấy.', 'Nhấn', 0.6, 'Mô phỏng', 'Thanh 2,1 giây tách thành ba đoạn', ''),
]),
("3a. Quả tạt", "Một phẩy năm giây là nhiều hay ít?", [
('Bắt đầu từ chân của <en>Carvajal</en>. Nhìn kỹ nhé: đây không phải một cú tạt mạnh. Anh chỉ nhấc nhẹ mũi giày, xúc quả bóng lên.', 'Nhẹ', 0.4, 'Video thực: khung đầu, tua chậm', 'Vệt bóng', 'J2 J3'),
('Các vạch trên sân có kích thước theo luật. Nhờ chúng, chúng tôi dựng lại được vị trí máy quay, rồi đo quả bóng, ngay trên hình.', 'Nhẹ', 0.35, 'Video thực', 'Lưới mét phủ lên mặt cỏ', 'L1, geo.py'),
('Nó đi chừng mười tám mét, lên cao khoảng ba mét rưỡi, và mất một phẩy năm giây, mới tới chân <en>Ronaldo</en>.', 'Nhẹ', 0.4, 'Video thực', 'Đường bóng, 18 m, 3,5 m, 1,5 giây', 'geo.py'),
('Một phẩy năm giây. Nhiều, hay ít?', 'Nhấn', 1.0, 'Mô phỏng', 'Số 1,5 lớn', ''),
('Một vận động viên nhảy cầu, buông mình từ bục cao mười mét. Một phẩy bốn giây sau, đã chạm mặt nước.', 'Nhẹ', 0.4, 'Mô phỏng: rơi đúng thời gian thật', 'Tính: căn bậc hai của 2h/g = 1,43 giây', 'N6'),
('Còn trong từng ấy thời gian, Chú Ong Nhỏ phải làm xong chừng này việc.', 'Nhấn', 0.4, 'Video thực', '', ''),
('Lúc bóng rời chân đồng đội, anh đang đứng cách khung thành, chưa tới sáu mét. Gần tới mức, ai cũng muốn ở lại.', 'Nhẹ', 0.35, 'Video thực', 'Vạch đo 5,6 m', 'geo.py'),
('Nhưng anh quay lưng, chạy ngược ra xa, gần bốn mét, trong khoảng một giây.', 'Dồn', 0.5, 'Video thực', 'Vệt chạy của Ronaldo', 'geo.py'),
('Vì sao lại bỏ chỗ ngon nhất? Vì quả bóng không rơi ở đó. Nó sẽ rơi, ở gần chấm phạt đền.', 'Nhấn', 0.5, 'Video thực', 'Điểm hẹn sáng lên', 'geo.py'),
('Và quả bóng này, còn giấu một mẹo nhỏ. Nó rơi chậm hơn bình thường.', 'Nhẹ', 0.5, 'Mô phỏng', '', ''),
('Khi xúc bóng từ dưới lên, <en>Carvajal</en> làm nó xoáy ngược. Không khí nâng nó lên một chút, như một bàn tay đỡ ở bên dưới.', 'Nhẹ', 0.4, 'Mô phỏng', 'Bóng xoáy ngược, mũi tên nâng', 'N5'),
('Theo phép đo của chúng tôi, trọng lực như thể, chỉ còn tám phần mười sức.', 'Nhấn', 0.5, 'Mô phỏng', '7,7 so với 9,8 m/s2, ước tính', 'geo.py'),
('Quả bóng treo lâu thêm một nhịp. Đủ cho hậu vệ kịp nhìn thấy nó. Và đủ cho một người, kịp nghĩ ra chuyện điên rồ.', 'Nhẹ', 0.5, 'Video thực', 'Bóng treo', ''),
('Khoảng một phẩy ba giây, sau khi bóng được nhấc lên, bàn chân cuối cùng của anh rời mặt cỏ. Anh quyết định rồi.', 'Nhấn', 0.7, 'Video thực: khung 32', 'Bàn chân rời cỏ', 'F2 khung 31-33'),
]),
("3b. Độ cao", "Sao không đánh đầu, hay chờ bóng rơi xuống?", [
("Trước hết, sao phải làm khó mình đến thế? Sao không đánh đầu, hoặc chờ bóng rơi xuống?", "Nhẹ", .4, V+": bóng đang treo", "Khoanh quả bóng", ""),
("Hãy nhìn người áo sọc bên cạnh. <en>De Sciglio</en>, cao một mét tám hai, cũng đang bật lên.", "Nhẹ", .35, V+": DỪNG HÌNH lúc chạm bóng", "Viền sáng quanh De Sciglio, thước 1,82 m (chiều cao, không phải độ cao đầu)", "J2"),
("Thế mà quả bóng bị lấy đi, ở tầm cao hơn cả đầu anh ấy.", "Nhấn", .5, V, "Đường ngang nối đầu De Sciglio và bàn chân Ronaldo", "J2"),
("Cao bao nhiêu? Không ai chắc cả. Báo <en>ESPN</en> dẫn lại ba con số khác nhau, từ hai mét hai ba, tới hai mét tư.", "Nhẹ", .35, M+": khung thành và thước đo", "Dải 2,23-2,40 m, ghi 'ước tính của báo chí'", "J5"),
("Còn xà ngang của khung thành, cao hai mét bốn tư.", "Nhẹ", .4, M, "Xà ngang sáng lên, sát trên dải ước tính", "L1"),
("Nếu đúng vậy, bàn chân ấy, đã lên gần bằng xà ngang.", "Nhấn", .7, M+" hòa về video thực", "Hai vạch gần chạm nhau", "J5 L1"),
("Chờ bóng rơi xuống, thì hậu vệ tới trước. Muốn chạm bóng đầu tiên, chỉ còn một cách: đưa chân lên nơi người ta chỉ đưa được đầu.", "Nhẹ", .6, V, "", "Suy luận"),
]),
("3c. Tự đo", "Rốt cuộc cao bao nhiêu, xa bao nhiêu?", [
('Báo chí không thống nhất, thì chúng tôi tự đo.', 'Nhấn', 0.4, 'Video thực', '', ''),
('Khung thành cao hai mét bốn tư. Chấm phạt đền cách khung thành mười một mét. Vạch cấm địa, mười sáu mét rưỡi. Luật đã in sẵn một cây thước khổng lồ, lên mặt sân.', 'Nhẹ', 0.4, 'Video thực', 'Từng vạch sáng lên kèm số', 'L1'),
('Khớp những vạch ấy với khung hình, ta tính ngược ra, máy quay đang đứng ở đâu, và nhìn theo hướng nào.', 'Nhẹ', 0.4, 'Mô phỏng', 'Sân nhìn từ trên, máy quay và tia nhìn', 'camera.py'),
('Thử lại cho chắc: chúng tôi giấu chấm phạt đền đi, rồi bắt mô hình đoán khoảng cách của nó. Kết quả, lệch chưa tới mười xăng-ti-mét.', 'Nhẹ', 0.5, 'Mô phỏng', '10,96 đến 11,00 m, so với 11 m', 'camera.py, thử bỏ mốc'),
('Rồi tới quả bóng. Lúc bị chạm, nó ở độ cao khoảng, từ hai mét, tới hai mét ba.', 'Nhấn', 0.4, 'Video thực: khung 38', 'Thước dọc 2,0-2,3 m, ước tính', 'geo.py'),
('Thấp hơn xà ngang, chỉ chừng một, hai gang tay. Mà nhớ là, anh đang nằm ngửa giữa không trung.', 'Nhẹ', 0.5, 'Video thực', 'Vạch xà ngang 2,44 m', 'L1'),
('Bản thân anh, cao một mét tám bảy. Tức là bàn chân ấy, đã ở cao hơn cả đỉnh đầu mình, lúc đứng thẳng.', 'Nhấn', 0.5, 'Mô phỏng', 'Dáng đứng 1,87 m cạnh điểm chạm', 'N4'),
('Và đây là thứ chúng tôi không ngờ tới. Nhìn xuống mặt cỏ, bên dưới quả bóng.', 'Nhẹ', 0.8, 'Video thực', 'Đường gióng từ bóng xuống cỏ', ''),
('Gần như là, chấm phạt đền.', 'Nhấn', 0.8, 'Video thực', 'Chấm phạt đền sáng lên, lệch khoảng 1 m', 'geo.py'),
('Khoảng cách tới khung thành, gần y hệt một quả phạt đền. Chỉ khác là, bóng không chịu nằm yên, hậu vệ vây quanh, và người sút, thì quay lưng về phía khung thành.', 'Nhẹ', 0.5, 'Video thực', 'Vạch đo tới khung thành', 'geo.py'),
('Vậy là đã có độ cao, có khoảng cách. Thứ còn thiếu, là sức mạnh.', 'Nhẹ', 0.5, 'Video thực', '', ''),
]),
("3c2. Khe hở", "Sao không ai chặn kịp?", [
('Nhưng khoan. Quanh anh, có tới ba người áo sọc. Sao không ai chặn kịp?', 'Nhẹ', 0.5, 'Video thực: khung 24', 'Ba vòng tròn dưới chân hậu vệ', ''),
('Người đứng gần khung thành nhất, là <en>Barzagli</en>. Khi Chú Ong chạy ra xa, anh không đuổi theo.', 'Nhẹ', 0.35, 'Video thực', 'Vòng tròn Barzagli', 'geo.py'),
('Cũng phải thôi. Việc đầu tiên của một trung vệ, là giữ khoảng trống trước khung thành. Đến lúc bóng bị chạm, hai người đã cách nhau, chừng bốn mét.', 'Nhẹ', 0.45, 'Video thực: khung 37', 'Vạch đo 4 m', 'geo.py'),
('Người thứ hai, <en>De Sciglio</en>, thì có đọc được tình huống. Anh lao tới, và bật lên.', 'Dồn', 0.35, 'Video thực: khung 24-37', 'Vệt chạy', 'geo.py'),
('Chỉ có điều, lúc bóng bị chạm, bàn chân anh, mới vừa rời mặt cỏ.', 'Nhấn', 0.6, 'Video thực: khung 38', 'Viền sáng ở chân De Sciglio', 'F2'),
('Quả bóng khi ấy, đang rơi gần năm mét mỗi giây. Chờ thêm một phần mười giây thôi, nó sẽ tụt xuống nửa mét, vừa đúng tầm đầu của một hậu vệ.', 'Nhẹ', 0.45, 'Mô phỏng', 'Thước dọc: 2,2 m xuống 1,7 m', 'geo.py'),
('Cho nên <en>Ronaldo</en>, không thắng bằng sức. Anh thắng, đúng một phần mười giây.', 'Nhấn', 0.8, 'Video thực', '0,1 giây', 'geo.py'),
]),
("3d1. Nghịch lý", "Ở trên không, vung một chân thì chuyện gì xảy ra?", [
("Nhưng lên tới đó rồi, rắc rối mới thật sự bắt đầu.", "Nhấn", .5, M+": người lơ lửng, nền tối", "", ""),
("Bạn thử cái này nhé. Ngồi lên một chiếc ghế xoay, nhấc hai chân khỏi sàn, rồi vung mạnh hai tay sang phải.", "Nhẹ", .4, M+": ghế xoay nhìn từ trên", "Mũi tên tay sang phải", "P1"),
("Chiếc ghế quay sang đâu?", "Lặng", 1.2, M+": dừng, chờ người xem đoán", "Nhạc tắt", ""),
("Sang trái.", "Nhấn", .5, M, "Mũi tên ghế sang trái", "P1"),
("Bạn không chạm vào đâu cả, nên cơ thể tự trả giá. Phần này quay sang phải, thì phần kia phải quay sang trái.", "Nhẹ", .35, M, "Hai mũi tên ngược chiều, dài bằng nhau", "P1"),
("Vật lý gọi đó là bảo toàn mô-men động lượng. Nói nôm na: khi lơ lửng, tổng lượng xoay của bạn đã chốt sổ. Chỉ được chia lại, không được xin thêm.", "Nhấn", .6, M, "Thanh 'lượng xoay' cố định, chia làm nhiều phần", "P1"),
("Giờ đặt <en>Ronaldo</en> vào đó. Nếu anh chỉ vung mỗi chân phải lên, thì phần còn lại của cơ thể sẽ bị kéo quay ngược lại.", "Dồn", .3, M+": hình nhân giữ yên chân trái", "Chân phải lên, thân bị kéo ngược", "P1 mô hình định tính"),
("Cú sút mềm đi. Người thì chệch khỏi quả bóng.", "Nhẹ", .5, M, "Bàn chân trượt bóng", "Minh họa"),
("Vậy lượng xoay cho chân phải, anh lấy ở đâu?", "Nhấn", .8, V+": hòa về khung hình lơ lửng", "", ""),
]),
("3d2. Chân trái", "Ai đã nhường lượng xoay cho chân phải?", [
("Tua ngược lại một chút. Trước khi anh rời mặt đất.", "Nhẹ", .4, V+": tua ngược", "", ""),
("Đây rồi. Chân trái.", "Nhấn", .9, V+": DỪNG HÌNH", "Khoảnh khắc mạnh nhất: nền tối hẳn, viền vàng vẽ quanh chân trái", "B1"),
("Nó vung lên trước. Lúc bàn chân phải còn đang đạp cỏ, chân trái đã vung cao tới ngang hông, kéo cả người ngửa ra sau.", "Nhẹ", .35, V+": tua chậm", "Vệt chuyển động của chân trái", "B1, F1 khung 45-54"),
("Tất cả lượng xoay của cú sút này, được vay từ mặt đất, trong đúng khoảnh khắc cuối cùng ấy.", "Nhấn", .6, M+": cùng góc máy", "Mũi tên lực từ mặt cỏ; thanh 'lượng xoay' đầy lên", "P1 B1"),
("Rồi mặt đất buông tay.", "Lặng", 1.1, M, "Mũi tên mặt đất tắt, thanh lượng xoay khóa lại", ""),
("Và lúc này, chân trái làm một việc tưởng như vô nghĩa. Đang đà đi lên, nó bỗng quật ngược xuống.", "Nhẹ", .4, V+": tua chậm", "Viền sáng bám chân trái đi xuống", "B1"),
("Nó xuống, để chân phải được lên.", "Nhấn", .8, M, "Hai mũi tên ngược chiều; phần xoay chảy từ trái sang phải", "B1 P1"),
("Như một chiếc kéo. Không lưỡi nào tự cắt được, nếu thiếu lưỡi kia.", "Nhẹ", .4, M, "Hai chân thành hai lưỡi kéo", "So sánh"),
("Năm hai nghìn không trăm lẻ tám, một nhà nghiên cứu ở <en>Canada</en>, gắn bốn mươi hai điểm phản quang lên người các cầu thủ, để đo chính động tác này.", "Nhẹ", .3, M+": hình nhân điểm sáng", "42 điểm bật sáng; ghi 'thí nghiệm trên 5 cầu thủ đại học, không phải Ronaldo'", "B1"),
("Kết quả: trước khi bật, hai đùi mở càng rộng, cú sút càng mạnh.", "Nhấn", .6, M, "Góc giữa hai đùi mở dần, kèm thanh lực định tính", "B1"),
("Cái chân không hề chạm bóng, lại góp phần quyết định bóng bay mạnh đến đâu. Bạn có thấy lạ không?", "Nhẹ", .7, V, "Chân trái sáng, quả bóng sáng", "B1"),
]),
("3e. Cú quất", "Làm sao chân phải tăng tốc kịp?", [
("Nhưng nhường thôi chưa đủ. Chân phải còn một mánh nữa. Nó không đi lên thẳng. Nó gập gối.", "Nhẹ", .4, V+": DỪNG HÌNH chân phải đang lên", "Viền sáng ở đùi và cẳng chân, góc gối (không ghi số)", "B1"),
("Vì sao phải gập? Thử cầm một cây gậy dài mà xoay cổ tay xem. Rồi cầm cây gậy ngắn một nửa.", "Nhẹ", .4, M+": gậy dài, gậy ngắn", "", "So sánh"),
("Càng gọn, càng dễ xoay.", "Nhấn", .5, M, "", "P1"),
("Theo mô hình của chúng tôi, gối gập vuông góc, thì chân dễ xoay hơn khoảng một phẩy sáu lần, so với khi duỗi thẳng.", "Nhẹ", .35, M, "'×1,6 - mô hình minh họa, không đo từ Ronaldo'", "Mô hình"),
("Và ngay trước khi chạm bóng, cẳng chân bung ra. Như phần ngọn của một sợi roi.", "Dồn", .3, V+": tua chậm rồi trả tốc độ thật", "Vệt sáng từ hông, tới gối, tới bàn chân", "B1"),
("Hông đi trước. Gối theo sau. Bàn chân tới cuối cùng, và nhanh nhất.", "Nhấn", .9, M, "Ba khớp sáng lần lượt đúng từng từ", "B1 B2"),
]),
("3f. Thời điểm", "Có lực rồi, sao trúng được bóng?", [
("Có lực rồi. Giờ tới phần khiến người ta mất ngủ: trúng.", "Nhẹ", .45, V+": bóng và bàn chân tiến lại gần nhau", "", ""),
("Giả sử bàn chân lao đi mười lăm mét mỗi giây. Chỉ sớm hay muộn, một phần trăm giây thôi...", "Nhẹ", .4, M+": bàn chân và quả bóng, phóng to", "'15 m/s - giả định'", "Mô hình"),
("Bàn chân đã lệch đi mười lăm xăng-ti-mét. Mà từ tâm quả bóng ra tới vỏ, chỉ có mười một.", "Nhấn", .7, M, "Hai thước 15 cm và 11 cm đặt cạnh nhau", "Mô hình L2"),
("Một phần trăm giây. Bạn chớp mắt còn lâu hơn thế nhiều.", "Nhẹ", .5, M, "", "Kiến thức phổ thông"),
("May thay, vật lý cũng để cho anh một khe cửa hẹp. Khi nhảy lên tới đỉnh, cơ thể gần như đứng lại.", "Nhẹ", .35, M+": đường đi của trọng tâm", "Điểm trọng tâm chạy chậm dần tới đỉnh", "Mô hình"),
("Trong khoảng một phần năm giây quanh đỉnh ấy, trọng tâm lên xuống chưa tới năm xăng-ti-mét.", "Nhấn", .5, M, "Dải 5 cm quanh đỉnh sáng lên", "Mô hình"),
("Ta cứ ngỡ anh treo mình trên không. Thật ra anh vẫn đang rơi. Chỉ là, chưa kịp rơi nhiều.", "Nhẹ", .5, V+": tua chậm đúng đỉnh", "", "Mô hình"),
("Và anh phải bật từ trước đó, khi quả bóng còn chưa tới. Tức là anh không sút vào quả bóng đang thấy. Anh sút vào nơi, nó sắp có mặt.", "Nhấn", .9, V+": lùi lại lúc bật nhảy", "Bóng thật và bóng mờ ở điểm hẹn; ghi 'vị trí trên khung hình'", "Suy luận; đối chiếu footage"),
("May mắn chăng? Có lẽ một phần. Chính anh kể đã thử kiểu này nhiều lần, và hỏng cũng nhiều.", "Nhẹ", .35, V, "", "J5"),
("Nhưng những tấm ảnh chụp buổi tập ngay hôm trước, cho thấy một động tác, gần như y hệt.", "Nhấn", .8, "Ảnh tập có giấy phép, hoặc hình vẽ minh họa", "Hai dáng người chồng lên nhau", "J6 J7"),
]),
("3g. Đường bóng", "Vì sao một cú sút không quá nhanh lại không cản nổi?", [
('Chạm rồi. Giờ, đo xem quả bóng đi nhanh cỡ nào.', 'Nhẹ', 0.4, 'Video thực: khung 38', '', ''),
('Từ mũi giày tới vạch vôi, chừng mười hai mét. Bóng đi hết, khoảng không phẩy sáu ba giây.', 'Nhẹ', 0.4, 'Video thực', 'Đường bóng, 12 m, 0,63 giây', 'geo.py'),
('Không phẩy sáu ba giây. Bạn chớp mắt hai lần, là đã lỡ mất bàn thắng rồi.', 'Nhẹ', 0.5, 'Mô phỏng', 'Hai lần chớp mắt trên thanh 0,63 giây', 'N6'),
('Lấy quãng đường, chia cho thời gian: trung bình chừng sáu mươi lăm ki-lô-mét một giờ.', 'Nhẹ', 0.5, 'Mô phỏng', '12 m chia 0,63 giây, dải 60-70 km/h', 'geo.py'),
('Bạn có thấy hụt hẫng không? Một quả phạt đền ở giải chuyên nghiệp, trung bình hơn chín mươi.', 'Nhẹ', 0.4, 'Mô phỏng', 'Hai thanh tốc độ cùng tỉ lệ', 'N3'),
('Siêu phẩm này, chậm hơn một quả phạt đền.', 'Nhấn', 1.0, 'Mô phỏng', '', ''),
('Vậy thứ làm nó khó cản, không nằm ở tốc độ. Hãy nhìn đường bóng.', 'Nhẹ', 0.4, 'Video thực', '', ''),
('Nó rời chân anh ở độ cao hơn hai mét, nhích lên thêm một chút. Rồi đột ngột, cắm xuống.', 'Dồn', 0.4, 'Video thực và mặt cắt đứng', 'Đường bay đo được', 'geo.py'),
('Nhanh hơn một vật rơi bình thường. Theo phép đo, cứ như trọng lực bỗng mạnh lên gấp rưỡi.', 'Nhấn', 0.5, 'Mô phỏng', 'Khoảng 14,6 so với 9,8 m/s2, ước tính', 'geo.py'),
('Nhiều khả năng, lúc quét qua, mu bàn chân đã kéo quả bóng xoáy về phía trước. Lần này, không khí không đỡ nữa. Nó đè xuống.', 'Nhẹ', 0.4, 'Mô phỏng', 'Bóng xoáy tới, mũi tên đè', 'N5, suy luận'),
('Hai lần chạm, hai kiểu xoáy. Quả tạt được nâng lên, để chờ anh. Cú sút bị dìm xuống, để trốn thủ môn.', 'Nhấn', 0.6, 'Mô phỏng', 'Hai quả bóng cạnh nhau', 'N5, geo.py'),
('Nếu chỉ có trọng lực, quả bóng sẽ tới vạch vôi cao hơn gần một mét, ngay dưới xà ngang.', 'Nhẹ', 0.4, 'Mô phỏng: mặt cắt khung thành', 'Bóng mờ ở khoảng 2,15 m', 'Mô hình'),
('Thay vào đó, nó chui vào ở độ cao chừng một mét hai, sát cột dọc.', 'Nhẹ', 0.4, 'Video thực: khung 53', 'Vòng tròn ở điểm bóng vào', 'geo.py'),
('Đúng chỗ <en>Buffon</en> vừa đứng, hai giây trước.', 'Nhấn', 0.9, 'Video thực: khung 0 và khung 53', 'Hai khung hình cạnh nhau', 'geo.py'),
]),
("3h. Người gác đền", "Vì sao Buffon đứng yên?", [
('<en>Gianluigi</en> <en>Buffon</en>. Bốn mươi tuổi, nhà vô địch thế giới. Vì sao một người như thế, lại đứng yên?', 'Nhẹ', 0.6, 'Video thực', '', 'N4'),
('Tua lại, từ lúc bóng còn ở chân <en>Carvajal</en>. <en>Buffon</en> đứng sát cột dọc, bên phía quả bóng. Quá đúng bài.', 'Nhẹ', 0.4, 'Video thực: khung 0', 'Vị trí Buffon', 'geo.py'),
('Bóng bay vào giữa, thì anh cũng lùi vào giữa, chừng ba mét. Vẫn đúng bài.', 'Nhẹ', 0.4, 'Video thực: khung 0-38', 'Vệt di chuyển', 'geo.py'),
('Chỉ có điều, khi ta đang dịch sang phía này, thì cả khối lượng cơ thể, cũng đang trôi theo phía này.', 'Nhẹ', 0.4, 'Mô phỏng: khung thành nhìn từ trên', 'Mũi tên quán tính', ''),
('Rồi cú móc bóng nổ ra. Và quả bóng quay lại, đúng nơi anh vừa bỏ đi.', 'Nhấn', 0.6, 'Mô phỏng', 'Đường bóng vào cột xa', 'geo.py'),
('Anh có bao nhiêu thời gian? Không phẩy sáu ba giây. Trừ đi chừng một phần tư giây, để mắt kịp thấy, và não kịp ra lệnh.', 'Nhẹ', 0.4, 'Mô phỏng', 'Thanh thời gian: 0,25 phản xạ', 'N3b'),
('Còn lại, chưa tới không phẩy bốn giây. Trong đó anh phải hãm người, đổi chiều, rồi vươn tới một điểm, cách mình hơn ba mét.', 'Nhẹ', 0.5, 'Mô phỏng', '0,38 giây, 3,3 m', 'geo.py'),
('Thử tính nhé. Cứ cho sải tay lấp được một nửa quãng ấy, thì cơ thể vẫn phải tăng tốc, mạnh hơn hai lần trọng lực.', 'Nhẹ', 0.4, 'Mô phỏng', '2 x 1,65 m / 0,38 giây bình phương = 23 m/s2, mô hình', 'Mô hình'),
('Đôi chân người, đạp trên mặt cỏ, khó mà làm nổi.', 'Nhấn', 0.6, 'Mô phỏng', '', ''),
('Mà đấy là khi anh biết trước bóng đi đâu. Còn đêm ấy, người sút quay lưng về phía anh. Không có ánh mắt nào, để mà đọc.', 'Nhẹ', 0.5, 'Video thực: khung 37', 'Ronaldo quay lưng về khung thành', 'F2'),
('Cho nên, đứng yên, không phải là buông xuôi.', 'Nhẹ', 0.4, 'Video thực: Buffon nhìn theo bóng', '', ''),
('Có những phép tính, một thủ môn từng trải giải xong bằng bản năng. Trước khi kịp nghĩ, đôi chân anh đã biết đáp số.', 'Nhẹ', 0.6, 'Video thực', '', ''),
('Sau này <en>Buffon</en> kể, anh hỏi <en>Ronaldo</en>: cậu bao nhiêu tuổi rồi? <en>Ronaldo</en> đáp: ba mươi ba tuổi mà thế, cũng đâu có tệ.', 'Nhẹ', 0.6, 'Video thực: ăn mừng', 'Lời kể lại của Buffon', 'N4b'),
]),
("3i. Cái giá", "Bay lên rồi, rơi xuống bằng gì?", [
('Bóng đã vào lưới. Nhưng còn một người, vẫn đang ở trên không.', 'Nhẹ', 0.5, 'Video thực: góc thấp khung 196', '', ''),
('Từ lúc rời cỏ, tới lúc bàn tay chạm đất, chừng không phẩy sáu giây. Ngắn hơn một nhịp tim, lúc bạn đang ngồi xem.', 'Nhẹ', 0.4, 'Video thực và nhịp tim vẽ', '0,6 giây', 'F2 khung 32-47, N6'),
('Trong ngần ấy thời gian: bật lên, quật chân trái, tung chân phải, trúng bóng, rồi còn phải lo chuyện rơi.', 'Dồn', 0.5, 'Video thực: tua chậm', 'Năm việc đánh dấu lần lượt', ''),
('Mà rơi ngửa, từ độ cao hơn một mét, thì không êm chút nào.', 'Nhẹ', 0.4, 'Video thực', '', 'Ước tính'),
('Theo mô hình rơi tự do, lưng anh lao xuống cỏ, với tốc độ khoảng mười bảy ki-lô-mét một giờ.', 'Nhẹ', 0.4, 'Mô phỏng', 'Rơi 1,1 m, 17 km/h, mô hình', 'Mô hình'),
('Giả sử cả tấm lưng đập xuống cùng một lúc, và dừng lại chỉ trong hai phần trăm giây. Lực dội lên, sẽ rất lớn.', 'Nhẹ', 0.4, 'Mô phỏng', 'Cột lực cao, giả định 0,02 giây', 'Mô hình'),
('Nhưng nhìn này. Bàn tay chạm trước. Rồi tới cánh tay. Rồi mới tới lưng.', 'Nhấn', 0.5, 'Video thực: khung 204-210', 'Ba điểm chạm sáng lần lượt', 'F2 khung 204-210'),
('Từ bàn tay đầu tiên, tới lúc cả người nằm xuống, chừng một phần bảy giây.', 'Nhẹ', 0.4, 'Video thực', '0,14 giây', 'F2 khung 47-50,5'),
('Cú dừng kéo dài gấp bảy, thì lực trung bình dội lên người, cũng nhỏ đi chừng bảy lần. Túi khí trên ô tô, cứu người bằng đúng mẹo ấy.', 'Nhẹ', 0.5, 'Mô phỏng', 'Hai cột: 0,02 và 0,14 giây', 'Mô hình'),
('Hóa ra bay lên, chỉ là một nửa của nghệ thuật. Nửa còn lại, là biết cách ngã.', 'Nhấn', 0.8, 'Video thực', '', ''),
]),
("3k. Hai phẩy một giây", "Ghép lại, trông như thế nào?", [
('Giờ, đặt tất cả lên một chiếc đồng hồ.', 'Nhẹ', 0.4, 'Video thực', 'Đồng hồ 0,0', ''),
('Không giây. <en>Carvajal</en> xúc bóng. Chú Ong Nhỏ, còn đứng ngay trước khung thành.', 'Nhẹ', 0.35, 'Video thực: khung 0', '0,0', 'F2'),
('Một giây. Anh đã chạy ngược ra gần bốn mét, lưng quay về phía đích.', 'Nhẹ', 0.35, 'Video thực: khung 25', '1,0', 'F2'),
('Một phẩy ba giây. Bàn chân cuối cùng rời cỏ. Từ đây, không vay thêm được gì từ mặt đất nữa.', 'Nhẹ', 0.35, 'Video thực: khung 32', '1,3', 'F2'),
('Một phẩy năm giây. Chân trái xuống. Chân phải lên. Chạm.', 'Nhấn', 0.5, 'Video thực: khung 38', '1,5', 'F2'),
('Hai phẩy một giây. Bóng qua vạch vôi. Bà Đầm Già, vừa bị một chú ong, đốt ngay tại nhà mình.', 'Nhấn', 0.7, 'Video thực: khung 54', '2,1', 'F2'),
('Và đây là lần đầu tiên trong sự nghiệp, anh ghi bàn bằng kiểu sút này. Ở tuổi ba mươi ba.', 'Nhẹ', 0.4, 'Video thực: ăn mừng', '', 'N4'),
('Hai phẩy một giây trên sân. Phía sau nó, là hơn hai mươi năm, kể từ hòn đảo <en>Madeira</en>.', 'Nhấn', 0.8, 'Video thực', '', 'N1'),
]),
("4. Kết", "Trả lời câu hỏi ở hook", [
("Giờ, trở lại câu hỏi ban đầu. Lơ lửng giữa trời, anh đạp vào đâu?", "Nhẹ", .7, V+": khung hình bằng chứng ở phần 2 mở ra", "", ""),
("Anh đạp vào chính mình.", "Nhấn", 1.2, V, "Nhạc tắt; viền sáng nối hai chân", "Kết luận"),
("Mặt đất cho anh lượng xoay. Chân trái giữ hộ, rồi nhường lại. Gối gập cho nhanh, cẳng chân bung cho mạnh.", "Dồn", .4, V+": tua chậm từng bước", "Bốn điểm sáng lần lượt", "B1 P1"),
("Nói cho công bằng: chúng tôi không đo được cơ thể anh trong đêm đó. Các con số ở đây là ước tính và mô hình. Nhưng nguyên lý, thì không cơ thể nào thoát được.", "Nhẹ", .5, V, "Ghi chú nguồn và giả định", ""),
("Xem lại nhé. Lần này, hãy nhìn chân trái.", "Nhấn", .5, V, "Chỉ chân trái có viền sáng", ""),
("...", "Lặng", 6.0, V+": chiếu trọn bàn thắng, tiếng sân, không lời", "Viền mờ dần rồi biến mất trước khi chạm bóng", ""),
("<en>Buffon</en> đứng chôn chân. Còn khán đài <en>Juventus</en>, những người vừa thủng lưới, thì vỗ tay.", "Nhẹ", .9, V, "", "J1 J2 J4"),
]),
("5. Liên hệ", "Nguyên lý này còn ở đâu quanh ta?", [
("Nguyên lý ấy không chỉ ở sân cỏ. Một con mèo ngã ngửa từ trên cao, cũng chẳng có gì để bám.", "Nhẹ", .35, M+": mèo rơi", "", "P1"),
("Vậy mà nó vẫn lật được người lại. Nửa trước xoay một chiều, nửa sau xoay chiều kia, rồi đáp xuống bằng bốn chân.", "Nhẹ", .45, M, "Hai mũi tên ngược chiều ở hai nửa thân", "P1"),
("Hóa ra khi không còn gì để tựa, ta vẫn còn một điểm tựa cuối cùng. Là chính mình.", "Nhấn", .8, V+": bóng dáng lơ lửng, không chú thích", "Lặp lại khung hình ở hook", ""),
("Chỉ có điều, muốn một phần của mình vươn lên, thì một phần khác, phải chịu lùi xuống.", "Nhấn", 1.2, V, "Chân trái hạ xuống", ""),
("Còn bạn, lần đầu xem bàn thắng này, bạn có để ý tới chân trái không? Kể tôi nghe ở phần bình luận nhé.", "Nhẹ", .4, V, "", ""),
("Và nếu bạn có một bàn thắng muốn được giải mã, hãy gọi tên nó. Hẹn gặp lại.", "Nhẹ", 1.0, "Màn kết kênh", "", ""),
]),
]
NEW = {'2b.': 'NV', '3a.': 'QT', '3c.': 'TD', '3c2.': 'KH', '3g.': 'DB', '3h.': 'GD', '3i.': 'CG', '3k.': 'DH'}  # phần thêm sau có tiền tố riêng, để mã SC và giọng đã duyệt không đổi
RATE = 4.32  # âm tiết/giây ở tốc độ gốc, đo từ đoạn đọc thử Trúc Ly
lines, md, txt, t, n = [], [], [], 0.0, 7  # mã SC008 trở đi giữ nguyên khi hook thay đổi; hook dùng mã HK
mmss = lambda x: f"{int(x)//60}:{int(x)%60:02d}"
for part, q, rows in S:
    body, start = [], t
    for speech, beat, pause, vis, ev, src in rows:
        text = re.sub(r"</?en>", "", speech)
        pre = NEW.get(part.split()[0]) or ("HK" if part.startswith("1.") else ""); n += not pre; i = f"{pre}{len(body)+1:02d}" if pre else f"SC{n:03d}"; silent = text == "..."
        syl = 0 if silent else len(re.findall(r"[^\W\d_]+", text))
        t += syl / (RATE * BASE * TEMPO[beat]) + pause
        lines.append(dict(id=i, part=part, narration="" if silent else text, speech="" if silent else speech, beat=beat, tempo=round(BASE*TEMPO[beat], 3), pauseAfter=pause, visual=vis, evidence=ev, source=src, syllables=syl))
        body.append(f"| {i} | {'*(không lời, tiếng sân)*' if silent else text} | {beat} | {vis} | {ev} | {src} |")
        if not silent: txt.append(speech)
    txt.append("")
    md.append(f"## {part} ({mmss(start)}-{mmss(t)})\n\n*Câu hỏi đang mở: {q}*\n\n| Mã | Lời đọc | Nhịp | Hình | Chú thích, bằng chứng | Nguồn |\n|---|---|---|---|---|---|\n" + "\n".join(body))
syl = sum(l["syllables"] for l in lines)
head = f"""# Kịch bản: Anh đạp vào đâu?

Bàn thắng của Cristiano Ronaldo vào lưới Juventus, 3/4/2018. Giọng Trúc Ly, tốc độ chung {BASE}.

- **Thời lượng ước tính:** {mmss(t)} ({syl} âm tiết, {len(lines)} dòng). Đo lại sau khi có giọng đọc.
- **Câu hỏi:** Không có điểm tựa, sao vẫn tung được cú sút mạnh?
- **Trả lời:** Mặt đất cho lượng xoay trước khi rời cỏ; trên không, chân trái quật xuống để nhường nó cho chân phải.
- **Nhịp:** Nhẹ, Dồn, Nhấn, Lặng theo `docs/dinh-huong.md`.
- **Mã nguồn:** xem `research/source-ledger.csv`. File này được sinh từ `build-script.py`, hãy sửa ở đó.
"""
(D/"lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1)+"\n", "utf8")
(D/"voiceover.md").write_text(head+"\n"+"\n\n".join(md)+"\n", "utf8")
(D/"voiceover.txt").write_text("\n".join(txt).strip()+"\n", "utf8")
print(mmss(t), syl, "âm tiết", len(lines), "dòng", {b: sum(l["beat"]==b for l in lines) for b in TEMPO})
