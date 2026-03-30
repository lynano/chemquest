import fs from 'fs';

const elementsData = [
  { z: 1, name: 'Hydrogen', symbol: 'H', clue: 'Nguyên tử của tôi có cấu hình electron đơn giản nhất: 1s¹. Tôi nằm ở chu kì 1, nhóm IA. Tôi là nguyên tố phổ biến nhất trong vũ trụ và được kỳ vọng là nhiên liệu sạch của tương lai.', app: 'Dùng làm nhiên liệu tên lửa, sản xuất amonia.' },
  { z: 2, name: 'Helium', symbol: 'He', clue: 'Cấu hình electron của tôi là 1s², đạt cấu hình bền vững của khí hiếm dù chỉ có 2 electron. Tôi nằm ở chu kì 1, nhóm VIIIA. Tôi rất nhẹ và trơ về mặt hóa học.', app: 'Dùng để bơm khinh khí cầu, làm mát nam châm siêu dẫn.' },
  { z: 3, name: 'Lithium', symbol: 'Li', clue: 'Tôi là kim loại kiềm nhẹ nhất, nằm ở chu kì 2, nhóm IA. Cấu hình electron lớp ngoài cùng của tôi là 2s¹. Tôi có tính khử mạnh và phản ứng với nước.', app: 'Ứng dụng quan trọng nhất hiện nay là sản xuất pin ion-lithium cho điện thoại và xe điện.' },
  { z: 4, name: 'Beryllium', symbol: 'Be', clue: 'Nguyên tử của tôi có 4 electron với cấu hình 1s² 2s². Tôi là kim loại kiềm thổ nằm ở chu kì 2, nhóm IIA. Tôi nhẹ nhưng rất cứng.', app: 'Dùng làm cửa sổ tia X và hợp kim trong hàng không vũ trụ.' },
  { z: 5, name: 'Boron', symbol: 'B', clue: 'Tôi là một á kim nằm ở chu kì 2, nhóm IIIA. Cấu hình electron hóa trị của tôi là 2s² 2p¹. Tôi có khả năng tạo ra các hợp chất thiếu electron.', app: 'Dùng trong thủy tinh chịu nhiệt (borosilicate) và chất bán dẫn.' },
  { z: 6, name: 'Carbon', symbol: 'C', clue: 'Tôi nằm ở chu kì 2, nhóm IVA với cấu hình electron 1s² 2s² 2p². Tôi có 4 electron hóa trị và là nguyên tố nền tảng của mọi sự sống trên Trái Đất.', app: 'Tồn tại dưới dạng kim cương, than chì, graphene; dùng trong luyện kim và hóa hữu cơ.' },
  { z: 7, name: 'Nitrogen', symbol: 'N', clue: 'Cấu hình electron của tôi là 1s² 2s² 2p³. Tôi nằm ở chu kì 2, nhóm VA. Ở điều kiện thường, tôi là phân tử khí hai nguyên tử có liên kết ba rất bền vững.', app: 'Chiếm 78% thể tích không khí, dùng sản xuất phân đạm và bảo quản thực phẩm.' },
  { z: 8, name: 'Oxygen', symbol: 'O', clue: 'Nguyên tử của tôi có 6 electron hóa trị (2s² 2p⁴). Tôi nằm ở chu kì 2, nhóm VIA. Tôi có độ âm điện lớn thứ hai trong bảng tuần hoàn.', app: 'Duy trì sự sống và sự cháy, dùng trong y tế và luyện thép.' },
  { z: 9, name: 'Fluorine', symbol: 'F', clue: 'Tôi là phi kim hoạt động mạnh nhất, có độ âm điện lớn nhất trong bảng tuần hoàn. Cấu hình electron của tôi là 1s² 2s² 2p⁵, nằm ở chu kì 2, nhóm VIIA.', app: 'Dùng trong kem đánh răng (ngừa sâu răng) và sản xuất chất chống dính teflon.' },
  { z: 10, name: 'Neon', symbol: 'Ne', clue: 'Tôi là một khí hiếm với cấu hình electron hoàn toàn bão hòa: 1s² 2s² 2p⁶. Tôi nằm ở chu kì 2, nhóm VIIIA và hầu như không tham gia phản ứng hóa học.', app: 'Dùng làm đèn quảng cáo phát ra ánh sáng màu đỏ cam rực rỡ.' },
  { z: 11, name: 'Sodium', symbol: 'Na', clue: 'Cấu hình electron của tôi là [Ne] 3s¹. Tôi là kim loại kiềm ở chu kì 3, nhóm IA. Khi đốt cháy, hợp chất của tôi cho ngọn lửa màu vàng đặc trưng.', app: 'Thành phần chính của muối ăn (NaCl), dùng trong đèn đường và làm chất trao đổi nhiệt.' },
  { z: 12, name: 'Magnesium', symbol: 'Mg', clue: 'Tôi là kim loại kiềm thổ nằm ở chu kì 3, nhóm IIA. Cấu hình electron của tôi là [Ne] 3s². Tôi cháy trong không khí với ngọn lửa sáng chói.', app: 'Thành phần của diệp lục trong cây xanh, dùng làm hợp kim nhẹ cho máy bay.' },
  { z: 13, name: 'Aluminium', symbol: 'Al', clue: 'Nguyên tử của tôi có 3 electron hóa trị ([Ne] 3s² 3p¹). Tôi là kim loại phổ biến nhất trong vỏ Trái Đất, nằm ở chu kì 3, nhóm IIIA.', app: 'Dùng làm vỏ lon nước giải khát, khung cửa, dây dẫn điện và hợp kim máy bay.' },
  { z: 14, name: 'Silicon', symbol: 'Si', clue: 'Tôi là một á kim nằm ở chu kì 3, nhóm IVA, cấu hình electron [Ne] 3s² 3p². Tôi là nguyên tố phổ biến thứ hai trong vỏ Trái Đất sau oxygen.', app: 'Vật liệu cơ bản để sản xuất chip máy tính, pin mặt trời và thủy tinh.' },
  { z: 15, name: 'Phosphorus', symbol: 'P', clue: 'Cấu hình electron của tôi là [Ne] 3s² 3p³. Tôi nằm ở chu kì 3, nhóm VA. Tôi có nhiều dạng thù hình, phổ biến nhất là dạng trắng và đỏ.', app: 'Thành phần của xương, răng, DNA; dùng sản xuất diêm và phân bón.' },
  { z: 16, name: 'Sulfur', symbol: 'S', clue: 'Tôi là phi kim màu vàng, nằm ở chu kì 3, nhóm VIA. Cấu hình electron của tôi là [Ne] 3s² 3p⁴. Tôi thường được tìm thấy ở các khu vực núi lửa.', app: 'Dùng sản xuất sulfuric acid (H2SO4), lưu hóa cao su và làm thuốc súng.' },
  { z: 17, name: 'Chlorine', symbol: 'Cl', clue: 'Tôi là một halogen ở chu kì 3, nhóm VIIA. Cấu hình electron của tôi là [Ne] 3s² 3p⁵. Ở điều kiện thường, tôi là chất khí màu vàng lục, có mùi hắc.', app: 'Dùng để khử trùng nước sinh hoạt, sản xuất nhựa PVC và chất tẩy trắng.' },
  { z: 18, name: 'Argon', symbol: 'Ar', clue: 'Tôi là khí hiếm phổ biến nhất trong khí quyển Trái Đất. Cấu hình electron của tôi là [Ne] 3s² 3p⁶, nằm ở chu kì 3, nhóm VIIIA.', app: 'Dùng làm môi trường khí trơ trong hàn kim loại và bơm vào bóng đèn sợi đốt.' },
  { z: 19, name: 'Potassium', symbol: 'K', clue: 'Cấu hình electron của tôi là [Ar] 4s¹. Tôi là kim loại kiềm ở chu kì 4, nhóm IA. Tôi phản ứng mãnh liệt với nước và cho ngọn lửa màu tím khi đốt.', app: 'Chất điện giải quan trọng trong cơ thể sinh vật, dùng làm phân bón (phân kali).' },
  { z: 20, name: 'Calcium', symbol: 'Ca', clue: 'Tôi là kim loại kiềm thổ ở chu kì 4, nhóm IIA. Cấu hình electron của tôi là [Ar] 4s². Hợp chất của tôi tạo nên đá vôi và san hô.', app: 'Thành phần chính của xương và răng, dùng trong sản xuất xi măng và vật liệu xây dựng.' },
  { z: 21, name: 'Scandium', symbol: 'Sc', clue: 'Tôi là nguyên tố kim loại chuyển tiếp đầu tiên trong bảng tuần hoàn, nằm ở chu kì 4, nhóm IIIB. Cấu hình electron của tôi là [Ar] 3d¹ 4s².', app: 'Dùng trong hợp kim nhôm-scandium cho khung xe đạp thể thao và gậy bóng chày.' },
  { z: 22, name: 'Titanium', symbol: 'Ti', clue: 'Cấu hình electron của tôi là [Ar] 3d² 4s². Tôi là kim loại chuyển tiếp nhóm IVB, nổi tiếng với độ bền cao, nhẹ và khả năng chống ăn mòn xuất sắc.', app: 'Dùng làm khớp xương nhân tạo, vỏ tàu ngầm và linh kiện hàng không vũ trụ.' },
  { z: 23, name: 'Vanadium', symbol: 'V', clue: 'Tôi nằm ở chu kì 4, nhóm VB với cấu hình electron [Ar] 3d³ 4s². Các hợp chất của tôi có nhiều màu sắc sặc sỡ khác nhau tùy thuộc vào trạng thái oxi hóa.', app: 'Dùng làm chất xúc tác (V2O5) trong sản xuất sulfuric acid và hợp kim thép siêu cứng.' },
  { z: 24, name: 'Chromium', symbol: 'Cr', clue: 'Cấu hình electron của tôi có sự bất thường: [Ar] 3d⁵ 4s¹ để đạt trạng thái bán bão hòa bền vững. Tôi là kim loại chuyển tiếp nhóm VIB, rất cứng.', app: 'Dùng để mạ kim loại chống gỉ sét và là thành phần chính của thép không gỉ (inox).' },
  { z: 25, name: 'Manganese', symbol: 'Mn', clue: 'Tôi là kim loại chuyển tiếp nhóm VIIB, cấu hình electron [Ar] 3d⁵ 4s². Tôi có nhiều trạng thái oxi hóa từ +2 đến +7.', app: 'Dùng trong sản xuất thép, pin khô (MnO2) và là nguyên tố vi lượng cần thiết cho cơ thể.' },
  { z: 26, name: 'Iron', symbol: 'Fe', clue: 'Cấu hình electron của tôi là [Ar] 3d⁶ 4s². Tôi là kim loại chuyển tiếp nhóm VIIIB, chu kì 4. Tôi có từ tính và là kim loại được sử dụng nhiều nhất trên thế giới.', app: 'Thành phần chính của hemoglobin trong máu, vật liệu cốt lõi của ngành xây dựng và cơ khí.' },
  { z: 27, name: 'Cobalt', symbol: 'Co', clue: 'Tôi nằm ở chu kì 4, nhóm VIIIB với cấu hình electron [Ar] 3d⁷ 4s². Hợp chất của tôi thường có màu xanh lam đặc trưng.', app: 'Dùng làm chất màu cho gốm sứ, thủy tinh và là thành phần của vitamin B12.' },
  { z: 28, name: 'Nickel', symbol: 'Ni', clue: 'Cấu hình electron của tôi là [Ar] 3d⁸ 4s². Tôi là kim loại chuyển tiếp nhóm VIIIB, có từ tính và chống ăn mòn tốt.', app: 'Dùng để mạ kim loại, làm tiền xu và sản xuất pin sạc (Ni-Cd, Ni-MH).' },
  { z: 29, name: 'Copper', symbol: 'Cu', clue: 'Tôi có cấu hình electron bất thường [Ar] 3d¹⁰ 4s¹. Tôi là kim loại chuyển tiếp nhóm IB, có màu đỏ cam và dẫn điện, dẫn nhiệt rất tốt.', app: 'Dùng làm dây dẫn điện, ống nước và đúc tượng (hợp kim đồng thau, đồng đỏ).' },
  { z: 30, name: 'Zinc', symbol: 'Zn', clue: 'Cấu hình electron của tôi là [Ar] 3d¹⁰ 4s². Tôi nằm ở cuối dãy chuyển tiếp thứ nhất (nhóm IIB) và chỉ có trạng thái oxi hóa +2 trong các hợp chất.', app: 'Dùng để mạ thép chống gỉ (tôn mạ kẽm) và sản xuất pin.' }
];

const elementNames = [
  "Gallium", "Germanium", "Arsenic", "Selenium", "Bromine", "Krypton",
  "Rubidium", "Strontium", "Yttrium", "Zirconium", "Niobium", "Molybdenum",
  "Technetium", "Ruthenium", "Rhodium", "Palladium", "Silver", "Cadmium",
  "Indium", "Tin", "Antimony", "Tellurium", "Iodine", "Xenon",
  "Caesium", "Barium", "Lanthanum", "Cerium", "Praseodymium", "Neodymium",
  "Promethium", "Samarium", "Europium", "Gadolinium", "Terbium", "Dysprosium",
  "Holmium", "Erbium", "Thulium", "Ytterbium", "Lutetium", "Hafnium",
  "Tantalum", "Tungsten", "Rhenium", "Osmium", "Iridium", "Platinum",
  "Gold", "Mercury", "Thallium", "Lead", "Bismuth", "Polonium",
  "Astatine", "Radon", "Francium", "Radium", "Actinium", "Thorium"
];

const elementSymbols = [
  "Ga", "Ge", "As", "Se", "Br", "Kr",
  "Rb", "Sr", "Y", "Zr", "Nb", "Mo",
  "Tc", "Ru", "Rh", "Pd", "Ag", "Cd",
  "In", "Sn", "Sb", "Te", "I", "Xe",
  "Cs", "Ba", "La", "Ce", "Pr", "Nd",
  "Pm", "Sm", "Eu", "Gd", "Tb", "Dy",
  "Ho", "Er", "Tm", "Yb", "Lu", "Hf",
  "Ta", "W", "Re", "Os", "Ir", "Pt",
  "Au", "Hg", "Tl", "Pb", "Bi", "Po",
  "At", "Rn", "Fr", "Ra", "Ac", "Th"
];

for (let i = 0; i < 60; i++) {
  const z = i + 31;
  let period = z <= 36 ? 4 : z <= 54 ? 5 : z <= 86 ? 6 : 7;
  let group = "";
  
  if (z >= 57 && z <= 71) {
    group = "Lanthanide";
  } else if (z >= 89 && z <= 103) {
    group = "Actinide";
  } else {
    let val = z;
    if (period == 4) val = z - 18;
    else if (period == 5) val = z - 36;
    else if (period == 6) val = z - 54 - 14 + 18;
    else if (period == 7) val = z - 86 - 14 + 18;
    
    if (val == 1) group = "IA";
    else if (val == 2) group = "IIA";
    else if (val >= 13 && val <= 18) group = (val - 10) + "A";
    else group = "B";
  }

  let clue = `Nguyên tử của tôi có số hiệu nguyên tử Z = ${z}. Tôi nằm ở chu kì ${period}`;
  if (group.includes("A") || group.includes("B")) {
    clue += `, nhóm ${group}`;
  } else {
    clue += `, thuộc họ ${group}`;
  }
  clue += `. Dựa vào vị trí trong bảng tuần hoàn và cấu hình electron, bạn có thể đoán tôi là nguyên tố nào không?`;
  
  let app = `Ứng dụng trong các lĩnh vực công nghiệp, y tế hoặc nghiên cứu khoa học.`;
  
  if (z === 35) {
    clue = `Tôi là một halogen ở chu kì 4, nhóm VIIA. Ở điều kiện thường, tôi là chất lỏng màu đỏ nâu, dễ bay hơi. Cấu hình electron lớp ngoài cùng của tôi là 4s² 4p⁵.`;
    app = `Dùng sản xuất thuốc an thần, thuốc nhuộm và chất chống cháy.`;
  } else if (z === 47) {
    clue = `Tôi là kim loại chuyển tiếp nhóm IB, chu kì 5. Tôi có khả năng dẫn điện và dẫn nhiệt tốt nhất trong tất cả các kim loại.`;
    app = `Dùng làm đồ trang sức, tráng gương và linh kiện điện tử cao cấp.`;
  } else if (z === 53) {
    clue = `Tôi là một halogen ở chu kì 5, nhóm VIIA. Ở điều kiện thường, tôi là chất rắn màu đen tím, dễ thăng hoa thành hơi màu tím.`;
    app = `Là nguyên tố vi lượng cần thiết cho tuyến giáp, dùng làm thuốc sát trùng (cồn i-ốt).`;
  } else if (z === 79) {
    clue = `Tôi là kim loại chuyển tiếp nhóm IB, chu kì 6. Tôi có màu vàng đặc trưng, rất dẻo và dễ dát mỏng, không bị oxi hóa trong không khí.`;
    app = `Dùng làm đồ trang sức, tiêu chuẩn tiền tệ và linh kiện điện tử chống ăn mòn.`;
  } else if (z === 80) {
    clue = `Tôi là kim loại chuyển tiếp nhóm IIB, chu kì 6. Điểm đặc biệt nhất của tôi là kim loại duy nhất tồn tại ở thể lỏng ở nhiệt độ phòng.`;
    app = `Dùng trong nhiệt kế, áp kế và hỗn hống nha khoa.`;
  } else if (z === 82) {
    clue = `Tôi là kim loại nhóm IVA, chu kì 6. Tôi rất nặng, mềm và độc. Cấu hình electron lớp ngoài cùng của tôi là 6s² 6p².`;
    app = `Dùng làm tấm chắn tia X, sản xuất ắc quy và đạn.`;
  }

  elementsData.push({
    z: z,
    name: elementNames[i],
    symbol: elementSymbols[i],
    clue: clue,
    app: app
  });
}

function shuffle(array: any[]) {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}

const allNames = elementsData.map(e => e.name);

function generateOptions(correctAnswer: string) {
  const options = [correctAnswer];
  while (options.length < 4) {
    const randomName = allNames[Math.floor(Math.random() * allNames.length)];
    if (!options.includes(randomName)) {
      options.push(randomName);
    }
  }
  return shuffle(options);
}

const questions = elementsData.map((el, index) => {
  const isLucky = Math.random() < 0.2;
  let type = 'Dễ';
  
  if (el.z <= 20) {
    type = 'Dễ';
  } else if (el.z <= 50) {
    type = 'Trung bình';
  } else {
    type = 'Khó';
  }

  if (isLucky) {
    const luckyTypes = ['Lucky Number (x2 điểm)', 'Lucky Number (Miễn trả lời)'];
    type = luckyTypes[Math.floor(Math.random() * luckyTypes.length)];
  }

  return {
    id: `q${el.z}`,
    type: type,
    text: `${el.clue} ${el.app ? 'Ứng dụng: ' + el.app : ''}`,
    options: generateOptions(el.name),
    correctAnswer: el.name,
    explanation: `${el.name} (${el.symbol}) có số hiệu nguyên tử Z = ${el.z}. ${el.clue}`
  };
});

const journeyLevels = [
  {
    id: 'level-1',
    title: 'Khởi hành',
    description: 'Bắt đầu hành trình với các nguyên tố cơ bản nhất.',
    requiredScore: 0,
    questions: questions.slice(0, 10).map(q => q.id)
  },
  {
    id: 'level-2',
    title: 'Khám phá',
    description: 'Tiến sâu hơn vào bảng tuần hoàn.',
    requiredScore: 50,
    questions: questions.slice(10, 20).map(q => q.id)
  },
  {
    id: 'level-3',
    title: 'Thử thách',
    description: 'Đối mặt với các kim loại chuyển tiếp.',
    requiredScore: 150,
    questions: questions.slice(20, 30).map(q => q.id)
  },
  {
    id: 'level-4',
    title: 'Chinh phục',
    description: 'Các nguyên tố nặng và hiếm hơn.',
    requiredScore: 300,
    questions: questions.slice(30, 50).map(q => q.id)
  },
  {
    id: 'level-5',
    title: 'Vượt giới hạn',
    description: 'Những nguyên tố phóng xạ và siêu nặng.',
    requiredScore: 500,
    questions: questions.slice(50, 70).map(q => q.id)
  },
  {
    id: 'level-6',
    title: 'Bậc thầy',
    description: 'Thử thách cuối cùng của bảng tuần hoàn.',
    requiredScore: 800,
    questions: questions.slice(70, 90).map(q => q.id)
  }
];

const fileContent = `export interface Question {
  id: string;
  type: 'Dễ' | 'Trung bình' | 'Khó' | 'Lucky Number (x2 điểm)' | 'Lucky Number (Miễn trả lời)';
  text: string;
  imageUrl?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface JourneyLevel {
  id: string;
  title: string;
  description: string;
  requiredScore: number;
  questions: string[];
}

export const randomQuestions: Question[] = ${JSON.stringify(questions, null, 2)};

export const journeyLevels: JourneyLevel[] = ${JSON.stringify(journeyLevels, null, 2)};
`;

fs.writeFileSync('src/data/questions.ts', fileContent);
console.log('Successfully generated questions.ts');
