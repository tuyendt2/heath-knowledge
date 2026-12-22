// Dữ liệu dùng chung: chuyên khoa và kho bệnh.
// Mỗi file data/*.js gọi HK.add([...]) để thêm bệnh.
// Khoá của một bệnh:
//  id  mã (chữ thường, số, gạch nối)      n   tên bệnh
//  en  tên khác / tiếng Anh               c   mã chuyên khoa
//  a   đối tượng: 't' trẻ em, 'l' người lớn, 'tl' cả hai
//  s   tóm tắt                            ca  nguyên nhân
//  me  cơ chế bệnh sinh                   sy  triệu chứng
//  dx  phân biệt / chẩn đoán              ho  chăm sóc tại nhà
//  md  thuốc và lưu ý dùng thuốc          er  cấp cứu ngay
//  dr  đi khám sớm (trong 24–48 giờ)       pv  phòng ngừa
//  nu  dinh dưỡng
//  nc  true: bài nhạy cảm, ẩn khỏi danh sách và tìm kiếm chung, chỉ hiện trong chuyên khoa của nó
// Chuyên khoa có nc: true thì mọi bài trong đó đều coi là nhạy cảm.
window.HK = {
  cats: [
    { id: 'ho-hap', n: 'Hô hấp', col: '#2563eb' },
    { id: 'tmh', n: 'Tai mũi họng', col: '#0891b2' },
    { id: 'mat', n: 'Mắt', col: '#7c3aed' },
    { id: 'da', n: 'Da liễu – Dị ứng', col: '#db2777' },
    { id: 'nhiem', n: 'Truyền nhiễm', col: '#dc2626' },
    { id: 'tieu-hoa', n: 'Tiêu hoá', col: '#ea580c' },
    { id: 'xuong', n: 'Cơ xương khớp', col: '#65a30d' },
    { id: 'tim', n: 'Tim mạch – Chuyển hoá', col: '#be123c' },
    { id: 'than-kinh', n: 'Thần kinh – Tâm thần', col: '#4f46e5' },
    { id: 'than', n: 'Thận – Tiết niệu', col: '#0d9488' },
    { id: 'nhi', n: 'Nhi – Sơ sinh', col: '#f59e0b' },
    { id: 'rang', n: 'Răng miệng', col: '#0284c7' },
    { id: 'phu', n: 'Sản phụ khoa', col: '#c026d3', nc: true }
  ],
  d: [],
  add(list) { this.d.push(...list); }
};
