// Ngân hàng 32 câu hỏi trắc nghiệm chương Polymer — Hoá học 12
const QUESTION_BANK = [
  // --- ĐẠI CƯƠNG POLYMER (10 câu) ---
  {
    id: 1,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer là những hợp chất có phân tử khối rất lớn do nhiều đơn vị nhỏ liên kết với nhau tạo nên. Các đơn vị nhỏ đó được gọi là gì?",
    options: ["Mắt xích", "Nguyên tử", "Gốc tự do", "Phân tử khí"],
    answer: 0,
    explain: "Các đơn vị nhỏ lặp đi lặp lại trong mạch polymer gọi là mắt xích; các phân tử nhỏ ban đầu tham gia phản ứng tạo polymer gọi là monomer."
  },
  {
    id: 2,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Trong công thức của polyethylene (-CH<sub>2</sub>-CH<sub>2</sub>-)<sub>n</sub>, đại lượng n được gọi là gì?",
    options: ["Số nguyên tử carbon", "Hệ số polymer hoá", "Hóa trị của monomer", "Chỉ số khúc xạ"],
    answer: 1,
    explain: "n là hệ số polymer hóa (hay độ polymer hóa), biểu thị số mắt xích trung bình trong một phân tử polymer."
  },
  {
    id: 3,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Điều kiện cần về cấu tạo của monomer để có thể tham gia phản ứng trùng hợp là gì?",
    options: ["Có ít nhất 2 nhóm -OH", "Có liên kết bội (C=C...) hoặc vòng kém bền", "Phải là chất rắn ở nhiệt độ thường", "Phải chứa nguyên tố nitrogen"],
    answer: 1,
    explain: "Monomer tham gia phản ứng trùng hợp phải có liên kết bội (như C=C) hoặc vòng kém bền có thể mở vòng (như caprolactam)."
  },
  {
    id: 4,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Điều kiện cần về cấu tạo của monomer để tham gia phản ứng trùng ngưng là gì?",
    options: ["Chỉ cần có 1 liên kết đôi C=C", "Có ít nhất 2 nhóm chức có khả năng phản ứng", "Phải là hydrocarbon no", "Không chứa nguyên tố oxygen"],
    answer: 1,
    explain: "Phản ứng trùng ngưng đòi hỏi monomer có ít nhất 2 nhóm chức có khả năng phản ứng tạo liên kết và giải phóng phân tử nhỏ (thường là H2O)."
  },
  {
    id: 5,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer nào sau đây thuộc loại polymer thiên nhiên?",
    options: ["Polyethylene (PE)", "Poly(vinyl chloride) (PVC)", "Cellulose", "Nylon-6,6"],
    answer: 2,
    explain: "Cellulose (có trong bông, gỗ, đay) là polymer thiên nhiên; PE, PVC và nylon-6,6 đều là polymer tổng hợp."
  },
  {
    id: 6,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer nào sau đây có cấu trúc mạch phân nhánh?",
    options: ["Amylopectin", "Amylose", "Polyethylene (PE)", "Cao su lưu hoá"],
    answer: 0,
    explain: "Amylopectin (thành phần chính của tinh bột) và glycogen có mạch phân nhánh; amylose và PE mạch không nhánh; cao su lưu hoá có mạng không gian."
  },
  {
    id: 7,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer nào sau đây có cấu trúc mạng không gian?",
    options: ["Tinh bột (amylose)", "Poly(vinyl chloride)", "Cao su lưu hoá", "Cellulose"],
    answer: 2,
    explain: "Cao su lưu hoá (có các cầu nối -S-S-) và nhựa bakelite có cấu trúc mạng không gian bền vững."
  },
  {
    id: 8,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Phản ứng thuỷ phân tinh bột hoặc cellulose trong môi trường acid thuộc loại phản ứng nào của polymer?",
    options: ["Phản ứng cắt mạch polymer", "Phản ứng tăng mạch polymer", "Phản ứng giữ nguyên mạch", "Phản ứng trùng hợp"],
    answer: 0,
    explain: "Thuỷ phân tinh bột/cellulose cắt đứt liên kết glycoside tạo glucose, làm giảm chiều dài mạch nên là phản ứng cắt mạch polymer."
  },
  {
    id: 9,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Phản ứng thuỷ phân poly(vinyl acetate) trong dung dịch NaOH tạo poly(vinyl alcohol) thuộc loại phản ứng nào?",
    options: ["Phản ứng cắt mạch", "Phản ứng giữ nguyên mạch", "Phản ứng khâu mạch", "Phản ứng trùng ngưng"],
    answer: 1,
    explain: "Phản ứng chỉ chuyển nhóm chức ester (-OCOCH3) thành nhóm -OH mà không làm thay đổi mạch chính carbon, gọi là phản ứng giữ nguyên mạch."
  },
  {
    id: 10,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Phát biểu nào sau đây ĐÚNG về tính chất vật lý chung của hầu hết các polymer?",
    options: ["Là chất lỏng, dễ bay hơi", "Có nhiệt độ nóng chảy xác định rất rõ", "Là chất rắn, không bay hơi, không có nhiệt độ nóng chảy xác định", "Tan rất tốt trong nước lạnh"],
    answer: 2,
    explain: "Polymer là hỗn hợp các phân tử có hệ số n khác nhau nên hầu hết là chất rắn, không bay hơi và nóng chảy trong một khoảng nhiệt độ rộng."
  },

  // --- CHẤT DẺO & VẬT LIỆU (11 câu) ---
  {
    id: 11,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Polyethylene (PE) dùng làm túi nilon, màng bọc thực phẩm được điều chế bằng phản ứng trùng hợp monomer nào?",
    options: ["Ethylene (CH<sub>2</sub>=CH<sub>2</sub>)", "Propylene (CH<sub>2</sub>=CH-CH<sub>3</sub>)", "Acetylene (CH≡CH)", "Ethane (CH<sub>3</sub>-CH<sub>3</sub>)"],
    answer: 0,
    explain: "Trùng hợp ethylene (CH2=CH2) ở nhiệt độ, áp suất và xúc tác thích hợp thu được polyethylene (PE)."
  },
  {
    id: 12,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Công thức cấu tạo mắt xích của Poly(vinyl chloride) (PVC) là gì?",
    options: ["-CH<sub>2</sub>-CH<sub>2</sub>-", "-CH<sub>2</sub>-CH(Cl)-", "-CH<sub>2</sub>-CH(CH<sub>3</sub>)-", "-CF<sub>2</sub>-CF<sub>2</sub>-"],
    answer: 1,
    explain: "PVC được trùng hợp từ vinyl chloride (CH2=CH-Cl), tạo nên mắt xích -CH2-CH(Cl)-."
  },
  {
    id: 13,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Polypropylene (PP) có độ bền cơ học cao, chịu nhiệt tốt hơn PE, được tổng hợp từ monomer nào?",
    options: ["Ethylene", "Propylene", "Buta-1,3-diene", "Styrene"],
    answer: 1,
    explain: "Trùng hợp propylene (CH2=CH-CH3) tạo thành polypropylene (PP), thường dùng làm hộp đựng thực phẩm chịu nhiệt."
  },
  {
    id: 14,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Polystyrene (PS) dùng làm hộp xốp, vỏ thiết bị điện tử được trùng hợp từ chất nào?",
    options: ["Vinylbenzene (Styrene)", "Vinyl acetate", "Methyl methacrylate", "Tetrafluoroethylene"],
    answer: 0,
    explain: "Styrene (C6H5-CH=CH2) trùng hợp tạo polystyrene (PS)."
  },
  {
    id: 15,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Poly(methyl methacrylate) (PMMA) trong suốt, truyền sáng tốt, dùng làm thuỷ tinh hữu cơ được điều chế từ monomer nào?",
    options: ["Methyl acrylate", "Methyl methacrylate", "Vinyl acetate", "Acrylic acid"],
    answer: 1,
    explain: "Trùng hợp methyl methacrylate (CH2=C(CH3)-COOCH3) tạo PMMA (thuỷ tinh hữu cơ Plexiglas)."
  },
  {
    id: 16,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Polymer nào sau đây bền nhiệt, bền hoá chất rất cao, thường dùng để tráng lớp chống dính trên chảo?",
    options: ["Polystyrene (PS)", "Poly(tetrafluoroethylene) (Teflon)", "Poly(vinyl chloride) (PVC)", "Polypropylene (PP)"],
    answer: 1,
    explain: "Teflon (-CF2-CF2-)n có liên kết C-F rất bền, chịu nhiệt và chống dính vượt trội."
  },
  {
    id: 17,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Polymer nào sau đây được điều chế bằng phản ứng trùng ngưng?",
    options: ["Polyethylene (PE)", "Poly(vinyl chloride) (PVC)", "Poly(phenol-formaldehyde) (PPF)", "Polystyrene (PS)"],
    answer: 2,
    explain: "PPF (nhựa novolac, bakelite) được điều chế bằng phản ứng trùng ngưng giữa phenol và formaldehyde; PE, PVC, PS đều là trùng hợp."
  },
  {
    id: 18,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Đặc điểm nổi bật của chất dẻo nhiệt dẻo (như PE, PP, PVC) là gì?",
    options: ["Không nóng chảy khi đun nóng", "Nóng chảy khi đun nóng, đóng rắn khi nguội và tái chế được", "Luôn có cấu trúc mạng không gian", "Chỉ tan trong nước sôi"],
    answer: 1,
    explain: "Nhựa nhiệt dẻo có mạch không phân nhánh/ít nhánh, mềm chảy khi đun nóng và đóng rắn lại khi nguội nên có thể tái chế."
  },
  {
    id: 19,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Vật liệu composite thường được cấu tạo từ hai thành phần chính nào?",
    options: ["Vật liệu nền và vật liệu cốt", "Kim loại kiềm và muối ăn", "Nước cất và tinh bột", "Khí hiếm và dung môi hữu cơ"],
    answer: 0,
    explain: "Composite gồm vật liệu nền (thường là polymer) liên kết với vật liệu cốt (sợi thuỷ tinh, sợi carbon, bột gỗ...) giúp tăng độ bền."
  },
  {
    id: 20,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Keo dán epoxy (keo 2 thành phần) có độ kết dính rất cao gồm nhựa epoxy và thành phần thứ hai là gì?",
    options: ["Nước vôi trong", "Chất đóng rắn (thường là amine)", "Khí CO<sub>2</sub>", "Dầu khoáng"],
    answer: 1,
    explain: "Khi trộn nhựa epoxy với chất đóng rắn (amine), phản ứng tạo mạng lưới không gian giúp keo đông cứng và bám dính cực chắc."
  },
  {
    id: 21,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Ký hiệu tái chế nhựa số 1 (PET) thường in dưới đáy chai nước khoáng là viết tắt của polymer nào?",
    options: ["Polyethylene thường", "Poly(ethylene terephthalate)", "Polypropylene tổng hợp", "Polystyrene tinh khiết"],
    answer: 1,
    explain: "PET là viết tắt của Poly(ethylene terephthalate), thuộc nhóm polyester, rất phổ biến để sản xuất chai nước uống."
  },

  // --- TƠ & CAO SU (11 câu) ---
  {
    id: 22,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Nylon-6,6 được tổng hợp bằng phản ứng trùng ngưng giữa hai monomer nào?",
    options: ["Hexamethylenediamine và adipic acid", "Ethylene và styrene", "Caprolactam và nước", "Acrylonitrile và buta-1,3-diene"],
    answer: 0,
    explain: "Nylon-6,6 (6 carbon mỗi monomer) tạo thành từ phản ứng trùng ngưng hexamethylenediamine và adipic acid."
  },
  {
    id: 23,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Tơ nitron (olon) dai, giữ nhiệt tốt dùng dệt áo len ấm được điều chế bằng phản ứng trùng hợp monomer nào?",
    options: ["Vinyl chloride", "Acrylonitrile (CH<sub>2</sub>=CH-CN)", "Styrene", "Isoprene"],
    answer: 1,
    explain: "Trùng hợp acrylonitrile (vinyl cyanide, CH2=CH-CN) tạo polyacrylonitrile, dùng kéo sợi thành tơ nitron (olon)."
  },
  {
    id: 24,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cặp tơ nào sau đây đều thuộc loại tơ bán tổng hợp (tơ nhân tạo)?",
    options: ["Tơ tằm và bông", "Tơ visco và tơ cellulose acetate", "Nylon-6,6 và tơ nitron", "Tơ capron và len"],
    answer: 1,
    explain: "Tơ visco và tơ cellulose acetate được chế biến hoá học từ polymer thiên nhiên (cellulose) nên gọi là tơ bán tổng hợp."
  },
  {
    id: 25,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Loại tơ nào sau đây có nguồn gốc thiên nhiên từ động vật (chứa liên kết peptide -CO-NH-)?",
    options: ["Tơ tằm", "Tơ visco", "Tơ nitron", "Tơ capron"],
    answer: 0,
    explain: "Tơ tằm (và len lông cừu) là tơ thiên nhiên có bản chất protein nên chứa các liên kết peptide -CO-NH-."
  },
  {
    id: 26,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Loại tơ nào sau đây thuộc nhóm tơ polyamide?",
    options: ["Tơ nitron", "Tơ visco", "Nylon-6,6", "Tơ lapsan"],
    answer: 2,
    explain: "Nylon-6,6 và capron (nylon-6) chứa nhiều nhóm amide (-CO-NH-) trong mạch nên thuộc nhóm tơ polyamide."
  },
  {
    id: 27,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Tơ capron (nylon-6) có thể được điều chế bằng phản ứng trùng hợp mở vòng chất nào sau đây?",
    options: ["Caprolactam", "Adipic acid", "Acrylonitrile", "Vinyl acetate"],
    answer: 0,
    explain: "Tơ capron (-NH-(CH2)5-CO-)n được điều chế bằng trùng hợp mở vòng caprolactam hoặc trùng ngưng ε-aminocaproic acid."
  },
  {
    id: 28,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cao su thiên nhiên có thành phần chính là polymer của monomer nào?",
    options: ["Buta-1,3-diene", "Isoprene (2-methylbuta-1,3-diene)", "Chloroprene", "Ethylene"],
    answer: 1,
    explain: "Cao su thiên nhiên là cis-1,4-polyisoprene, gồm các mắt xích isoprene (-CH2-C(CH3)=CH-CH2-)n."
  },
  {
    id: 29,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cao su buna được tổng hợp bằng phản ứng trùng hợp monomer nào (xúc tác Na)?",
    options: ["Buta-1,3-diene", "Isoprene", "Propylene", "Styrene"],
    answer: 0,
    explain: "Trùng hợp buta-1,3-diene (CH2=CH-CH=CH2) với xúc tác Na tạo cao su buna."
  },
  {
    id: 30,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cao su buna-S có tính đàn hồi cao, dùng làm lốp xe được tổng hợp bằng đồng trùng hợp buta-1,3-diene với chất nào?",
    options: ["Lưu huỳnh (S)", "Styrene", "Acrylonitrile", "Chloroprene"],
    answer: 1,
    explain: "Chữ S trong buna-S là viết tắt của Styrene (đồng trùng hợp buta-1,3-diene và styrene), không phải lưu huỳnh!"
  },
  {
    id: 31,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cao su buna-N có tính chống dầu rất tốt được tổng hợp bằng đồng trùng hợp buta-1,3-diene với chất nào?",
    options: ["Acrylonitrile", "Khí Nitrogen (N<sub>2</sub>)", "Aniline", "Methylamine"],
    answer: 0,
    explain: "Cao su buna-N được điều chế bằng đồng trùng hợp buta-1,3-diene với acrylonitrile (CH2=CH-CN)."
  },
  {
    id: 32,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Quá trình lưu hoá cao su (đun cao su với lưu huỳnh) tạo ra các cầu nối -S-S- thuộc loại phản ứng nào?",
    options: ["Phản ứng cắt mạch polymer", "Phản ứng tăng mạch (khâu mạch) polymer", "Phản ứng giữ nguyên mạch", "Phản ứng xà phòng hoá"],
    answer: 1,
    explain: "Lưu hoá cao su tạo cầu nối disulfide (-S-S-) nối các mạch cao su thành mạng không gian, là phản ứng tăng mạch (khâu mạch)."
  }
];

module.exports = { QUESTION_BANK };
