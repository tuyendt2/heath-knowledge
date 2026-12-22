// Hướng dẫn chung: dinh dưỡng theo tuổi, theo mùa, sơ cứu, tủ thuốc, tiêm chủng.

HK.nutAge = [
{
  id: 'tuoi-0-6t', n: '0–6 tháng', sub: 'Bú mẹ hoàn toàn',
  need: 'Khoảng 500–700 kcal/ngày; sữa mẹ đáp ứng 100% nhu cầu nước và dinh dưỡng.',
  key: [
    'Cho bú trong vòng 1 giờ đầu sau sinh; sữa non giàu kháng thể như "liều vắc xin đầu tiên".',
    'Bú mẹ hoàn toàn 6 tháng: không cần cho uống thêm nước, nước đường, nước cam, kể cả khi trời nóng.',
    'Bú theo nhu cầu, 8–12 lần/ngày; dấu hiệu bú đủ: 6 tã ướt trở lên mỗi ngày, tăng cân 600–1.000 g/tháng trong 3 tháng đầu.',
    'Vitamin D 400 IU/ngày cho trẻ bú mẹ (theo khuyến cáo quốc tế).',
    'Nếu dùng sữa công thức: pha đúng tỷ lệ, nước đun sôi để nguội khoảng 70°C, tiệt trùng bình; không pha đặc hơn để "nhanh lớn".'
  ],
  avoid: ['Mật ong (ngộ độc botulinum) trước 12 tháng.', 'Sữa bò tươi, sữa đặc có đường, nước cháo thay sữa.', 'Ăn dặm trước 4 tháng.'],
  mom: ['Mẹ cho con bú cần thêm khoảng 500 kcal/ngày, uống 2–3 lít nước, ăn đa dạng; tiếp tục uống sắt, canxi, iod; hạn chế cà phê, không rượu.']
},
{
  id: 'tuoi-6-12t', n: '6–12 tháng', sub: 'Bắt đầu ăn dặm',
  need: 'Thức ăn bổ sung cung cấp khoảng 200 kcal/ngày (6–8 tháng) đến 300 kcal/ngày (9–11 tháng); sữa mẹ vẫn là nguồn chính.',
  key: [
    'Bắt đầu ăn dặm khi tròn 6 tháng: trẻ ngồi vững có hỗ trợ, hết phản xạ đẩy lưỡi, thích thú với thức ăn.',
    '6–8 tháng: 2–3 bữa/ngày, mỗi bữa 2–3 thìa tăng dần đến 1/2 bát 250 ml; bột hoặc cháo nghiền mịn, đặc dần.',
    '9–11 tháng: 3–4 bữa/ngày, 1/2 bát mỗi bữa, cháo hạt, thức ăn băm nhỏ, thức ăn cầm tay (finger food).',
    'Mỗi bữa có đủ 4 nhóm: tinh bột, đạm (thịt, cá, trứng, tôm, đậu phụ), chất béo (thêm 1 thìa dầu hoặc mỡ), rau củ.',
    'Ưu tiên thực phẩm giàu sắt và kẽm: thịt bò, gan, lòng đỏ trứng, cá.',
    'Giới thiệu sớm thực phẩm dễ dị ứng (trứng chín kỹ, lạc nghiền mịn, cá) để giảm nguy cơ dị ứng.',
    'Cho trẻ uống nước lọc từng ngụm nhỏ bằng cốc khi ăn dặm.'
  ],
  avoid: ['Muối, nước mắm, hạt nêm, đường thêm vào thức ăn.', 'Mật ong, sữa bò tươi làm đồ uống chính.', 'Thức ăn dễ hóc: hạt nguyên, nho nguyên quả, thạch, kẹo cứng, xúc xích cắt khoanh tròn.', 'Nước ngọt, nước ép đóng hộp, trà, cà phê.'],
  mom: ['Tiếp tục cho bú theo nhu cầu.']
},
{
  id: 'tuoi-1-3', n: '1–3 tuổi', sub: 'Tập ăn cùng gia đình',
  need: 'Khoảng 1.000–1.200 kcal/ngày; đạm khoảng 13–20 g/ngày.',
  key: [
    '3 bữa chính + 2 bữa phụ; ăn cơm nát, thức ăn cắt nhỏ cùng gia đình.',
    'Tiếp tục bú mẹ đến 24 tháng hoặc lâu hơn.',
    'Sữa (bò hoặc công thức) 300–500 ml/ngày; không quá 500–700 ml vì gây thiếu sắt, táo bón, biếng ăn.',
    'Canxi 700 mg/ngày; sắt 7 mg/ngày.',
    'Để trẻ tự xúc, chấp nhận vương vãi; bữa ăn không quá 30 phút.',
    'Trẻ biếng ăn tạm thời là bình thường do tốc độ lớn chậm lại.'
  ],
  avoid: ['Nước ngọt, bánh kẹo, đồ chiên, đồ ăn vặt mặn.', 'Màn hình khi ăn.', 'Thức ăn dễ hóc: hạt lạc nguyên, nho, thạch, bỏng ngô.'],
  mom: []
},
{
  id: 'tuoi-4-10', n: '4–10 tuổi', sub: 'Mẫu giáo, tiểu học',
  need: 'Khoảng 1.300–1.800 kcal/ngày tuỳ tuổi và mức vận động.',
  key: [
    'Ăn sáng đầy đủ trước khi đến trường: giúp tập trung và học tốt.',
    'Mỗi ngày: 3–4 phần rau, 2–3 phần trái cây, 2–3 cốc sữa hoặc chế phẩm (canxi 1.000 mg).',
    'Đạm từ đa dạng nguồn: cá 2–3 lần/tuần, trứng, thịt nạc, đậu.',
    'Uống nước lọc thay nước ngọt; 1–1,5 lít/ngày.',
    'Vận động ít nhất 60 phút/ngày; ra ngoài trời ít nhất 2 giờ (phòng cận thị).',
    'Cho trẻ tham gia đi chợ, nấu ăn đơn giản để yêu thích thực phẩm lành mạnh.'
  ],
  avoid: ['Đồ uống có đường, trà sữa, nước tăng lực.', 'Thức ăn nhanh, mì gói, snack nhiều muối.', 'Dùng đồ ăn làm phần thưởng.'],
  mom: []
},
{
  id: 'tuoi-day-thi', n: '11–18 tuổi', sub: 'Tuổi dậy thì',
  need: 'Nữ khoảng 1.800–2.200 kcal/ngày, nam 2.200–2.800 kcal/ngày; giai đoạn tăng trưởng nhanh thứ hai.',
  key: [
    'Canxi 1.300 mg/ngày: khoảng 45% khối xương trưởng thành được xây dựng trong tuổi dậy thì.',
    'Sắt: nữ 15 mg/ngày (bắt đầu có kinh), nam 11 mg/ngày; ăn thịt đỏ, gan, đậu, rau xanh với trái cây giàu vitamin C.',
    'Kẽm, vitamin D, iod cho tăng trưởng và phát triển trí tuệ.',
    'Không nhịn ăn để giảm cân; cảnh giác các rối loạn ăn uống (chán ăn tâm thần, ăn vô độ).',
    'Ngủ 8–10 giờ/đêm; chiều cao phát triển tốt nhất khi đủ ngủ, vận động (bơi, bóng rổ, nhảy dây) và đủ dinh dưỡng.'
  ],
  avoid: ['Nước tăng lực, rượu bia, thuốc lá, thuốc lá điện tử.', 'Ăn kiêng cực đoan, thực phẩm chức năng tăng chiều cao không rõ nguồn gốc.'],
  mom: []
},
{
  id: 'tuoi-truong-thanh', n: 'Người trưởng thành', sub: '19–59 tuổi',
  need: 'Khoảng 1.800–2.400 kcal/ngày tuỳ giới và mức vận động; đạm 0,8–1 g/kg/ngày.',
  key: [
    'Đĩa ăn lành mạnh: 1/2 rau và trái cây, 1/4 đạm (ưu tiên cá, gia cầm, đậu), 1/4 tinh bột (ưu tiên nguyên hạt).',
    'Rau quả ít nhất 400–500 g/ngày; chất xơ 25–30 g/ngày.',
    'Muối dưới 5 g/ngày; đường tự do dưới 25 g/ngày (khoảng 5 thìa cà phê).',
    'Dùng dầu thực vật, cá béo 2 lần/tuần; hạn chế mỡ động vật, đồ chiên rán.',
    'Uống 1,5–2 lít nước/ngày, nhiều hơn khi trời nóng, vận động.',
    'Vận động 150 phút/tuần mức vừa + tập sức mạnh 2 buổi/tuần.',
    'Phụ nữ chuẩn bị mang thai: axit folic 400 mcg/ngày trước 1–3 tháng.'
  ],
  avoid: ['Rượu bia (không có mức uống nào là hoàn toàn an toàn), thuốc lá.', 'Thịt chế biến sẵn (xúc xích, thịt xông khói, giò chả) và thịt đỏ quá 500 g/tuần.', 'Đồ uống có đường.'],
  mom: []
},
{
  id: 'tuoi-cao', n: 'Người cao tuổi', sub: 'Từ 60 tuổi',
  need: 'Năng lượng giảm nhưng nhu cầu đạm và vi chất tăng: đạm 1,0–1,2 g/kg/ngày (1,2–1,5 g/kg nếu ốm yếu).',
  key: [
    'Đủ đạm mỗi bữa để chống mất cơ (sarcopenia): cá, trứng, đậu phụ, sữa, thịt nạc mềm.',
    'Canxi 1.200 mg và vitamin D 800 IU/ngày phòng loãng xương.',
    'Vitamin B12: người cao tuổi hấp thu kém, có thể cần bổ sung.',
    'Uống nước theo giờ (6–8 cốc/ngày) vì cảm giác khát giảm; tránh mất nước, táo bón, sỏi thận.',
    'Thức ăn mềm, dễ nhai; chia 5–6 bữa nhỏ nếu ăn kém.',
    'Người khó nuốt: ngồi thẳng khi ăn, ăn chậm, thức ăn đặc sệt đồng nhất, không vừa ăn vừa nói.',
    'Vận động nhẹ nhàng hằng ngày, tập thăng bằng phòng ngã.',
    'Theo dõi cân nặng: sụt trên 5% trong 6 tháng cần khám.'
  ],
  avoid: ['Ăn quá mặn (vị giác giảm nên hay nêm đậm).', 'Tự dùng thực phẩm chức năng, thuốc bổ không rõ nguồn gốc; tương tác với thuốc đang dùng.'],
  mom: []
},
{
  id: 'mang-thai', n: 'Phụ nữ mang thai', sub: 'Và chuẩn bị mang thai',
  need: 'Thêm khoảng 300–350 kcal/ngày ở 3 tháng giữa và 450–500 kcal/ngày ở 3 tháng cuối.',
  key: [
    'Axit folic 400 mcg/ngày từ trước khi mang thai đến hết 3 tháng đầu.',
    'Viên sắt – axit folic hằng ngày suốt thai kỳ (sắt 30–60 mg).',
    'Canxi 1.000–1.200 mg/ngày; muối iod (nhu cầu iod 250 mcg/ngày).',
    'Cá ít thuỷ ngân 2–3 lần/tuần cung cấp DHA cho não thai nhi.',
    'Ăn đa dạng, nhiều rau quả, uống đủ nước.'
  ],
  avoid: ['Rượu bia, thuốc lá.', 'Thực phẩm sống, tái, sữa chưa tiệt trùng, pate, xúc xích nguội.', 'Cá nhiều thuỷ ngân: cá kiếm, cá thu vua, cá mập, cá ngừ mắt to.', 'Caffeine trên 200 mg/ngày.', 'Gan động vật ăn quá nhiều (thừa vitamin A gây dị tật).'],
  mom: []
}
];

HK.nutSeason = [
{
  id: 'mua-xuan', n: 'Mùa xuân', m: 'Tháng 2–4 (miền Bắc)', col: '#db2777',
  wx: 'Nồm ẩm, mưa phùn, độ ẩm 90–100%, nấm mốc phát triển mạnh.',
  risk: ['Cảm cúm, viêm họng, viêm mũi xoang', 'Hen, viêm mũi dị ứng', 'Tay chân miệng (đỉnh tháng 3–5)', 'Thuỷ đậu, sởi, quai bị', 'Nấm da, viêm da cơ địa', 'Tiêu chảy do Rotavirus'],
  care: ['Đóng cửa khi nồm, dùng máy hút ẩm hoặc điều hoà chế độ khô, giữ độ ẩm 50–60%.', 'Lau khô sàn, phơi sấy quần áo kỹ, chống nấm mốc.', 'Rửa tay thường xuyên; vệ sinh đồ chơi của trẻ.', 'Giữ ấm cổ, ngực, bàn chân khi trời lạnh ẩm.'],
  food: ['Rau xanh đầu mùa: cải ngồng, rau cải, súp lơ, rau ngót; trái cây giàu vitamin C: cam, quýt, bưởi, dâu tây, ổi.', 'Gừng, tỏi, hành, tía tô, kinh giới trong món ăn giúp làm ấm.', 'Sữa chua, thực phẩm lên men tốt cho hệ vi sinh ruột.', 'Sau Tết: giảm đồ nhiều mỡ, bánh chưng, thịt đông, giò chả; tăng rau và nước.']
},
{
  id: 'mua-he', n: 'Mùa hè', m: 'Tháng 5–8', col: '#ea580c',
  wx: 'Nóng ẩm, nắng gắt 35–40°C, mưa rào, ngập úng.',
  risk: ['Tiêu chảy, ngộ độc thực phẩm, lỵ', 'Sốt xuất huyết (bắt đầu tăng)', 'Viêm não Nhật Bản (đỉnh tháng 5–7)', 'Say nắng, sốc nhiệt, mất nước', 'Rôm sảy, chốc lở, viêm da kiến ba khoang', 'Đau mắt đỏ, viêm tai ngoài do bơi lội', 'Đuối nước'],
  care: ['Tránh ra nắng 10–16 giờ; đội mũ rộng vành, mặc đồ sáng màu, kem chống nắng.', 'Điều hoà 26–28°C, chênh lệch trong ngoài không quá 7°C; không vào phòng lạnh ngay khi đang ra mồ hôi.', 'Ăn chín, uống sôi, bảo quản thức ăn lạnh.', 'Diệt muỗi, ngủ màn, tiêm phòng viêm não Nhật Bản.', 'Dạy trẻ bơi, giám sát trẻ khi ở gần nước.'],
  food: ['Uống 2–3 lít nước/ngày; trẻ em và người già uống theo giờ, không chờ khát.', 'Rau quả mát: bí đao, mướp, rau đay, mồng tơi, rau ngót, rau má, dưa hấu, dưa chuột, thanh long.', 'Canh chua, canh rau thay đồ chiên xào nhiều dầu mỡ.', 'Bù điện giải khi ra nhiều mồ hôi: nước dừa, oresol, nước canh, nước trái cây.', 'Hạn chế đá lạnh không rõ nguồn gốc, đồ ăn đường phố, hải sản sống, rượu bia.']
},
{
  id: 'mua-thu', n: 'Mùa thu', m: 'Tháng 9–11', col: '#ca8a04',
  wx: 'Giao mùa, hanh khô, nhiệt độ chênh lệch ngày đêm lớn; mưa bão miền Trung.',
  risk: ['Sốt xuất huyết (đỉnh tháng 9–11)', 'Viêm mũi dị ứng, hen (phấn hoa, hanh khô)', 'Viêm thanh khí phế quản (croup) ở trẻ', 'Cảm cúm, viêm họng', 'Tay chân miệng (đỉnh thứ hai)', 'Khô da, khô mắt, nứt nẻ môi'],
  care: ['Tiêm vắc xin cúm trước mùa đông (tháng 9–11).', 'Diệt bọ gậy hằng tuần, ngủ màn ban ngày.', 'Mặc thêm áo sáng sớm và tối; dưỡng ẩm da, môi.', 'Chăm sóc người hen, dị ứng: dùng thuốc dự phòng đều.'],
  food: ['Trái cây mùa thu: hồng, bưởi, na, lê, táo, cam; giàu vitamin C và chất chống oxy hoá.', 'Uống đủ nước ấm, nước mật ong chanh (trên 1 tuổi), lê hấp.', 'Thực phẩm giàu vitamin A (bí đỏ, cà rốt, khoai lang) giúp niêm mạc hô hấp khoẻ.', 'Thêm hạt, cá béo (omega-3) chống khô da.']
},
{
  id: 'mua-dong', n: 'Mùa đông', m: 'Tháng 12–1', col: '#2563eb',
  wx: 'Lạnh, khô hanh, có đợt rét đậm rét hại dưới 10°C (miền Bắc).',
  risk: ['Cúm, viêm phổi, viêm tiểu phế quản ở trẻ nhỏ', 'Đột quỵ, nhồi máu cơ tim, tăng huyết áp', 'Đợt cấp COPD, hen', 'Đau xương khớp, gút', 'Chảy máu cam, nứt nẻ da, chàm', 'Ngộ độc khí CO do sưởi than trong phòng kín'],
  care: ['Giữ ấm đầu, cổ, ngực, bàn chân; mặc nhiều lớp.', 'Người cao tuổi: không dậy đột ngột, ngồi dậy từ từ, vận động nhẹ trong nhà; không tắm khuya, tắm nhanh trong phòng kín gió bằng nước ấm.', 'Tuyệt đối không đốt than, củi sưởi trong phòng kín (ngộ độc khí CO gây tử vong).', 'Dùng máy sưởi dầu hoặc điều hoà; đặt chậu nước hoặc máy tạo ẩm tránh khô.', 'Đo huyết áp thường xuyên, uống thuốc đều.'],
  food: ['Món ấm nóng: canh, súp, cháo; gừng, tỏi, sả, quế.', 'Đủ đạm và năng lượng: thịt, cá, trứng, đậu.', 'Vẫn ăn nhiều rau và trái cây: cam, quýt, bưởi, súp lơ, cải bắp, cà rốt.', 'Uống đủ nước ấm dù ít khát.', 'Hạn chế rượu bia (gây giãn mạch ngoại vi làm mất nhiệt, tăng nguy cơ hạ thân nhiệt và đột quỵ), giảm muối và đồ chiên.']
},
{
  id: 'mua-mua-nam', n: 'Miền Nam: mùa mưa – mùa khô', m: 'Mưa tháng 5–11, khô tháng 12–4', col: '#0d9488',
  wx: 'Nóng quanh năm; mùa mưa ẩm, ngập úng; mùa khô nắng nóng, bụi.',
  risk: ['Mùa mưa: sốt xuất huyết, tay chân miệng, tiêu chảy, nấm da, cúm, bệnh do Leptospira khi lội nước ngập', 'Mùa khô: say nắng, mất nước, sỏi thận, viêm đường hô hấp do bụi, sởi, thuỷ đậu'],
  care: ['Mùa mưa: diệt lăng quăng, tránh lội nước ngập, đi ủng; rửa chân bằng xà phòng sau khi lội nước.', 'Mùa khô: uống nhiều nước, đeo khẩu trang, chống nắng.'],
  food: ['Uống đủ nước quanh năm; nước dừa, rau má, nước sâm (ít đường).', 'Trái cây nhiệt đới đa dạng: xoài, đu đủ, thanh long, ổi, chuối; ăn vừa phải với người đái tháo đường.', 'Hạn chế đồ uống đường phố nhiều đường, đá không đảm bảo vệ sinh.']
}
];

HK.aid = [
{ id: 'cpr', n: 'Ngừng tim – Ép tim ngoài lồng ngực (CPR)', urgent: true, steps: [
  'Đảm bảo hiện trường an toàn. Gọi to và lay vai: nếu không đáp ứng, không thở hoặc chỉ thở ngáp, gọi 115 ngay (bật loa ngoài).',
  'Người lớn: đặt nạn nhân nằm ngửa trên nền cứng. Đặt gót bàn tay giữa ngực (nửa dưới xương ức), tay kia đè lên, khuỷu tay thẳng.',
  'Ép sâu 5–6 cm, tốc độ 100–120 lần/phút (theo nhịp bài hát nhanh), để ngực nảy lên hoàn toàn giữa các lần ép, hạn chế gián đoạn.',
  'Nếu đã được huấn luyện: 30 lần ép – 2 lần thổi ngạt. Nếu không: chỉ ép tim liên tục.',
  'Trẻ em: ép bằng 1 hoặc 2 bàn tay, sâu khoảng 5 cm (1/3 chiều dày ngực); trẻ dưới 1 tuổi dùng 2 ngón tay hoặc 2 ngón cái, sâu khoảng 4 cm. Ở trẻ, ngừng tim thường do ngạt nên thổi ngạt rất quan trọng (30:2, hoặc 15:2 nếu có 2 người cứu).',
  'Dùng máy sốc điện tự động (AED) ngay khi có, làm theo hướng dẫn bằng giọng nói của máy.',
  'Tiếp tục cho đến khi nhân viên y tế đến hoặc nạn nhân cử động, thở lại.'
]},
{ id: 'hoc-di-vat', n: 'Hóc dị vật đường thở', urgent: true, steps: [
  'Nếu nạn nhân còn ho được, nói được: khuyến khích ho mạnh, không vỗ lưng, theo dõi sát.',
  'Không ho, không nói, không thở được, tím tái, ôm cổ: hành động ngay.',
  'Trẻ dưới 1 tuổi: đặt trẻ nằm sấp dọc cẳng tay, đầu thấp hơn thân, đỡ hàm. Vỗ mạnh 5 lần giữa hai bả vai bằng gót bàn tay. Lật ngửa trẻ, đầu thấp, ấn ngực 5 lần bằng 2 ngón tay ở giữa ngực dưới đường nối hai núm vú. Lặp lại đến khi dị vật ra.',
  'Trẻ trên 1 tuổi và người lớn: vỗ lưng 5 lần, sau đó thủ thuật Heimlich: đứng sau, vòng tay ôm bụng, nắm tay đặt trên rốn, dưới mũi ức, giật mạnh hướng vào trong và lên trên 5 lần. Lặp lại.',
  'Phụ nữ có thai, người béo phì: ép ngực thay vì ép bụng.',
  'Nếu nạn nhân bất tỉnh: gọi 115, bắt đầu ép tim (CPR); mỗi lần mở đường thở, nhìn vào miệng, chỉ lấy dị vật nếu thấy rõ.',
  'Không dùng ngón tay móc mù vào họng (đẩy dị vật sâu hơn). Không dốc ngược trẻ lắc mạnh.',
  'Sau khi dị vật ra vẫn nên đi khám nếu có ho kéo dài, khò khè, đã ép bụng.'
]},
{ id: 'bong', n: 'Bỏng nhiệt – Bỏng nước sôi', urgent: false, steps: [
  'Tách khỏi nguồn nhiệt; tháo nhẫn, đồng hồ, quần áo không dính vào vết bỏng.',
  'Làm mát ngay bằng nước sạch mát (15–25°C) chảy nhẹ hoặc ngâm 20 phút, càng sớm càng tốt, hiệu quả trong vòng 3 giờ đầu.',
  'Không dùng nước đá, đá lạnh (gây tổn thương thêm, hạ thân nhiệt ở trẻ).',
  'Không bôi kem đánh răng, nước mắm, mỡ trăn, lòng trắng trứng, dầu, lá cây; không chọc vỡ bọng nước.',
  'Che phủ lỏng bằng màng bọc thực phẩm hoặc gạc sạch, ẩm.',
  'Giảm đau bằng paracetamol; giữ ấm phần cơ thể còn lại.',
  'Đến viện khi: bỏng rộng hơn lòng bàn tay của nạn nhân, bỏng ở mặt, bàn tay, bàn chân, sinh dục, khớp; bỏng sâu (trắng bệch, cháy đen, không đau); bỏng điện, hoá chất; trẻ nhỏ, người già; hít phải khói.',
  'Bỏng hoá chất: rửa dưới vòi nước liên tục ít nhất 20 phút, cởi bỏ quần áo dính hoá chất.'
]},
{ id: 'chay-mau', n: 'Vết thương chảy máu', urgent: false, steps: [
  'Đeo găng hoặc dùng túi nilon sạch nếu có.',
  'Ép trực tiếp lên vết thương bằng gạc hoặc vải sạch, liên tục ít nhất 10 phút; nếu thấm máu thì đặt thêm gạc lên trên, không bóc lớp cũ.',
  'Nâng cao chi bị thương.',
  'Chảy máu ồ ạt ở tay chân không cầm được bằng ép: đặt garô (hoặc dây vải rộng) cách vết thương 5–7 cm về phía tim, ghi giờ đặt, đến viện ngay.',
  'Vết thương nhỏ: rửa dưới vòi nước sạch và xà phòng, băng sạch.',
  'Tiêm phòng uốn ván nếu vết thương bẩn, sâu và chưa tiêm nhắc trong 5–10 năm.',
  'Khâu vết thương nên được thực hiện trong 6–8 giờ.'
]},
{ id: 'cho-meo-can', n: 'Chó mèo cắn – Phòng dại', urgent: true, steps: [
  'Rửa vết thương ngay dưới vòi nước chảy với xà phòng liên tục 15 phút; đây là bước quan trọng giảm nguy cơ dại.',
  'Sát khuẩn bằng cồn 70% hoặc povidon iod.',
  'Không nặn, không khâu kín ngay, không đắp lá, thuốc nam.',
  'Đến cơ sở y tế sớm nhất để tiêm vắc xin phòng dại, có thể cả huyết thanh kháng dại (vết cắn sâu, ở đầu mặt cổ, bàn tay, sinh dục). Bệnh dại khi đã phát bệnh gần như 100% tử vong.',
  'Theo dõi con vật 10 ngày nếu có thể, nhưng không chờ kết quả theo dõi mới tiêm.',
  'Kể cả khi bị chó đã tiêm phòng cắn, vết cào, liếm vào vết xước cũng cần được bác sĩ tư vấn.'
]},
{ id: 'ran-can', n: 'Rắn cắn', urgent: true, steps: [
  'Đưa nạn nhân ra xa con rắn; giữ bình tĩnh, hạn chế vận động.',
  'Gọi 115 hoặc đưa đến bệnh viện có huyết thanh kháng nọc rắn nhanh nhất.',
  'Tháo nhẫn, vòng, đồng hồ; bất động chi bị cắn bằng nẹp như gãy xương, giữ thấp ngang tim.',
  'Với rắn hổ (hổ mang, cạp nong, cạp nia): có thể băng ép bất động bằng băng chun từ vị trí cắn lên toàn bộ chi, chặt vừa như băng bong gân.',
  'Không rạch, không hút nọc, không chườm đá, không garô chặt, không đắp thuốc lá cây, không uống rượu.',
  'Chụp ảnh con rắn nếu an toàn để bác sĩ nhận diện.'
]},
{ id: 'ngo-doc', n: 'Uống nhầm thuốc – Hoá chất – Ngộ độc', urgent: true, steps: [
  'Gọi 115 hoặc đến viện ngay, mang theo vỏ chai, vỉ thuốc, bao bì.',
  'Không gây nôn với hoá chất ăn mòn (axit, kiềm, thuốc tẩy, nước javel), xăng dầu, người lơ mơ, co giật, trẻ nhỏ.',
  'Không cho uống sữa, nước chanh, dầu ăn để "giải độc".',
  'Dính hoá chất vào da, mắt: rửa dưới vòi nước liên tục 15–20 phút.',
  'Ngộ độc khí CO (sưởi than, máy phát điện trong phòng kín): mở cửa, đưa nạn nhân ra nơi thoáng khí, gọi 115.',
  'Cất thuốc, hoá chất trên cao, có khoá, đúng bao bì gốc; không đựng hoá chất trong chai nước uống.'
]},
{ id: 'say-nang', n: 'Say nắng – Sốc nhiệt', urgent: true, steps: [
  'Dấu hiệu sốc nhiệt (cấp cứu): thân nhiệt trên 40°C, da nóng đỏ khô hoặc ướt, lú lẫn, nói lắp, co giật, hôn mê.',
  'Gọi 115. Đưa nạn nhân vào chỗ mát, thoáng gió, nới bỏ quần áo.',
  'Làm mát nhanh: phun hoặc lau nước mát toàn thân kết hợp quạt; chườm túi lạnh ở nách, bẹn, cổ; ngâm nước mát nếu có thể.',
  'Nếu tỉnh: cho uống nước mát, oresol từng ngụm. Không cho uống khi lơ mơ.',
  'Kiệt sức do nóng (nhẹ hơn): mệt, chóng mặt, đau đầu, vã mồ hôi, chuột rút: nghỉ chỗ mát, uống oresol, nếu không đỡ sau 30–60 phút thì đi khám.',
  'Không để trẻ một mình trong ô tô, dù chỉ vài phút.'
]},
{ id: 'ngat', n: 'Ngất – Choáng', urgent: false, steps: [
  'Đặt nằm ngửa, kê chân cao 30 cm; nới lỏng quần áo; nơi thoáng khí.',
  'Nếu không tỉnh sau 1 phút hoặc không thở: gọi 115, bắt đầu CPR nếu không thở.',
  'Nếu nôn: nằm nghiêng an toàn.',
  'Sau khi tỉnh: ngồi dậy từ từ, uống nước, ăn nhẹ nếu nghi hạ đường huyết.',
  'Đi khám khi: ngất khi gắng sức, kèm đau ngực, hồi hộp, khó thở, chấn thương đầu, co giật, người trên 50 tuổi, ngất lần đầu không rõ nguyên nhân.'
]},
{ id: 'duoi-nuoc', n: 'Đuối nước', urgent: true, steps: [
  'Không nhảy xuống cứu nếu không biết bơi và không được huấn luyện; ném phao, sào, dây.',
  'Đưa nạn nhân lên bờ, gọi 115.',
  'Nếu không thở: thổi ngạt 5 lần rồi ép tim – thổi ngạt (30:2). Trong đuối nước, thổi ngạt rất quan trọng.',
  'Không dốc ngược, không xốc nước, không chạy vòng: làm mất thời gian vàng.',
  'Nạn nhân tỉnh lại vẫn cần đến viện theo dõi (nguy cơ suy hô hấp muộn).',
  'Phòng ngừa: dạy trẻ bơi, đậy nắp bể nước, chum vại; giám sát trẻ liên tục khi gần nước.'
]},
{ id: 'chan-thuong-dau', n: 'Chấn thương đầu ở trẻ', urgent: false, steps: [
  'Chườm lạnh vết sưng 10–15 phút.',
  'Theo dõi trẻ 24–48 giờ; trẻ có thể ngủ nhưng đánh thức kiểm tra trong vài giờ đầu nếu bác sĩ khuyên.',
  'Đến viện ngay khi: mất ý thức dù ngắn, nôn từ 2 lần, đau đầu tăng, li bì, kích thích, co giật, chảy máu hoặc dịch trong từ tai mũi, đồng tử hai bên không đều, yếu tay chân, đi loạng choạng, bầm tím quanh mắt hoặc sau tai; trẻ dưới 1 tuổi có bướu lớn; ngã từ độ cao trên 1 m (trẻ dưới 2 tuổi) hoặc trên 1,5 m.'
]},
{ id: 'co-giat-sc', n: 'Co giật', urgent: true, steps: [
  'Bấm giờ, đặt nằm nghiêng, dọn vật nguy hiểm, kê đầu bằng vật mềm.',
  'Không cho gì vào miệng, không ghì giữ, không cho uống.',
  'Gọi 115 nếu cơn trên 5 phút, cơn đầu tiên, cơn lặp lại, khó thở, bị thương, dưới nước, mang thai.',
  'Xem thêm bài Co giật do sốt và Động kinh.'
]}
];

HK.meds = {
  intro: 'Tủ thuốc gia đình nên có các thứ dưới đây, để nơi khô mát, trên cao, xa tầm tay trẻ em. Kiểm tra hạn dùng mỗi 6 tháng. Liều trẻ em tính theo cân nặng, không theo tuổi. Luôn đọc nồng độ trên nhãn, vì cùng tên thuốc có nhiều nồng độ khác nhau.',
  list: [
    { n: 'Paracetamol (acetaminophen)', u: 'Hạ sốt, giảm đau. An toàn nhất khi dùng đúng liều, dùng được cho trẻ sơ sinh, phụ nữ có thai.', d: 'Trẻ em: 10–15 mg/kg/lần, cách 4–6 giờ, tối đa 60 mg/kg/ngày (không quá 4–5 lần/ngày). Người lớn: 500–1.000 mg/lần, cách 4–6 giờ, tối đa 3–4 g/ngày (người uống rượu, bệnh gan tối đa 2 g/ngày).', w: 'Quá liều gây suy gan cấp nguy hiểm tính mạng, triệu chứng có thể xuất hiện muộn sau 24–72 giờ. Nhiều thuốc cảm phối hợp đã chứa paracetamol: không uống chồng.' },
    { n: 'Ibuprofen', u: 'Hạ sốt, giảm đau, chống viêm (đau răng, đau bụng kinh, đau cơ khớp).', d: 'Trẻ trên 6 tháng: 5–10 mg/kg/lần, cách 6–8 giờ, tối đa 30–40 mg/kg/ngày. Người lớn: 200–400 mg/lần, cách 6–8 giờ, tối đa 1.200 mg/ngày nếu tự dùng.', w: 'Không dùng khi nghi sốt xuất huyết, thuỷ đậu, mất nước, nôn nhiều, loét dạ dày, bệnh thận, 3 tháng cuối thai kỳ, hen nhạy cảm NSAID. Uống sau ăn.' },
    { n: 'Oresol (ORS áp suất thẩm thấu thấp)', u: 'Bù nước và điện giải khi tiêu chảy, nôn, sốt cao, ra nhiều mồ hôi.', d: 'Pha đúng 1 gói với đúng lượng nước ghi trên bao bì; dùng trong 24 giờ. Sau mỗi lần đi ngoài: dưới 2 tuổi 50–100 ml; 2–10 tuổi 100–200 ml; lớn hơn uống theo nhu cầu.', w: 'Không pha đặc hơn hay loãng hơn, không pha thêm đường, không đun sôi sau khi pha.' },
    { n: 'Nước muối sinh lý NaCl 0,9%', u: 'Nhỏ mũi, rửa mũi, rửa mắt, rửa vết thương.', d: 'Dùng nhiều lần mỗi ngày tuỳ nhu cầu; lọ nhỏ mắt mũi dùng riêng mỗi người, bỏ sau khi mở 7–15 ngày.', w: 'Nước muối ưu trương (3%) chỉ dùng theo hướng dẫn.' },
    { n: 'Kháng histamin thế hệ 2 (cetirizin, loratadin, desloratadin, fexofenadin)', u: 'Mề đay, viêm mũi dị ứng, ngứa do côn trùng đốt.', d: 'Liều theo tuổi và loại thuốc in trên hộp; thường 1 lần/ngày. Cetirizin, loratadin có dạng siro cho trẻ từ 2 tuổi (một số từ 6 tháng – 1 tuổi theo đơn).', w: 'Cetirizin có thể gây buồn ngủ nhẹ. Không thay thế adrenaline trong sốc phản vệ.' },
    { n: 'Kẽm (kẽm gluconat, kẽm sulfat)', u: 'Bổ sung khi trẻ tiêu chảy.', d: 'Dưới 6 tháng 10 mg/ngày; từ 6 tháng 20 mg/ngày; dùng 10–14 ngày.', w: 'Có thể gây buồn nôn; uống sau ăn.' },
    { n: 'Dung dịch sát khuẩn (povidon iod, cồn 70%), gạc, băng dính, băng chun', u: 'Sơ cứu vết thương, bong gân.', d: 'Rửa vết thương bằng nước sạch trước, sau đó sát khuẩn.', w: 'Không đổ cồn trực tiếp vào vết thương hở lớn.' },
    { n: 'Nhiệt kế điện tử', u: 'Đo nhiệt độ chính xác.', d: 'Đo ở nách 1–2 phút hoặc theo hướng dẫn máy; trẻ dưới 3 tháng đo hậu môn.', w: 'Không dùng nhiệt kế thuỷ ngân (vỡ gây độc). Cảm nhận bằng tay không chính xác.' },
    { n: 'Kem bôi: kẽm oxyd, calamine, vaseline', u: 'Hăm tã, ngứa côn trùng đốt, rôm sảy, nẻ da.', d: 'Bôi lớp mỏng đến dày (hăm tã) nhiều lần/ngày.', w: '' },
    { n: 'Dụng cụ hút mũi, máy đo huyết áp, máy đo SpO2 (nếu có người bệnh mạn tính)', u: 'Chăm sóc trẻ nhỏ; theo dõi người tăng huyết áp, bệnh phổi.', d: '', w: '' }
  ],
  never: [
    'Kháng sinh không có đơn: không có tác dụng với virus (cảm, cúm, đa số viêm họng, tiêu chảy), gây kháng thuốc, tiêu chảy, dị ứng. Không tự dùng lại kháng sinh thừa.',
    'Aspirin cho trẻ dưới 16 tuổi (hội chứng Reye).',
    'Thuốc ho, thuốc cảm phối hợp cho trẻ dưới 2 tuổi.',
    'Corticoid (dexamethason, prednisolon, methylprednisolon) tự mua uống: che lấp triệu chứng, gây loãng xương, đái tháo đường, suy thượng thận, nhiễm trùng nặng. Thuốc nam, thuốc bột "gia truyền" trị khớp, hen, dị ứng thường bị trộn corticoid.',
    'Thuốc nhỏ mắt có corticoid khi chưa khám mắt.',
    'Loperamid cho trẻ dưới 12 tuổi.',
    'Gel bôi lợi có benzocain cho trẻ nhỏ.'
  ]
};

HK.vax = {
  intro: 'Lịch tiêm cơ bản theo Chương trình Tiêm chủng mở rộng (miễn phí) và một số vắc xin dịch vụ được khuyến cáo. Lịch cụ thể có thể thay đổi theo chỉ đạo của Bộ Y tế và loại vắc xin; hãy hỏi cơ sở tiêm chủng.',
  rows: [
    { t: 'Sơ sinh (trong 24 giờ)', v: 'Viêm gan B mũi sơ sinh; Lao (BCG) trong tháng đầu', s: 'TCMR' },
    { t: '6 tuần – 2 tháng', v: '5 trong 1 hoặc 6 trong 1 (bạch hầu, ho gà, uốn ván, viêm gan B, Hib, ± bại liệt) mũi 1; bại liệt uống; Rotavirus (uống) mũi 1; Phế cầu mũi 1', s: 'TCMR + DV' },
    { t: '3 tháng', v: '5/6 trong 1 mũi 2; bại liệt uống; Rotavirus mũi 2; Phế cầu mũi 2', s: 'TCMR + DV' },
    { t: '4 tháng', v: '5/6 trong 1 mũi 3; bại liệt uống; Phế cầu mũi 3 (tuỳ loại)', s: 'TCMR + DV' },
    { t: '5 tháng', v: 'Bại liệt tiêm (IPV)', s: 'TCMR' },
    { t: 'Từ 6 tháng', v: 'Cúm (lần đầu 2 mũi cách 4 tuần, sau đó mỗi năm 1 mũi); Não mô cầu (tuỳ loại)', s: 'DV' },
    { t: '9 tháng', v: 'Sởi mũi 1; Viêm não Nhật Bản (vắc xin dịch vụ có thể từ 9 tháng)', s: 'TCMR' },
    { t: '12 tháng', v: 'Thuỷ đậu mũi 1; Viêm gan A; MMR (sởi – quai bị – rubella) mũi 1; Phế cầu nhắc; Viêm não Nhật Bản mũi 1–2 (TCMR, 2 mũi cách 1–2 tuần)', s: 'TCMR + DV' },
    { t: '18 tháng', v: 'Sởi – Rubella (MR); Bạch hầu – ho gà – uốn ván nhắc (DPT4)', s: 'TCMR' },
    { t: '2 tuổi', v: 'Viêm não Nhật Bản mũi 3 (TCMR); Thương hàn (DV); Phế cầu 23 cho trẻ nguy cơ cao', s: 'TCMR + DV' },
    { t: '4–6 tuổi', v: 'Bạch hầu – ho gà – uốn ván – bại liệt nhắc; MMR mũi 2; Thuỷ đậu mũi 2; Sốt xuất huyết (từ 4 tuổi, 2 mũi cách 3 tháng)', s: 'DV' },
    { t: '9–14 tuổi', v: 'HPV (phòng ung thư cổ tử cung và các bệnh do HPV) cho trẻ gái và trai; Tdap nhắc lúc 9–12 tuổi', s: 'DV' },
    { t: 'Phụ nữ trước & trong thai kỳ', v: 'Trước mang thai: MMR, thuỷ đậu, viêm gan B, HPV (tiêm xong ít nhất 1–3 tháng trước khi có thai). Trong thai kỳ: uốn ván, cúm, Tdap (tuần 27–36)', s: 'TCMR + DV' },
    { t: 'Người lớn', v: 'Cúm hằng năm; Tdap nhắc mỗi 10 năm; viêm gan B nếu chưa có kháng thể; phế cầu và zona từ 50 tuổi; COVID-19 theo khuyến cáo', s: 'DV' }
  ],
  after: [
    'Ở lại theo dõi 30 phút sau tiêm tại cơ sở y tế.',
    'Theo dõi tại nhà 24–48 giờ: sốt nhẹ, quấy khóc, sưng đỏ chỗ tiêm là phản ứng bình thường; hạ sốt bằng paracetamol khi trên 38,5°C.',
    'Không chườm nóng, không đắp lá, khoai tây lên chỗ tiêm; có thể chườm mát.',
    'Đến viện ngay nếu: sốt cao trên 39°C khó hạ, co giật, khóc thét kéo dài trên 3 giờ, li bì, tím tái, khó thở, phát ban toàn thân, sưng lan rộng.'
  ]
};

HK.phones = [
  { n: 'Cấp cứu y tế', v: '115' },
  { n: 'Công an', v: '113' },
  { n: 'Cứu hoả, cứu nạn', v: '114' },
  { n: 'Tổng đài quốc tế (gọi từ di động)', v: '112' }
];

HK.redFlags = {
  tre: [
    'Trẻ dưới 3 tháng sốt từ 38°C.',
    'Li bì, khó đánh thức, lơ mơ, quấy khóc không dỗ được.',
    'Co giật.',
    'Thở nhanh, rút lõm lồng ngực, thở rít, thở rên, tím tái, ngừng thở.',
    'Bỏ bú, không uống được, nôn tất cả mọi thứ.',
    'Dấu hiệu mất nước: mắt trũng, không có nước mắt, không đi tiểu trên 6–8 giờ, thóp lõm.',
    'Ban xuất huyết không mất khi ấn; chảy máu bất thường.',
    'Cứng cổ, thóp phồng, nôn vọt.',
    'Giật mình chới với nhiều lần, run chi, đi loạng choạng.',
    'Đau bụng dữ dội, khóc thét từng cơn, phân có máu, nôn dịch xanh.',
    'Vàng da trong 24 giờ đầu hoặc lan đến lòng bàn tay chân.'
  ],
  lon: [
    'Đau ngực đè nặng trên 15 phút, vã mồ hôi.',
    'Méo miệng, yếu liệt một bên, nói khó, nhìn mờ đột ngột, mất thăng bằng (BE FAST).',
    'Khó thở, nói không thành câu, tím tái.',
    'Đau đầu dữ dội đột ngột như sét đánh; đau đầu kèm sốt cứng cổ.',
    'Lú lẫn, lơ mơ, co giật, ngất.',
    'Nôn ra máu, đi ngoài phân đen, ho ra máu nhiều.',
    'Đau bụng dữ dội, bụng cứng.',
    'Sưng môi, lưỡi, họng, khó thở sau ăn hoặc dùng thuốc (phản vệ).',
    'Sốt cao rét run kèm tụt huyết áp, da nổi vân tím.',
    'Phụ nữ mang thai ra máu, đau bụng, đau đầu nhìn mờ, giảm thai máy.',
    'Có ý định tự tử, tự làm hại bản thân.'
  ]
};
