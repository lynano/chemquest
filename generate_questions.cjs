const fs = require('fs');

const elements = [
  { name: "Hydrogen", symbol: "H", z: 1, group: 1, period: 1, clue: "Nguyên tử của tôi nhẹ nhất và đơn giản nhất, chỉ có 1 electron. Tôi là nhiên liệu của các vì sao và là tương lai của năng lượng sạch." },
  { name: "Helium", symbol: "He", z: 2, group: 18, period: 1, clue: "Tôi có 2 electron lớp ngoài cùng nhưng lại thuộc nhóm khí hiếm. Tôi làm bóng bay bay lên và thay đổi giọng nói của bạn." },
  { name: "Lithium", symbol: "Li", z: 3, group: 1, period: 2, clue: "Tôi là kim loại kiềm nhẹ nhất, nằm ở chu kỳ 2. Pin điện thoại và xe điện của bạn không thể thiếu tôi." },
  { name: "Beryllium", symbol: "Be", z: 4, group: 2, period: 2, clue: "Tôi là kim loại kiềm thổ, nguyên tử có 4 proton. Tôi được dùng trong cửa sổ ống tia X và hợp kim hàng không vũ trụ." },
  { name: "Boron", symbol: "B", z: 5, group: 13, period: 2, clue: "Tôi là một á kim ở chu kỳ 2. Hợp chất của tôi có trong thuốc nhỏ mắt và thủy tinh chịu nhiệt (borosilicate)." },
  { name: "Carbon", symbol: "C", z: 6, group: 14, period: 2, clue: "Tôi có 4 electron hóa trị, là nền tảng của sự sống hữu cơ. Tôi có thể mềm như than chì hoặc cứng như kim cương." },
  { name: "Nitrogen", symbol: "N", z: 7, group: 15, period: 2, clue: "Tôi chiếm 78% bầu khí quyển Trái Đất. Nguyên tử của tôi có 5 electron lớp ngoài cùng. Tôi rất quan trọng trong phân bón." },
  { name: "Oxygen", symbol: "O", z: 8, group: 16, period: 2, clue: "Sự sống cần tôi để hô hấp. Tôi có độ âm điện lớn thứ hai trong bảng tuần hoàn và chiếm khoảng 21% không khí." },
  { name: "Fluorine", symbol: "F", z: 9, group: 17, period: 2, clue: "Tôi là phi kim hoạt động mạnh nhất, độ âm điện lớn nhất. Tôi có mặt trong kem đánh răng để bảo vệ men răng." },
  { name: "Neon", symbol: "Ne", z: 10, group: 18, period: 2, clue: "Tôi là khí hiếm kết thúc chu kỳ 2 với cấu hình electron bền vững. Tên tôi gắn liền với những biển quảng cáo phát sáng rực rỡ." },
  { name: "Sodium", symbol: "Na", z: 11, group: 1, period: 3, clue: "Tôi là kim loại kiềm chu kỳ 3, phản ứng mãnh liệt với nước. Hợp chất của tôi với chlorine là muối ăn hàng ngày." },
  { name: "Magnesium", symbol: "Mg", z: 12, group: 2, period: 3, clue: "Tôi có 2 electron ở lớp ngoài cùng (chu kỳ 3). Tôi cháy với ngọn lửa trắng chói lòa và là thành phần trung tâm của diệp lục." },
  { name: "Aluminium", symbol: "Al", z: 13, group: 13, period: 3, clue: "Tôi là kim loại phổ biến nhất trong vỏ Trái Đất, có 3 electron hóa trị. Tôi nhẹ, bền và được dùng làm vỏ máy bay, lon nước." },
  { name: "Silicon", symbol: "Si", z: 14, group: 14, period: 3, clue: "Tôi là á kim quan trọng nhất cho kỷ nguyên công nghệ, nằm ngay dưới Carbon. Tôi là thành phần chính của cát và vi mạch máy tính." },
  { name: "Phosphorus", symbol: "P", z: 15, group: 15, period: 3, clue: "Tôi có các dạng thù hình trắng và đỏ. Nằm ở nhóm VA, tôi có mặt trong xương, DNA và cả đầu que diêm." },
  { name: "Sulfur", symbol: "S", z: 16, group: 16, period: 3, clue: "Tôi là phi kim màu vàng, có 6 electron hóa trị. Hợp chất của tôi thường có mùi trứng thối, nhưng tôi rất cần cho công nghiệp hóa chất." },
  { name: "Chlorine", symbol: "Cl", z: 17, group: 17, period: 3, clue: "Tôi là một halogen dạng khí màu vàng lục. Tôi được dùng để khử trùng nước hồ bơi và là một nửa của muối ăn." },
  { name: "Argon", symbol: "Ar", z: 18, group: 18, period: 3, clue: "Tôi là khí hiếm phổ biến nhất trong khí quyển. Với lớp vỏ electron bão hòa, tôi bảo vệ dây tóc bóng đèn khỏi bị cháy." },
  { name: "Potassium", symbol: "K", z: 19, group: 1, period: 4, clue: "Tôi là kim loại kiềm đầu tiên của chu kỳ 4. Cơ thể bạn cần tôi để truyền tín hiệu thần kinh, và tôi có nhiều trong quả chuối." },
  { name: "Calcium", symbol: "Ca", z: 20, group: 2, period: 4, clue: "Tôi là kim loại kiềm thổ có 20 proton. Tôi là thành phần chính tạo nên độ cứng của xương, răng và đá vôi." },
  { name: "Scandium", symbol: "Sc", z: 21, group: 3, period: 4, clue: "Tôi là kim loại chuyển tiếp đầu tiên trong bảng tuần hoàn (chu kỳ 4). Tôi thường được hợp kim với nhôm cho khung xe đạp thể thao." },
  { name: "Titanium", symbol: "Ti", z: 22, group: 4, period: 4, clue: "Tôi có cấu hình [Ar] 3d2 4s2. Tôi nhẹ như nhôm nhưng cứng như thép, tương thích sinh học cao nên dùng làm khớp xương nhân tạo." },
  { name: "Vanadium", symbol: "V", z: 23, group: 5, period: 4, clue: "Nguyên tử của tôi có 3 electron độc thân ở phân lớp 3d. Tôi được thêm vào thép để tạo ra các công cụ sắc bén và cờ lê siêu bền." },
  { name: "Chromium", symbol: "Cr", z: 24, group: 6, period: 4, clue: "Tôi có cấu hình electron bất thường [Ar] 3d5 4s1. Tôi mang lại độ bóng và khả năng chống gỉ cho thép không gỉ (inox)." },
  { name: "Manganese", symbol: "Mn", z: 25, group: 7, period: 4, clue: "Tôi có 5 electron độc thân ở phân lớp 3d. Hợp chất của tôi (như thuốc tím) là chất oxi hóa mạnh, tôi cũng làm cứng thép." },
  { name: "Iron", symbol: "Fe", z: 26, group: 8, period: 4, clue: "Tôi là kim loại chuyển tiếp có tính từ mạnh. Hạt nhân của tôi bền vững nhất. Tôi mang oxy trong máu của bạn (hemoglobin)." },
  { name: "Cobalt", symbol: "Co", z: 27, group: 9, period: 4, clue: "Tôi nằm giữa Sắt và Niken. Hợp chất của tôi tạo ra màu xanh lam tuyệt đẹp cho gốm sứ và thủy tinh, và tôi có trong vitamin B12." },
  { name: "Nickel", symbol: "Ni", z: 28, group: 10, period: 4, clue: "Tôi là kim loại có từ tính, cấu hình [Ar] 3d8 4s2. Tôi được dùng để mạ chống gỉ và làm lõi của nhiều loại đồng xu." },
  { name: "Copper", symbol: "Cu", z: 29, group: 11, period: 4, clue: "Tôi có cấu hình bất thường [Ar] 3d10 4s1. Tôi có màu đỏ đặc trưng, dẫn điện cực tốt nên là thành phần chính của dây điện." },
  { name: "Zinc", symbol: "Zn", z: 30, group: 12, period: 4, clue: "Tôi kết thúc dãy kim loại chuyển tiếp thứ nhất với phân lớp 3d đã điền đầy. Tôi được dùng để mạ kẽm bảo vệ sắt khỏi rỉ sét." },
  { name: "Gallium", symbol: "Ga", z: 31, group: 13, period: 4, clue: "Tôi nằm ngay dưới Nhôm. Tôi có nhiệt độ nóng chảy thấp đến mức có thể tan chảy ngay trong lòng bàn tay bạn." },
  { name: "Germanium", symbol: "Ge", z: 32, group: 14, period: 4, clue: "Tôi là một á kim mà Mendeleev đã dự đoán trước là 'eka-silicon'. Tôi là vật liệu bán dẫn quan trọng trong các transistor đầu tiên." },
  { name: "Arsenic", symbol: "As", z: 33, group: 15, period: 4, clue: "Tôi là một á kim nổi tiếng vì độc tính cao, từng được mệnh danh là 'vua của các loại độc dược'. Tuy nhiên, tôi cũng dùng trong chất bán dẫn." },
  { name: "Selenium", symbol: "Se", z: 34, group: 16, period: 4, clue: "Tôi nằm dưới Lưu huỳnh. Tôi có tính quang dẫn (dẫn điện khi có ánh sáng chiếu vào), được dùng trong máy photocopy." },
  { name: "Bromine", symbol: "Br", z: 35, group: 17, period: 4, clue: "Tôi là halogen duy nhất tồn tại ở dạng chất lỏng màu đỏ nâu ở điều kiện thường. Hợp chất của tôi từng dùng làm thuốc an thần." },
  { name: "Krypton", symbol: "Kr", z: 36, group: 18, period: 4, clue: "Tôi là khí hiếm kết thúc chu kỳ 4. Tên tôi có nghĩa là 'kẻ ẩn giấu'. Tôi được dùng trong đèn flash nhiếp ảnh tốc độ cao." },
  { name: "Rubidium", symbol: "Rb", z: 37, group: 1, period: 5, clue: "Tôi là kim loại kiềm chu kỳ 5, bốc cháy tự phát trong không khí. Tên tôi xuất phát từ màu đỏ sẫm trong quang phổ phát xạ." },
  { name: "Strontium", symbol: "Sr", z: 38, group: 2, period: 5, clue: "Tôi là kim loại kiềm thổ nằm dưới Canxi. Khi cháy, tôi tạo ra ngọn lửa màu đỏ rực rỡ, rất được ưa chuộng trong pháo hoa." },
  { name: "Yttrium", symbol: "Y", z: 39, group: 3, period: 5, clue: "Tôi là kim loại chuyển tiếp chu kỳ 5. Tên tôi được đặt theo một ngôi làng ở Thụy Điển. Tôi được dùng làm chất phát quang đỏ trong TV màu cũ." },
  { name: "Zirconium", symbol: "Zr", z: 40, group: 4, period: 5, clue: "Tôi nằm dưới Titanium. Tinh thể oxit của tôi (Cubic Zirconia) lấp lánh và thường được dùng làm kim cương nhân tạo." },
  { name: "Niobium", symbol: "Nb", z: 41, group: 5, period: 5, clue: "Tôi là kim loại chuyển tiếp thường đi kèm với Tantalum. Tôi được dùng để chế tạo nam châm siêu dẫn trong máy MRI." },
  { name: "Molybdenum", symbol: "Mo", z: 42, group: 6, period: 5, clue: "Tôi có cấu hình [Kr] 4d5 5s1. Tôi chịu nhiệt cực tốt và được dùng làm điện cực, cũng như hợp kim thép độ bền cao." },
  { name: "Technetium", symbol: "Tc", z: 43, group: 7, period: 5, clue: "Tôi là nguyên tố nhân tạo đầu tiên, không có đồng vị nào bền. Tôi được sử dụng rộng rãi trong y học hạt nhân để chẩn đoán hình ảnh." },
  { name: "Ruthenium", symbol: "Ru", z: 44, group: 8, period: 5, clue: "Tôi thuộc nhóm bạch kim. Tên tôi bắt nguồn từ tên gọi tiếng Latin của nước Nga. Tôi được dùng làm chất xúc tác và hợp kim chống mài mòn." },
  { name: "Rhodium", symbol: "Rh", z: 45, group: 9, period: 5, clue: "Tôi là một trong những kim loại quý giá nhất thế giới. Tôi phản xạ ánh sáng cực tốt và là thành phần chính trong bộ lọc khí thải ô tô." },
  { name: "Palladium", symbol: "Pd", z: 46, group: 10, period: 5, clue: "Tôi có cấu hình electron đặc biệt [Kr] 4d10. Tôi có khả năng hấp thụ khí Hydrogen gấp 900 lần thể tích của chính mình." },
  { name: "Silver", symbol: "Ag", z: 47, group: 11, period: 5, clue: "Tôi là kim loại dẫn điện và dẫn nhiệt tốt nhất trong tất cả các nguyên tố. Tôi được dùng làm đồ trang sức và phim ảnh truyền thống." },
  { name: "Cadmium", symbol: "Cd", z: 48, group: 12, period: 5, clue: "Tôi nằm dưới Kẽm, có độc tính cao. Tôi từng được dùng phổ biến trong pin sạc Ni-Cd và bột màu vàng cho sơn." },
  { name: "Indium", symbol: "In", z: 49, group: 13, period: 5, clue: "Tôi là kim loại mềm đến mức có thể cắn để lại dấu răng. Oxit của tôi (ITO) trong suốt và dẫn điện, dùng cho màn hình cảm ứng." },
  { name: "Tin", symbol: "Sn", z: 50, group: 14, period: 5, clue: "Tôi nằm dưới Germanium. Tôi không độc, chống ăn mòn tốt nên được dùng để tráng lên thép làm vỏ hộp thực phẩm (hộp thiếc)." },
  { name: "Antimony", symbol: "Sb", z: 51, group: 15, period: 5, clue: "Tôi là một á kim. Ký hiệu hóa học của tôi bắt nguồn từ tên gọi 'Stibium'. Tôi được thêm vào chì để làm cứng ắc quy." },
  { name: "Tellurium", symbol: "Te", z: 52, group: 16, period: 5, clue: "Tôi là á kim có tính chất hóa học giống Lưu huỳnh. Tên tôi có nghĩa là 'Trái Đất'. Tôi được dùng trong đĩa CD/DVD có thể ghi lại." },
  { name: "Iodine", symbol: "I", z: 53, group: 17, period: 5, clue: "Tôi là halogen dạng rắn màu đen tím, dễ thăng hoa thành khí màu tím. Tuyến giáp của bạn rất cần tôi để hoạt động bình thường." },
  { name: "Xenon", symbol: "Xe", z: 54, group: 18, period: 5, clue: "Tôi là khí hiếm nhưng lại là khí hiếm đầu tiên được tạo ra hợp chất hóa học. Tôi phát ra ánh sáng xanh sáng chói trong đèn flash." },
  { name: "Caesium", symbol: "Cs", z: 55, group: 1, period: 6, clue: "Tôi là kim loại kiềm hoạt động cực mạnh, nóng chảy ở 28°C. Tần số dao động của nguyên tử tôi được dùng để định nghĩa 1 giây trong đồng hồ nguyên tử." },
  { name: "Barium", symbol: "Ba", z: 56, group: 2, period: 6, clue: "Tôi là kim loại kiềm thổ nặng. Hợp chất sulfat của tôi cản tia X rất tốt, được dùng làm 'bữa ăn' cho bệnh nhân trước khi chụp X-quang dạ dày." },
  { name: "Lanthanum", symbol: "La", z: 57, group: 3, period: 6, clue: "Tôi là nguyên tố mở đầu cho một họ gồm 15 nguyên tố đất hiếm. Tôi được dùng trong thấu kính máy ảnh cao cấp và đá lửa." },
  { name: "Cerium", symbol: "Ce", z: 58, group: "Lanthanide", period: 6, clue: "Tôi là nguyên tố đất hiếm phổ biến nhất. Tôi được dùng trong lò nướng tự làm sạch và là thành phần chính của đá lửa bật lửa." },
  { name: "Praseodymium", symbol: "Pr", z: 59, group: "Lanthanide", period: 6, clue: "Tên tôi có nghĩa là 'sinh đôi màu xanh lá cây'. Tôi được dùng cùng với Neodymium để làm kính bảo hộ cho thợ hàn." },
  { name: "Neodymium", symbol: "Nd", z: 60, group: "Lanthanide", period: 6, clue: "Tôi nổi tiếng vì tạo ra những nam châm vĩnh cửu mạnh nhất thế giới, không thể thiếu trong tai nghe, ổ cứng và động cơ xe điện." },
  { name: "Promethium", symbol: "Pm", z: 61, group: "Lanthanide", period: 6, clue: "Tôi là nguyên tố duy nhất trong họ Lanthan không có đồng vị bền. Tên tôi được đặt theo vị thần đánh cắp lửa cho loài người." },
  { name: "Samarium", symbol: "Sm", z: 62, group: "Lanthanide", period: 6, clue: "Tôi hợp kim với Cobalt để tạo ra nam châm vĩnh cửu chịu nhiệt độ cao, dùng trong guitar điện và tai nghe cao cấp." },
  { name: "Europium", symbol: "Eu", z: 63, group: "Lanthanide", period: 6, clue: "Tôi là nguyên tố phát quang mạnh nhất họ Lanthan. Tôi tạo ra màu đỏ trong màn hình TV CRT và được dùng làm dấu chống giả trên tờ tiền Euro." },
  { name: "Gadolinium", symbol: "Gd", z: 64, group: "Lanthanide", period: 6, clue: "Tôi có tính từ tính đặc biệt, được sử dụng làm chất cản quang tiêm vào mạch máu để tăng độ nét cho hình ảnh chụp MRI." },
  { name: "Terbium", symbol: "Tb", z: 65, group: "Lanthanide", period: 6, clue: "Tôi là một nguyên tố đất hiếm. Tôi phát ra ánh sáng màu xanh lục rực rỡ, được dùng trong màn hình TV và đèn huỳnh quang." },
  { name: "Dysprosium", symbol: "Dy", z: 66, group: "Lanthanide", period: 6, clue: "Tên tôi có nghĩa là 'khó tiếp cận'. Tôi được thêm vào nam châm Neodymium để giúp chúng không bị mất từ tính ở nhiệt độ cao." },
  { name: "Holmium", symbol: "Ho", z: 67, group: "Lanthanide", period: 6, clue: "Tôi có từ tính cao nhất trong tất cả các nguyên tố tự nhiên. Tôi được dùng trong laser y tế để tán sỏi và phẫu thuật mắt." },
  { name: "Erbium", symbol: "Er", z: 68, group: "Lanthanide", period: 6, clue: "Ion của tôi phát ra ánh sáng hồng, nhưng quan trọng hơn, tôi được dùng làm bộ khuếch đại tín hiệu quang học trong cáp quang internet." },
  { name: "Thulium", symbol: "Tm", z: 69, group: "Lanthanide", period: 6, clue: "Tôi là nguyên tố đất hiếm hiếm nhất (trừ Promethium). Tôi được dùng trong máy X-quang di động không cần nguồn điện." },
  { name: "Ytterbium", symbol: "Yb", z: 70, group: "Lanthanide", period: 6, clue: "Tôi là nguyên tố thứ 4 được đặt tên theo làng Ytterby. Tôi được dùng trong đồng hồ nguyên tử thế hệ mới có độ chính xác cực cao." },
  { name: "Lutetium", symbol: "Lu", z: 71, group: "Lanthanide", period: 6, clue: "Tôi là nguyên tố cuối cùng của họ Lanthan, lớp 4f đã điền đầy. Tôi đắt đỏ và được dùng trong máy quét PET trong y tế." },
  { name: "Hafnium", symbol: "Hf", z: 72, group: 4, period: 6, clue: "Tôi nằm ngay dưới Zirconium và có tính chất cực kỳ giống nó. Tôi hấp thụ neutron rất tốt nên dùng làm thanh điều khiển lò phản ứng hạt nhân." },
  { name: "Tantalum", symbol: "Ta", z: 73, group: 5, period: 6, clue: "Tôi chống ăn mòn cực tốt. Tôi là thành phần không thể thiếu để làm các tụ điện siêu nhỏ trong điện thoại di động của bạn." },
  { name: "Tungsten", symbol: "W", z: 74, group: 6, period: 6, clue: "Tôi có nhiệt độ nóng chảy cao nhất trong tất cả các kim loại (3422°C). Ký hiệu của tôi là W (Wolfram), tôi làm dây tóc bóng đèn sợi đốt." },
  { name: "Rhenium", symbol: "Re", z: 75, group: 7, period: 6, clue: "Tôi là một trong những nguyên tố hiếm nhất vỏ Trái Đất. Tôi được hợp kim với Niken để làm cánh tuabin động cơ máy bay phản lực." },
  { name: "Osmium", symbol: "Os", z: 76, group: 8, period: 6, clue: "Tôi là nguyên tố có khối lượng riêng lớn nhất (đậm đặc nhất) trong tự nhiên. Tôi từng được dùng làm ngòi bút máy cao cấp." },
  { name: "Iridium", symbol: "Ir", z: 77, group: 9, period: 6, clue: "Tôi là kim loại chống ăn mòn tốt nhất. Một lớp mỏng của tôi trên toàn cầu là bằng chứng cho vụ va chạm thiên thạch làm tuyệt chủng khủng long." },
  { name: "Platinum", symbol: "Pt", z: 78, group: 10, period: 6, clue: "Tôi là kim loại quý màu trắng bạc. Tôi là chất xúc tác tuyệt vời, dùng trong bộ lọc khí thải ô tô và làm đồ trang sức đắt tiền." },
  { name: "Gold", symbol: "Au", z: 79, group: 11, period: 6, clue: "Tôi là kim loại quý có màu vàng đặc trưng, không bị gỉ sét. Tôi dễ dát mỏng nhất và là biểu tượng của sự giàu có từ thời cổ đại." },
  { name: "Mercury", symbol: "Hg", z: 80, group: 12, period: 6, clue: "Tôi là kim loại duy nhất ở dạng lỏng ở nhiệt độ phòng. Tôi rất độc và từng được dùng phổ biến trong nhiệt kế." },
  { name: "Thallium", symbol: "Tl", z: 81, group: 13, period: 6, clue: "Tôi nằm dưới Indium, là một kim loại cực độc. Hợp chất của tôi từng được dùng làm thuốc diệt chuột và là 'vũ khí' trong nhiều tiểu thuyết trinh thám." },
  { name: "Lead", symbol: "Pb", z: 82, group: 14, period: 6, clue: "Tôi là kim loại nặng, mềm, cản tia bức xạ rất tốt nên dùng làm áo giáp X-quang. Tôi là sản phẩm phân rã cuối cùng của nhiều chuỗi phóng xạ." },
  { name: "Bismuth", symbol: "Bi", z: 83, group: 15, period: 6, clue: "Tôi là nguyên tố nặng nhất có đồng vị gần như bền vững. Tinh thể của tôi có cấu trúc bậc thang với màu sắc cầu vồng tuyệt đẹp. Tôi có trong thuốc đau dạ dày." },
  { name: "Polonium", symbol: "Po", z: 84, group: 16, period: 6, clue: "Tôi là nguyên tố phóng xạ do Marie Curie phát hiện và đặt tên theo quê hương Ba Lan của bà. Tôi cực kỳ độc hại." },
  { name: "Astatine", symbol: "At", z: 85, group: 17, period: 6, clue: "Tôi là halogen nặng nhất và là nguyên tố hiếm nhất tồn tại tự nhiên trên Trái Đất. Tôi có tính phóng xạ mạnh." },
  { name: "Radon", symbol: "Rn", z: 86, group: 18, period: 6, clue: "Tôi là khí hiếm nặng nhất và có tính phóng xạ. Tôi sinh ra từ sự phân rã của Uranium trong lòng đất và có thể tích tụ trong tầng hầm nhà bạn." },
  { name: "Francium", symbol: "Fr", z: 87, group: 1, period: 7, clue: "Tôi là kim loại kiềm cuối cùng, nằm ở chu kỳ 7. Tôi có tính phóng xạ cực mạnh và độ âm điện thấp nhất bảng tuần hoàn." },
  { name: "Radium", symbol: "Ra", z: 88, group: 2, period: 7, clue: "Tôi là kim loại kiềm thổ phóng xạ do vợ chồng Curie phát hiện. Tôi từng được dùng làm sơn phát sáng trên mặt đồng hồ trước khi người ta biết tôi nguy hiểm." },
  { name: "Actinium", symbol: "Ac", z: 89, group: 3, period: 7, clue: "Tôi là nguyên tố mở đầu cho họ Actinide phóng xạ. Tôi phát sáng trong bóng tối với màu xanh lam nhạt do bức xạ mạnh." },
  { name: "Thorium", symbol: "Th", z: 90, group: "Actinide", period: 7, clue: "Tôi là nguyên tố phóng xạ họ Actinide. Tôi được coi là nhiên liệu hạt nhân an toàn và dồi dào hơn Uranium cho các lò phản ứng tương lai." }
];

function generateOptions(correctElement) {
  const options = new Set();
  options.add(correctElement.name);
  while (options.size < 4) {
    const randomElement = elements[Math.floor(Math.random() * elements.length)];
    options.add(randomElement.name);
  }
  return Array.from(options).sort(() => Math.random() - 0.5);
}

const questions = elements.map((el, index) => {
  const options = generateOptions(el);
  const difficulty = el.z <= 20 ? 'easy' : el.z <= 50 ? 'medium' : 'hard';
  const points = difficulty === 'easy' ? 10 : difficulty === 'medium' ? 20 : 30;
  
  return {
    id: \`q\${el.z}\`,
    text: el.clue,
    options: options,
    correctAnswer: el.name,
    explanation: \`Nguyên tố này là \${el.name} (\${el.symbol}), số hiệu nguyên tử Z = \${el.z}. Nó nằm ở chu kỳ \${el.period}\${typeof el.group === 'number' ? \`, nhóm \${el.group}\` : \`, thuộc họ \${el.group}\`}.\`,
    difficulty: difficulty,
    points: points,
    luckyNumber: Math.random() > 0.8 ? Math.floor(Math.random() * 10) + 1 : undefined
  };
});

const journeyLevels = [
  {
    id: 1,
    title: "Khởi hành",
    description: "Làm quen với các nguyên tố cơ bản nhất",
    requiredScore: 0,
    questions: ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9", "q10"]
  },
  {
    id: 2,
    title: "Khám phá",
    description: "Mở rộng kiến thức về các kim loại và phi kim phổ biến",
    requiredScore: 50,
    questions: ["q11", "q12", "q13", "q14", "q15", "q16", "q17", "q18", "q19", "q20"]
  },
  {
    id: 3,
    title: "Thử thách",
    description: "Đối mặt với các nguyên tố chuyển tiếp",
    requiredScore: 120,
    questions: ["q21", "q22", "q23", "q24", "q25", "q26", "q27", "q28", "q29", "q30"]
  },
  {
    id: 4,
    title: "Vượt chướng ngại vật",
    description: "Tìm hiểu các nguyên tố nặng hơn",
    requiredScore: 200,
    questions: ["q31", "q32", "q33", "q34", "q35", "q36", "q37", "q38", "q39", "q40"]
  },
  {
    id: 5,
    title: "Tăng tốc",
    description: "Khám phá các kim loại quý và hiếm",
    requiredScore: 300,
    questions: ["q41", "q42", "q43", "q44", "q45", "q46", "q47", "q48", "q49", "q50"]
  },
  {
    id: 6,
    title: "Bứt phá",
    description: "Tiến sâu vào bảng tuần hoàn",
    requiredScore: 420,
    questions: ["q51", "q52", "q53", "q54", "q55", "q56", "q57", "q58", "q59", "q60"]
  },
  {
    id: 7,
    title: "Chinh phục",
    description: "Làm quen với họ Lanthan",
    requiredScore: 550,
    questions: ["q61", "q62", "q63", "q64", "q65", "q66", "q67", "q68", "q69", "q70"]
  },
  {
    id: 8,
    title: "Đỉnh cao",
    description: "Khám phá các nguyên tố nặng và phóng xạ",
    requiredScore: 700,
    questions: ["q71", "q72", "q73", "q74", "q75", "q76", "q77", "q78", "q79", "q80"]
  },
  {
    id: 9,
    title: "Vinh quang",
    description: "Hoàn thành bảng tuần hoàn",
    requiredScore: 880,
    questions: ["q81", "q82", "q83", "q84", "q85", "q86", "q87", "q88", "q89", "q90"]
  }
];

const fileContent = \`export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  luckyNumber?: number;
}

export interface JourneyLevel {
  id: number;
  title: string;
  description: string;
  requiredScore: number;
  questions: string[];
}

export const questions: Question[] = \${JSON.stringify(questions, null, 2)};

export const journeyLevels: JourneyLevel[] = \${JSON.stringify(journeyLevels, null, 2)};
\`;

fs.writeFileSync('src/data/questions.ts', fileContent);
console.log('Successfully generated src/data/questions.ts');
