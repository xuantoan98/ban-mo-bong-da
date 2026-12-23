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
("Hãy cùng chúng tôi, đưa siêu phẩm này lên bàn giải phẫu nhé.", "Nhẹ", .5, "Khung hình thu thành tấm ảnh trên bàn giải phẫu", "Vạch quét, tên loạt video. Tên kênh chưa chốt: thay 'chúng tôi'", ""),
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
("3a. Độ cao", "Sao không đánh đầu, hay chờ bóng rơi xuống?", [
("Trước hết, sao phải làm khó mình đến thế? Sao không đánh đầu, hoặc chờ bóng rơi xuống?", "Nhẹ", .4, V+": bóng đang treo", "Khoanh quả bóng", ""),
("Hãy nhìn người áo sọc bên cạnh. <en>De Sciglio</en>, cao một mét tám hai, cũng đang bật lên.", "Nhẹ", .35, V+": DỪNG HÌNH lúc chạm bóng", "Viền sáng quanh De Sciglio, thước 1,82 m (chiều cao, không phải độ cao đầu)", "J2"),
("Thế mà quả bóng bị lấy đi, ngay trên đầu anh ấy.", "Nhấn", .5, V, "Đường ngang nối đầu De Sciglio và bàn chân Ronaldo", "J2"),
("Cao bao nhiêu? Không ai chắc cả. Báo <en>ESPN</en> dẫn lại ba con số khác nhau, từ hai mét hai ba, tới hai mét tư.", "Nhẹ", .35, M+": khung thành và thước đo", "Dải 2,23-2,40 m, ghi 'ước tính của báo chí'", "J5"),
("Còn xà ngang của khung thành, cao hai mét bốn tư.", "Nhẹ", .4, M, "Xà ngang sáng lên, sát trên dải ước tính", "L1"),
("Nếu đúng vậy, bàn chân ấy, đã lên gần bằng xà ngang.", "Nhấn", .7, M+" hòa về video thực", "Hai vạch gần chạm nhau", "J5 L1"),
("Chờ bóng rơi xuống, thì hậu vệ tới trước. Muốn chạm bóng đầu tiên, chỉ còn một cách: đưa chân lên nơi người ta chỉ đưa được đầu.", "Nhẹ", .6, V, "", "Suy luận"),
]),
("3b. Nghịch lý", "Ở trên không, vung một chân thì chuyện gì xảy ra?", [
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
("3c. Chân trái", "Ai đã nhường lượng xoay cho chân phải?", [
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
("3d. Cú quất", "Làm sao chân phải tăng tốc kịp?", [
("Nhưng nhường thôi chưa đủ. Chân phải còn một mánh nữa. Nó không đi lên thẳng. Nó gập gối.", "Nhẹ", .4, V+": DỪNG HÌNH chân phải đang lên", "Viền sáng ở đùi và cẳng chân, góc gối (không ghi số)", "B1"),
("Vì sao phải gập? Thử cầm một cây gậy dài mà xoay cổ tay xem. Rồi cầm cây gậy ngắn một nửa.", "Nhẹ", .4, M+": gậy dài, gậy ngắn", "", "So sánh"),
("Càng gọn, càng dễ xoay.", "Nhấn", .5, M, "", "P1"),
("Theo mô hình của chúng tôi, gối gập vuông góc, thì chân dễ xoay hơn khoảng một phẩy sáu lần, so với khi duỗi thẳng.", "Nhẹ", .35, M, "'×1,6 - mô hình minh họa, không đo từ Ronaldo'", "Mô hình"),
("Và ngay trước khi chạm bóng, cẳng chân bung ra. Như phần ngọn của một sợi roi.", "Dồn", .3, V+": tua chậm rồi trả tốc độ thật", "Vệt sáng từ hông, tới gối, tới bàn chân", "B1"),
("Hông đi trước. Gối theo sau. Bàn chân tới cuối cùng, và nhanh nhất.", "Nhấn", .9, M, "Ba khớp sáng lần lượt đúng từng từ", "B1 B2"),
]),
("3e. Thời điểm", "Có lực rồi, sao trúng được bóng?", [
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
RATE = 4.32  # âm tiết/giây ở tốc độ gốc, đo từ đoạn đọc thử Trúc Ly
lines, md, txt, t, n = [], [], [], 0.0, 7  # mã SC008 trở đi giữ nguyên khi hook thay đổi; hook dùng mã HK
mmss = lambda x: f"{int(x)//60}:{int(x)%60:02d}"
for part, q, rows in S:
    body, start = [], t
    for speech, beat, pause, vis, ev, src in rows:
        text = re.sub(r"</?en>", "", speech)
        hook = part.startswith("1."); n += not hook; i = f"HK{len(body)+1:02d}" if hook else f"SC{n:03d}"; silent = text == "..."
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
