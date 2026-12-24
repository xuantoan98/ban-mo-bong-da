"""Nguồn duy nhất của lời dẫn. Sinh lines.json (cho giọng đọc và dựng hình), voiceover.md, voiceover.txt.
Từ và tên nước ngoài trong lời đọc bọc <en>...</en> để VieNeu đọc theo âm tiếng Anh; chữ sạch nằm ở narration, bản có thẻ ở speech.
Chạy: python3 jobs/luka-modric-sut-xa-argentina-2018/script/build-script.py"""
import json, re
from pathlib import Path
D = Path(__file__).resolve().parent
TEMPO = {"Nhẹ": 1.0, "Dồn": 1.05, "Nhấn": 0.92, "Lặng": 0.92}
BASE = 1.25
V, M = "Video thực", "Mô phỏng"
# (tên phần, câu hỏi đang mở, [(lời, nhịp, nghỉ sau, hình, chú thích/bằng chứng, nguồn)])
S = [
("1. Hook", "Tay thủ môn đã tới nơi, vì sao bóng vẫn vào lưới?", [
("<en>Modric</en>! Nhạc trưởng, ra tay rồi!", "Nhấn", 1.5, "mẫu hook người dùng chọn", "MODRIĆ! NHẠC TRƯỞNG RA TAY RỒI!", "V1"),
("Hãy nhìn pha bóng này, và cảm nhận.", "Nhẹ", .15, "góc rộng 40-60", "", "V1"),
("...", "Lặng", 8.2, "trọn bàn thắng, bóng vào lưới, ăn mừng", "", "V1"),
("Khoan. Tua lại. Dừng ở đây.", "Lặng", .6, "tua ngược tới khung 551", "", "V1"),
("Nhìn bàn tay này mà xem. Thủ môn đã bay người. Găng tay đã vươn tới tận quả bóng. Rồi còn đi quá, ra sát cột dọc.", "Nhẹ", .7, "khung 551-563, găng tay", "TAY ĐÃ TỚI NƠI", "V1"),
("Tay đã tới nơi. Vậy vì sao, bóng vẫn vào lưới?", "Nhấn", 1.0, "khung 552", "VÌ SAO VẪN VÀO?", ""),
("Nhạc trưởng ra tay ư? Đúng vậy. Chỉ có điều, phần hay nhất của bản nhạc này, lại là lúc anh để nó im lặng.", "Nhấn", .6, "góc rộng 66, bóng nằm im", "LÚC IM LẶNG?", ""),
("Hãy cùng Giải Phẫu Bàn Thắng, đưa siêu phẩm này lên bàn mổ nhé.", "Nhẹ", .5, "tấm ảnh trên bàn mổ", "Tên kênh", ""),
]),
("2. Lời dẫn", "Khoảng lặng nằm ở đâu?", [
("Nước Nga, tháng sáu năm hai nghìn không trăm mười tám. <en>Argentina</en> của <en>Messi</en>, gặp <en>Croatia</en>.", "Nhẹ", .5, "góc rộng 0-30", "NIZHNY NOVGOROD, 21/06/2018", "S3"),
("Phút năm mươi ba, thủ môn <en>Willy Caballero</en> chuyền hỏng một quả bóng, ngay trước khung thành mình. Không một.", "Nhấn", .5, "Caballero góc sau 436", "Phút 53: 0-1", "S2"),
("Nên từ phút ấy, anh mang một món nợ. Và đôi găng tay này, đang rất muốn trả.", "Nhẹ", .6, "găng tay 444", "WILLY CABALLERO", "S2"),
("Còn người mặc áo số mười bên kia, ba mươi hai tuổi, là đội trưởng <en>Croatia</en>. <en>Luka Modric</en>.", "Nhẹ", .5, "góc sau 444", "LUKA MODRIĆ, 32 TUỔI", "S3"),
("Đồng đội gọi anh là, <en>Maestro</en>. Nhạc trưởng.", "Nhấn", .7, "góc sau 452", "MAESTRO", "S6"),
("Nhạc trưởng thì không chơi nhạc cụ nào cả. Việc của ông ấy, là quyết định khi nào mọi người vào nhịp. Và khi nào, tất cả phải im.", "Nhẹ", .6, "cây đũa chỉ huy vẽ nét, khuông nhạc", "KHI NÀO VÀO, KHI NÀO IM", ""),
("Phút tám mươi. Vẫn không một. Bóng tới chân anh, từ <en>Marcelo Brozovic</en>.", "Nhẹ", .5, "góc rộng 0-44", "PHÚT 80, 0-1", "S1 S4"),
("Bạn thử giữ giúp tôi một câu đố. Trong bản nhạc dài ba giây này, có một dấu lặng. Bạn nghĩ, nó nằm ở đâu?", "Nhấn", 1.0, "góc rộng 20-48", "DẤU LẶNG Ở ĐÂU?", ""),
]),
("3a. Ba giây", "Dấu lặng nằm ở đâu?", [
("Trước hết, phải biết đây là đâu, và là lúc nào. Chúng tôi lấy những vạch vôi trên sân, vốn có kích thước theo luật, rồi tính ngược ra chỗ đặt máy quay.", "Nhẹ", .5, "lưới đo hiện trên sân", "ĐO TỪ VẠCH SÂN", "M1"),
("Nhờ vậy, mỗi khung hình trở thành một cây thước. Số nào đo từ hình thì cũng chỉ gần đúng, nên tôi sẽ nói chừng, và gần.", "Nhẹ", .5, "thước trên sân", "Đo từ hình, có thể lệch", "M1"),
("Nhìn quả bóng. Nó đang lăn ngang trước vòng cấm, chừng ba mét mỗi giây. Nhanh hơn người đi bộ một chút, thế thôi.", "Nhẹ", .5, "khung 8-40, vệt bóng", "chừng 3 m/s", "M1"),
("Rồi <en>Modric</en> bước tới, đặt chân cạnh bóng. Và ở đây.", "Dồn", .4, "khung 40-48", "", "V1"),
("Nó dừng lại.", "Lặng", 1.3, "khung 48, vòng tròn quanh bóng", "BÓNG DỪNG", "V1"),
("Cách khung thành, chừng hai mươi lăm mét. Trước mặt là mấy chiếc áo sọc trắng xanh. Người gần nhất, cách anh chưa tới ba mét.", "Nhẹ", .5, "khung 51, thước tới Otamendi", "25 m tới khung thành, dưới 3 m tới Otamendi", "M1"),
("Trong bóng đá, đứng im trước mặt hậu vệ, nghe như một lỗi. Vậy mà quả bóng này, nằm yên một chỗ, suốt một phẩy một giây.", "Nhấn", .9, "đồng hồ 1,1 s, khung 48-81", "1,1 giây", "M1"),
("Một phẩy một giây. Ít, hay nhiều?", "Nhấn", 1.1, "đồng hồ đứng", "ÍT HAY NHIỀU?", ""),
("Thả một quả bóng từ nóc ngôi nhà hai tầng, thì đúng ngần ấy thời gian, nó chạm đất.", "Nhẹ", .5, "vẽ nhà hai tầng, bóng rơi 5,9 m", "½gt² = 5,9 m", "P1"),
("Với người đang chạy đua, thế là lâu. Còn với một hậu vệ đang đợi bạn ra tay, thì đó là một khoảng lặng, dài đến khó chịu.", "Nhẹ", .5, "Otamendi 60-78", "", "V1"),
("Vậy là ta tìm ra dấu lặng rồi. Nhưng nó để làm gì?", "Nhấn", .8, "khuông nhạc, dấu lặng", "DẤU LẶNG: 1,1 GIÂY", ""),
]),
("3b. Dấu lặng", "Bóng nằm im thì ai đang di chuyển?", [
("Người đứng trước mặt anh, là <en>Nicolas Otamendi</en>. Áo số mười bảy.", "Nhẹ", .5, "khung 51-57, Otamendi", "OTAMENDI, SỐ 17", "V1"),
("Anh ấy làm rất đúng bài. Hạ người thấp, hai chân mở, mắt dán xuống quả bóng.", "Nhẹ", .5, "khung 66, Otamendi", "", "V1"),
("Quả bóng đang lăn, thì có hướng. Nhìn hướng ấy, là đoán được một nửa câu chuyện.", "Nhẹ", .4, "mũi tên theo bóng khung 24-36", "ĐANG LĂN: CÓ HƯỚNG", ""),
("Còn quả bóng nằm im thì sao? Nó không nói gì cả. Nó có thể đi sang trái, sang phải, hay đi thẳng vào giữa hai chân bạn.", "Nhấn", .5, "bóng đứng, mũi tên tỏa quanh", "ĐỨNG IM: MỌI HƯỚNG", ""),
("Nên người ta đành đọc thứ còn lại. Đọc, thân người.", "Nhấn", .7, "khung 57, Modrić", "ĐỌC THÂN NGƯỜI", "S10"),
("Và đây là chỗ, mà lần đầu xem, chắc ai cũng bỏ lỡ.", "Nhấn", .8, "khung 57", "", ""),
("Nhìn xuống chân <en>Modric</en>. Bóng không nhúc nhích. Nhưng anh thì, đang bước vòng quanh nó.", "Nhẹ", .6, "khung 51-72, chân Modrić", "NGƯỜI ĐI, BÓNG Ở LẠI", "V1"),
("Từ phía bên phải quả bóng, anh lách dần sang bên trái. Chừng một mét.", "Nhẹ", .5, "nhìn từ trên, Modrić dịch 1 m", "chừng 1 m", "M1"),
("Giờ thì nhìn sang <en>Otamendi</en>.", "Dồn", .9, "khung 51-81, Otamendi", "", "V1"),
("Anh ấy, đi theo.", "Lặng", 1.1, "vệt chân Otamendi trên cỏ", "", "M1"),
("Không phải một bước. Trong lúc quả bóng nằm im, hậu vệ này đã trượt ngang, một phẩy ba mét.", "Nhấn", .8, "thước 1,3 m trên cỏ", "1,3 m", "M1"),
("Bạn đã bao giờ gặp một người đi ngược chiều, trong hành lang hẹp chưa? Bạn né sang trái, họ cũng né sang bên ấy. Hai người cứ thế, chắn nhau.", "Nhẹ", .5, "hai người trong hành lang nhìn từ trên", "", ""),
("Chẳng ai định làm thế cả. Mắt thấy thân người nghiêng, là chân tự đi theo.", "Nhẹ", .5, "hành lang", "", "S10"),
("<en>Otamendi</en> vừa bước vào đúng cái hành lang ấy. Chỉ có điều, người đối diện, sắp rẽ sang phía bên kia.", "Nhẹ", .6, "khung 78-81", "", ""),
("Anh có cố tình dụ hậu vệ không? Tôi không biết. Cái đó, chỉ mình anh biết. Nhưng cái giá, thì đo được: một phẩy ba mét, về sai phía.", "Nhấn", .8, "nhìn từ trên, 1,3 m màu đỏ cam", "1,3 M, SAI PHÍA", "M1"),
("Giữ con số ấy nhé. Lát nữa, sẽ có người cần tới nó.", "Nhẹ", .7, "số 1,3 thu vào góc", "", ""),
]),
("3c. Vào nhịp", "Otamendi mất bao nhiêu để quay lại?", [
("Rồi nhạc trưởng, hạ đũa.", "Lặng", 1.0, "khung 81-84", "", ""),
("Một cú đẩy bóng bằng chân phải. Không sang trái, nơi cả hai vừa nghiêng về. Mà là, sang phải.", "Dồn", .6, "khung 84-96", "SANG PHẢI", "V1"),
("Từ lúc đẩy, tới lúc sút, bóng đi ngang bốn mét. Mất gần một giây.", "Nhẹ", .6, "vệt bóng 84-113", "4 m, 0,96 giây", "M1"),
("Nghe thì chậm, đúng không? Bốn mét một giây, thì chạy bộ buổi sáng cũng kịp.", "Nhẹ", .5, "vệt bóng", "", ""),
("Nhưng nó không đi đều. Lúc vừa rời chân, bóng lăn hơn sáu mét mỗi giây. Rồi cỏ hãm nó lại, còn chừng ba.", "Nhẹ", .5, "đồ thị tốc độ bóng", "6 → 3 m/s", "M1"),
("Nhanh ở đầu, để thoát khỏi hậu vệ. Chậm ở cuối, để vừa đúng chân sút.", "Nhấn", .7, "khung 88, 110", "NHANH ĐỂ THOÁT, CHẬM ĐỂ SÚT", ""),
("Bây giờ, hãy đếm riêng nửa giây đầu tiên. Quả bóng, đi được hai mét rưỡi.", "Nhẹ", .7, "khung 84-98, bóng 2,5 m", "BÓNG: 2,5 m", "M1"),
("Còn <en>Otamendi</en>, sang được bao nhiêu?", "Nhấn", 1.2, "khung 98, dấu hỏi", "OTAMENDI: ?", ""),
("Hai mươi lăm xăng ti mét. Hơn một gang tay.", "Nhấn", .9, "thước 0,25 m", "0,25 m", "M1"),
("Một trong những trung vệ dày dạn nhất của <en>Argentina</en>, sao lại chậm thế?", "Nhẹ", .5, "khung 90-98", "", ""),
("Anh ấy không chậm. Anh ấy đang trả nợ.", "Nhấn", .8, "khung 93", "TRẢ NỢ", ""),
("Khoản thứ nhất, là phản xạ. Mắt thấy, đầu hiểu, rồi chân mới nhận lệnh. Người nhanh nhẹn, cũng mất chừng một phần tư giây.", "Nhẹ", .5, "thanh nợ: phản xạ 0,25 s", "PHẢN XẠ: chừng 0,25 s (giả định)", "P2"),
("Khoản thứ hai, là đà. Thân người vừa trôi sang trái, thì không thể đi sang phải ngay được. Phải hãm lại, đã.", "Nhẹ", .5, "thanh nợ: hãm đà", "HÃM ĐÀ", "P2"),
("Giống hệt lúc bạn lùi xe, rồi muốn tiến. Giữa lùi và tiến, luôn có một khoảnh khắc, chiếc xe phải đứng im.", "Nhẹ", .6, "xe lùi, dừng, tiến", "LÙI, DỪNG, TIẾN", ""),
("Khoảnh khắc ấy, chính là khoản lãi, của một phẩy ba mét khi nãy.", "Nhấn", .8, "1,3 m quay lại", "", ""),
("Rồi anh bật đi thật. Trong một phần ba giây tiếp theo, anh băng qua hơn hai mét. Nhanh lắm.", "Dồn", .5, "khung 100-110, vệt Otamendi", "hơn 2 m trong 0,34 s", "M1"),
("Nhưng nửa giây trước, thì không đòi lại được.", "Nhấn", .8, "khung 104", "", ""),
("Lúc giằng co, hai người cách nhau hai mét tư. Nửa giây sau, khoảng cách ấy, là ba mét sáu.", "Nhẹ", .6, "thước 81 và 100", "2,4 m → 3,6 m", "M1"),
("Thêm một mét hai. Một quả bóng cần bao nhiêu chỗ để sút? Chỉ cần, ngần ấy.", "Nhấn", .8, "khung 100-104", "+1,2 m", ""),
]),
("3d. Đổi chỗ để làm gì", "Dạt ra thì góc sút có rộng hơn không?", [
("Bạn có thể nghĩ, anh dạt sang bên để khung thành mở rộng ra. Tôi cũng từng nghĩ vậy.", "Nhẹ", .5, "nhìn từ trên, nón góc sút", "", ""),
("Nên chúng tôi đo. Từ chỗ quả bóng nằm im, khung thành rộng mười sáu phẩy sáu độ.", "Nhẹ", .5, "góc ở khung 81", "16,6 độ", "M1"),
("Từ chỗ anh sút, là mười bảy độ.", "Nhấn", .9, "góc ở khung 113", "17,0 độ", "M1"),
("Đi bốn mét, để được thêm, chưa tới nửa độ.", "Nhấn", .8, "hai nón chồng nhau", "+0,4 độ", "M1"),
("Vậy là khung thành không hề to ra. Thứ to ra, là khoảng trống trước mũi giày.", "Nhẹ", .6, "khoảng cách Otamendi", "KHOẢNG TRỐNG", ""),
("Mà khoảng trống ấy, quy ra được thời gian. Từ lúc chân phải rời cỏ để vung, tới lúc chạm bóng, mất chừng ba phần mười giây.", "Nhẹ", .5, "khung 104-113, chân vung", "VUNG CHÂN: chừng 0,3 s", "M1"),
("Ba phần mười giây ấy, là lúc người sút yếu nhất. Một chân trên không, mắt nhìn bóng, không đổi ý được nữa.", "Nhẹ", .5, "khung 110, 460", "", "V1"),
("Nếu hậu vệ đứng cách hai mét tư, đang đúng nhịp, thì chừng ấy là đủ để lao tới. Còn từ ba mét sáu, vừa quay lại đà. Thì không.", "Nhấn", .8, "so sánh hai trường hợp", "2,4 m: kịp · 3,6 m: không kịp", ""),
]),
("3e. Cú sút", "Chân cản cách bóng bao xa?", [
("Chân trái cắm xuống. Bóng vẫn còn đang lăn.", "Dồn", .5, "khung 108-112", "", "V1"),
("Và anh sút.", "Lặng", 1.0, "khung 470, quay chậm", "", "V1"),
("Bàn chân chạm bóng chừng một phần trăm giây. Trong khoảnh khắc ấy, quả bóng từ chỗ lăn lững thững, vọt lên chừng một trăm mười cây số một giờ.", "Nhẹ", .6, "góc sau 466-474", "chừng 110 km/h, chạm 0,009 s (ước tính)", "M1 S8"),
("Quả bóng chưa tới nửa ký. Nhưng để làm được thế, bàn chân phải ép lên nó, một lực trung bình cỡ một trăm năm mươi ký.", "Nhẹ", .6, "cái cân đè lên bóng", "chừng 1 500 N, bằng sức nặng 150 kg (ước tính)", "P3"),
("Cùng lúc đó, <en>Otamendi</en> tung chân ra.", "Dồn", .5, "góc sau 474-478, chân Otamendi", "", "V1"),
("Bạn thấy chiếc giày trắng này không? Ở góc máy sau lưng, trông nó như sắp chạm được bóng.", "Nhẹ", .8, "khung 478-480", "GẦN CHẠM?", "V1"),
("Từ lúc bóng rời chân, tới lúc nó đi ngang qua chiếc giày ấy, là không phẩy không chín giây.", "Nhẹ", .6, "đồng hồ 0,09", "0,09 giây", "M1"),
("Không phẩy không chín giây, thì làm được gì? Một cái chớp mắt, còn chưa kịp khép.", "Nhấn", .8, "mi mắt vẽ nét", "CHƯA HẾT MỘT CÁI CHỚP MẮT", ""),
("Nên <en>Otamendi</en> không hề phản xạ. Anh ấy đoán. Tung chân ra trước, vào chỗ anh tin là bóng sẽ tới.", "Nhẹ", .5, "khung 114-116", "ĐOÁN", ""),
("Và anh đoán không tồi. Chỉ thiếu, chừng một mét.", "Nhấn", 1.0, "thước giày tới bóng", "thiếu chừng 1 m (ước tính)", "M1"),
("Một mét. Bạn nhớ con số tôi nhờ giữ hộ chứ?", "Nhấn", 1.1, "số 1,3 quay lại", "", ""),
("Một phẩy ba.", "Lặng", 1.0, "1,3 và 1 đặt cạnh nhau", "1,3 m > 1 m", ""),
("Trong lúc quả bóng nằm im, <en>Otamendi</en> đã bị dắt đi một phẩy ba mét. Trả lại cho anh ấy quãng đó thôi, thì chiếc giày trắng này, có lẽ đã chặn được cú sút.", "Nhẹ", .6, "thử lại: Otamendi dịch 1,3 m", "GIẢ SỬ", "M1"),
("Có lẽ thôi nhé. Tôi không dám chắc. Nhưng cái dấu lặng ấy, rõ ràng không hề im lặng.", "Nhấn", .8, "khuông nhạc", "", ""),
]),
("3f. Đường bay", "Còn hai người nữa đứng chắn", [
("Bóng đã qua <en>Otamendi</en>. Nhưng trước mặt nó, vẫn còn người.", "Dồn", .5, "góc rộng 116", "", "V1"),
("<en>Tagliafico</en>, áo số ba. Rồi tới <en>Mario Mandzukic</en>, đồng đội của anh, đứng lù lù ngay sau đó.", "Nhẹ", .5, "khung 117-121, hai người", "TAGLIAFICO, MANDŽUKIĆ", "V1"),
("Hai cái cột sống, dựng giữa <en>Modric</en> và khung thành. Sút thẳng vào góc ấy, có được không?", "Nhẹ", .6, "nhìn từ trên, đường thẳng", "", ""),
("Chúng tôi thử trong mô hình. Cùng điểm rơi, cùng tốc độ, nhưng bỏ hết xoáy.", "Dồn", .5, "mô hình đường thẳng", "MÔ HÌNH", "M1"),
("Quả bóng sẽ đi sát người <en>Tagliafico</en>. Cách anh ấy, chưa tới nửa mét. Chỉ cần giơ chân ra, là chạm.", "Nhẹ", .6, "đường thẳng qua Tagliafico", "0,4 m", "M1"),
("Còn đường bóng thật, đi cách anh ấy hơn một mét. Cách <en>Mandzukic</en>, hai mét.", "Nhấn", .8, "đường thật", "1 m và 2 m", "M1"),
("Nó đi vòng.", "Lặng", .9, "đường cong hiện ra", "ĐI VÒNG", ""),
("Anh sút bằng lòng trong bàn chân phải, hơi miết sang một bên. Nên quả bóng vừa bay, vừa xoay.", "Nhẹ", .5, "góc sau 470-484", "LÒNG TRONG, CHÂN PHẢI", "V1"),
("Bóng xoay, thì hất không khí lệch sang một phía. Và không khí, đẩy ngược nó về phía kia.", "Nhẹ", .5, "bóng xoay, luồng khí", "", ""),
("Đẩy mạnh cỡ nào? Theo mô hình của chúng tôi, lúc vừa rời chân, xấp xỉ, chính trọng lượng quả bóng.", "Nhấn", .7, "hai mũi tên bằng nhau", "LỰC NGANG ≈ TRỌNG LƯỢNG (mô hình)", "M1"),
("Tức là, trái đất kéo nó xuống bao nhiêu, thì không khí kéo nó sang ngang, gần bấy nhiêu.", "Nhẹ", .6, "hai mũi tên", "", ""),
("Kết quả, là một đường cong rộng chừng ba mét. Bóng đi ra ngoài đường kéo thẳng từ cột dọc, rồi mới vòng trở lại.", "Nhẹ", .6, "đường cong nhìn từ trên", "cong chừng 3 m", "M1"),
("Nếu không có xoáy, cú sút ấy ra ngoài, hơn hai mét. Bạn cứ nhớ điều này, vì có một người, cũng đang nhìn nó như bạn.", "Nhẹ", .7, "đường không xoáy ra ngoài cột", "KHÔNG XOÁY: RA NGOÀI hơn 2 m", "M1"),
]),
("3g. Caballero", "Vì sao tay tới nơi mà vẫn trễ?", [
("<en>Willy Caballero</en>. Giờ thì tới lượt anh ấy.", "Nhấn", .7, "góc sau 436-452, Caballero", "CABALLERO", "V1"),
("Trước hết, phải công bằng. Lúc <en>Modric</en> sút, anh đứng ở đâu?", "Nhẹ", .5, "khung 112, vị trí", "", ""),
("Kẻ hai đường, từ quả bóng tới hai cột dọc. Chia đôi góc ấy ra. Chỗ tốt nhất cho thủ môn, là ngay trên đường ở giữa.", "Nhẹ", .5, "nhìn từ trên, đường phân giác", "ĐƯỜNG CHIA ĐÔI", "M1"),
("Và anh ấy, đang đứng gần như đúng trên đường đó.", "Nhấn", .8, "chấm thủ môn trên đường", "ĐỨNG ĐÚNG CHỖ", "M1"),
("Món nợ đầu trận, không hề làm anh ấy đứng sai. Vậy anh ấy thiếu gì?", "Nhẹ", .7, "Caballero 112", "THIẾU GÌ?", ""),
("Thiếu thời gian. Bóng bay tới vạch vôi mất không phẩy chín hai giây. Nhưng tay anh ấy ở phía trước vạch, nên tới ngang tay, chỉ còn không phẩy tám ba.", "Nhẹ", .7, "đồng hồ 0,92 và 0,83", "0,92 s tới vạch · 0,83 s tới ngang tay", "M1"),
("Không phẩy tám ba giây. Ít, hay nhiều?", "Nhấn", 1.1, "đồng hồ", "ÍT HAY NHIỀU?", ""),
("Bạn đánh rơi chiếc điện thoại từ trần nhà. Ngần ấy giây sau, nó chạm sàn.", "Nhẹ", .5, "điện thoại rơi 3,4 m", "½gt² = 3,4 m", "P1"),
("Từng ấy thời gian, để làm hết những việc này. Nhìn ra bóng. Đoán hướng. Bước một bước. Đạp đất. Và bay, gần ba mét.", "Dồn", .7, "danh sách việc chạy", "GẦN 3 M", "M1"),
("Người ta từng đo chuyện này trong phòng thí nghiệm. Mười thủ môn giỏi, một quả bóng treo sẵn, đèn sáng lên thì bay.", "Nhẹ", .5, "phòng thí nghiệm vẽ nét", "Ibrahim và cộng sự, 2019", "S7"),
("Bóng treo thấp, nhanh nhất, trung bình không phẩy chín bảy giây. Treo cao, thì hơn một giây.", "Nhẹ", .6, "hai thanh 0,97 và 1,05", "0,97 s · 1,05 s", "S7"),
("Bài đo ấy không giống hệt tình huống này. Nhưng nó cho ta một cái thước: một cú bay người, cần cỡ một giây.", "Nhẹ", .5, "thanh 1 giây và 0,83", "CẦN CỠ 1 s · CÓ 0,83 s", "S7"),
("Mà không phẩy tám ba giây kia, anh ấy còn không được dùng trọn.", "Nhấn", .8, "thanh 0,83", "", ""),
("Khi bóng rời chân, giữa nó và mắt anh ấy, là đôi chân <en>Tagliafico</en>. Đồng đội của chính anh ấy.", "Nhẹ", .6, "đường ngắm khung 114", "BỊ CHE", "M1"),
("Theo mô hình đường ngắm của chúng tôi, thì chưa tới một phần mười giây. Rồi bóng ló ra.", "Nhẹ", .6, "đường ngắm 0-0,08 s", "chừng 0,08 s (mô hình)", "M1"),
("Lúc ló ra, nó đang bay về đâu? Bạn còn nhớ chứ. Ra ngoài.", "Nhấn", .9, "bóng ngoài đường cột", "RA NGOÀI?", "M1"),
("Chúng tôi không biết anh ấy nghĩ gì. Chỉ thấy trên hình, phải chừng bốn phần mười giây sau cú sút, anh ấy mới bắt đầu đổ người sang.", "Nhẹ", .7, "khung 118-130, chân Caballero", "0,4 s MỚI BẮT ĐẦU ĐỔ NGƯỜI", "V1"),
("Mất gần một nửa rồi. Phần còn lại, bàn tay phải đi gần ba mét, trong hơn bốn phần mười giây.", "Dồn", .6, "thanh thời gian còn lại", "còn 0,43 s", "M1"),
("Và anh ấy đi được. Bạn nhìn đi. Người duỗi thẳng, tay trái vươn hết cỡ, về đúng góc ấy.", "Nhẹ", .9, "khung 134-142 chậm", "", "V1"),
("Đây là khoảnh khắc, mà chúng ta đã dừng hình lúc đầu.", "Nhẹ", .7, "góc sau 545", "", "V1"),
("Nhìn thật kỹ nhé. Găng tay đang ở phía trước quả bóng, hay phía sau?", "Nhấn", 1.4, "khung 549, phóng to", "TRƯỚC HAY SAU?", ""),
("Phía trước. Găng tay che mất một phần quả bóng.", "Nhấn", .9, "khung 550-551", "GĂNG CHE BÓNG", "V1"),
("Mà máy quay thì đang nhìn từ phía sau lưng người sút. Nghĩa là, quả bóng, đã ở xa hơn bàn tay.", "Nhẹ", .7, "nhìn từ trên: máy, găng, bóng", "MÁY → GĂNG → BÓNG", "M1"),
("Nó đi qua rồi.", "Lặng", 1.3, "khung 552", "ĐI QUA RỒI", ""),
("Bàn tay tới đúng chỗ. Chỉ là tới, sau quả bóng.", "Nhấn", .9, "khung 556-560", "ĐÚNG CHỖ, SAU BÓNG", ""),
("Sau bao nhiêu? Chúng tôi ước tính, chưa tới một phần mười giây. Có khi, chỉ vài phần trăm.", "Nhấn", .9, "đồng hồ < 0,1", "TRỄ: dưới 0,1 s (ước tính)", "M1"),
("Đầu ngón tay có sượt qua bóng hay không, thì hình không đủ nét để nói chắc. Chỉ biết là, đường bay ấy, không thấy bị bẻ đi chút nào.", "Nhẹ", .6, "khung 545-548", "HÌNH KHÔNG ĐỦ NÉT", ""),
("Tới khi găng tay duỗi ra sát cột, thì quả bóng, đã nằm trong lưới.", "Nhấn", 1.0, "khung 561-566", "", "V1"),
]),
("3h. Cộng sổ", "Vài phần trăm giây ấy từ đâu ra?", [
("Vài phần trăm giây. Thứ nhỏ như thế, sinh ra từ đâu?", "Nhẹ", .6, "đồng hồ", "TỪ ĐÂU RA?", ""),
("Thử nhé. Trong mô hình, cho <en>Modric</en> sút nhẹ đi một chút. Bớt năm cây số một giờ thôi.", "Nhẹ", .5, "thanh trượt tốc độ", "−5 km/h", "M1"),
("Bóng sẽ tới muộn hơn, không phẩy không năm giây. Ngần ấy, có khi đã đủ cho đầu găng tay.", "Nhấn", .8, "bóng và găng gặp nhau", "+0,05 s (mô hình)", "M1"),
("Mà muốn sút hết lực như vậy, người ta cần gì? Cần được vung chân thoải mái, không ai áp sát.", "Nhẹ", .5, "khung 460-470", "", ""),
("Ai cho anh khoảng trống ấy? Nửa giây chậm của <en>Otamendi</en>.", "Nhấn", .7, "khung 98-104", "NỬA GIÂY CỦA OTAMENDI", ""),
("Nửa giây ấy từ đâu ra? Từ một phẩy ba mét, đi sai phía.", "Nhấn", .7, "vệt 1,3 m", "1,3 M SAI PHÍA", ""),
("Và một phẩy ba mét ấy, từ đâu ra?", "Nhẹ", 1.2, "khung 57-72", "", ""),
("Từ một quả bóng, nằm im.", "Lặng", 1.3, "khung 66, bóng", "MỘT QUẢ BÓNG NẰM IM", ""),
("Bốn việc ấy, nối nhau như những quân bài đô mi nô. Quân cuối cùng, đổ trước mặt <en>Caballero</en>. Nhưng quân đầu tiên, đã đổ từ gần ba giây trước đó.", "Nhẹ", .7, "bốn quân domino", "GẦN 3 GIÂY TRƯỚC", ""),
("Lúc mà cả sân vận động, tưởng như chưa có gì xảy ra.", "Nhấn", 1.0, "góc rộng 66-78", "", "V1"),
]),
("4. Kết", "Trả lời câu hỏi ở hook", [
("Trở lại câu hỏi đầu tiên. Tay thủ môn đã tới nơi. Vậy vì sao, bóng vẫn vào lưới?", "Nhẹ", 1.2, "tấm ảnh mở ra, khung 552", "VÌ SAO VẪN VÀO?", ""),
("Vì anh ấy, vào đúng chỗ. Nhưng sai nhịp.", "Nhấn", 1.2, "khung 552", "ĐÚNG CHỖ, SAI NHỊP", ""),
("Và người giữ nhịp, là <en>Maestro</en>.", "Nhấn", .8, "khung 466", "MAESTRO", ""),
("Một dấu lặng, hơn một giây. Một cú đẩy, bốn mét. Một cú sút, đi vòng qua hai người. Hậu vệ trễ nửa giây. Thủ môn trễ, một cái búng tay.", "Nhẹ", .7, "khuông nhạc bốn nốt", "LẶNG · ĐẨY · SÚT · TRỄ", "M1"),
("Nói cho công bằng. Khoảng cách, tốc độ, và độ trễ, chúng tôi đo từ hình truyền hình, nên chỉ gần đúng. Đường cong và những lần thử lại, là mô hình.", "Nhẹ", .6, "ba thẻ nguồn", "ĐO TỪ HÌNH, MÔ HÌNH, CÓ NGUỒN", ""),
("Xem lại nhé. Lần này, đừng đợi cú sút. Hãy nhìn, lúc quả bóng nằm im.", "Nhấn", .5, "khung 48, bóng", "NHÌN LÚC BÓNG NẰM IM", ""),
("...", "Lặng", 10.5, "xem lại: góc rộng, rồi góc sau", "", "V1"),
("Đêm ấy, <en>Croatia</en> thắng ba không, và giành vé vào vòng sau. Bàn này được người hâm mộ bình chọn, đẹp thứ ba của cả giải.", "Nhẹ", .5, "ăn mừng 252-330", "0-3 · bàn đẹp thứ ba của giải", "S3 S5"),
("Rồi họ đi một mạch, tới tận trận chung kết. Không có cúp. Nhưng cầu thủ hay nhất giải đấu, là anh.", "Nhẹ", .5, "ăn mừng 177-251", "QUẢ BÓNG VÀNG WORLD CUP 2018", "S9"),
("Người ta nhớ tới cú sút. Còn tôi, thì cứ nhớ mãi cái giây, mà anh không sút.", "Nhấn", .9, "khung 66", "", ""),
]),
("5. Liên hệ", "Cùng nguyên lý, ngoài sân cỏ", [
("Bạn đã bao giờ, chạy theo xe buýt chưa?", "Nhẹ", .6, "trạm xe buýt vẽ nét", "", ""),
("Bạn chạy hết tốc lực. Tới đúng trạm, đúng cửa. Tay vừa chạm vào thành xe, thì cánh cửa, đóng lại.", "Nhẹ", .7, "người chạy, cửa đóng", "", ""),
("Bạn trách mình chạy chậm. Nhưng nghĩ lại mà xem. Đâu phải chạy chậm. Bạn trễ từ lúc còn ở nhà, đứng tìm chùm chìa khóa.", "Nhẹ", .6, "tua về chùm chìa khóa", "TRỄ TỪ LÚC TÌM CHÌA KHÓA", ""),
("Nửa phút ấy, chẳng ai để ý. Rồi nó đi theo bạn suốt con đường, và chỉ hiện ra, ở đúng cánh cửa.", "Nhấn", .7, "vệt nối từ nhà tới trạm", "", ""),
("<en>Caballero</en> cũng vậy. Anh ấy thua ở đầu ngón tay. Nhưng cái trễ, đã bắt đầu từ rất xa.", "Nhẹ", .7, "khung 552 cạnh khung 66", "", ""),
("Và chuyện này, còn một mặt nữa. Có những lúc ta đứng im, rồi sốt ruột, thấy như mình đang phí thời gian.", "Nhẹ", .5, "góc rộng 57-78", "", ""),
("Nhưng trong một bản nhạc, dấu lặng cũng là nốt nhạc. Miễn là bạn biết, sau nó, mình sẽ đi về đâu.", "Nhấn", .9, "khuông nhạc, dấu lặng", "DẤU LẶNG CŨNG LÀ NỐT NHẠC", ""),
("Theo bạn, trong pha bóng này, khoảnh khắc nào quyết định nhất? Lúc bóng nằm im, cú đẩy, hay cú sút? Kể cho chúng tôi, ở phần bình luận nhé.", "Nhẹ", .6, "ba khung cạnh nhau", "NẰM IM · ĐẨY · SÚT?", ""),
("Và nếu bạn có một bàn thắng muốn được giải mã, hãy gọi tên nó. Hẹn gặp lại, ở Giải Phẫu Bàn Thắng.", "Nhẹ", .6, "màn kết kênh", "Tên kênh", ""),
]),
]
NEW = {}
RATE = 4.32  # âm tiết/giây ở tốc độ gốc, đo từ đoạn đọc thử Trúc Ly
lines, md, txt, t, n = [], [], [], 0.0, 0  # hook dùng mã HK, phần sau dùng SC: sửa hook không làm lệch các mã sau
mmss = lambda x: f"{int(x)//60}:{int(x)%60:02d}"
for part, q, rows in S:
    body, start = [], t
    for speech, beat, pause, vis, ev, src in rows:
        if speech != "..." and not part.startswith("1."): pause = round(pause + .09, 2)  # thở thêm một chút giữa các câu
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
head = f"""# Kịch bản: Tay thủ môn đã tới nơi, vì sao bóng vẫn vào lưới?

Cú sút xa của Luka Modrić, Argentina 0-3 Croatia, 21/06/2018. Giọng Trúc Ly, tốc độ chung {BASE}.

- **Thời lượng ước tính:** {mmss(t)} ({syl} âm tiết, {len(lines)} dòng). Đo lại sau khi có giọng đọc.
- **Câu hỏi:** Tay Caballero đã tới nơi, vì sao bóng vẫn vào lưới?
- **Trả lời:** Đúng chỗ, nhưng sai nhịp: cái trễ sinh ra từ gần ba giây trước, khi quả bóng nằm im và Otamendi bị dắt đi sai phía 1,3 m.
- **Mã nguồn:** xem `research/source-ledger.csv`. File này được sinh từ `build-script.py`, hãy sửa ở đó.
"""
(D/"lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1)+"\n", "utf8")
(D/"voiceover.md").write_text(head+"\n"+"\n\n".join(md)+"\n", "utf8")
(D/"voiceover.txt").write_text("\n".join(txt).strip()+"\n", "utf8")
print(mmss(t), syl, "âm tiết", len(lines), "dòng", {b: sum(l["beat"]==b for l in lines) for b in TEMPO})
