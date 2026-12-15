// Công thức BHYT, Song An và Thẻ Toàn Diện

function ageBand(age) {
  if (age <= 18) return "18";
  if (age <= 30) return "19-30";
  if (age <= 40) return "31-40";
  if (age <= 50) return "41-50";
  return "51-60";
}

const premiumFor = (age, packageIndex) => SONG_AN_PREMIUMS[ageBand(age)][packageIndex];
const waitMonthsFor = (eventType) => WAIT_MONTHS[eventType] ?? WAIT_MONTHS.default;

/** Thẻ đã qua thời gian chờ cho loại biến cố này chưa */
function isCovered(card, eventType, month) {
  return !!card && month >= card.month + waitMonthsFor(eventType);
}

/** Một cột của hóa đơn: tổng, BHYT trả, bảo hiểm sức khỏe trả, còn phải trả */
function billColumn(total, bhyt, insurer) {
  return { total, bhyt, insurer, patient: Math.max(0, total - bhyt - insurer) };
}

/** Cộng một khoản của cả 2 cột (chi phí y tế + thuốc) */
const billTotal = (bill, key) => bill.columns[0][key] + bill.columns[1][key];

/**
 * Tính hóa đơn 2 cột theo brochure Song An.
 * @param {object} costs   yte_tong, yte_trong_danh_muc, yte_hop_le, thuoc_tong, thuoc_trong_danh_muc, thuoc_hop_le
 * @param {object} options route (ROUTE.*), isChild, songAn (có được trả không), toanDien, limit (hạn mức còn lại)
 */
function calculateBill(costs, { route = ROUTE.PUBLIC, isChild = false, songAn = false, toanDien = false, limit = Infinity } = {}) {
  // Bệnh viện tư: không dùng BHYT, giá cao hơn, chỉ Thẻ Toàn Diện trả
  if (route === ROUTE.PRIVATE) {
    const medical = costs.yte_tong * PRIVATE_PRICE_FACTOR;
    const drug = costs.thuoc_tong * PRIVATE_PRICE_FACTOR;
    const rate = toanDien ? TOAN_DIEN.rate : 0;
    return { columns: [billColumn(medical, 0, medical * rate), billColumn(drug, 0, drug * rate)], isPrivate: true };
  }

  // BHYT trả theo mức hưởng trên phần trong danh mục
  let bhytRate = isChild ? BHYT.childRate : BHYT.rate;
  if (costs.yte_trong_danh_muc + costs.thuoc_trong_danh_muc < BHYT.smallVisitLimit) bhytRate = 1;
  if (route === ROUTE.OFF_ROUTE) bhytRate *= BHYT.offRouteFactor;
  const bhytMedical = bhytRate * costs.yte_trong_danh_muc;
  const bhytDrug = bhytRate * costs.thuoc_trong_danh_muc;

  // Song An trả phần BHYT chưa trả (trẻ em không được mua Song An)
  let songAnMedical = 0;
  let songAnDrug = 0;
  if (songAn && !isChild) {
    if (route === ROUTE.OFF_ROUTE) {
      songAnMedical = SONG_AN_RATE.offRouteMedical * Math.max(0, costs.yte_trong_danh_muc - bhytMedical);
      songAnDrug = SONG_AN_RATE.offRouteDrug * Math.max(0, costs.thuoc_hop_le - bhytDrug);
    } else {
      songAnMedical = SONG_AN_RATE.medical * Math.max(0, costs.yte_hop_le - bhytMedical);
      songAnDrug = SONG_AN_RATE.drug * Math.max(0, costs.thuoc_hop_le - bhytDrug);
    }
    const total = songAnMedical + songAnDrug;
    if (total > limit && total > 0) {          // vượt hạn mức còn lại thì cắt theo tỷ lệ
      songAnMedical *= limit / total;
      songAnDrug *= limit / total;
    }
  }

  return {
    columns: [billColumn(costs.yte_tong, bhytMedical, songAnMedical), billColumn(costs.thuoc_tong, bhytDrug, songAnDrug)],
    isPrivate: false,
  };
}

// ---------- Mua bảo hiểm ----------
function buySongAn(packageIndex) {
  state.wallet -= premiumFor(state.age, packageIndex);
  state.insurance.songAn = { packageIndex, month: state.month };
}
function buyToanDien() {
  state.wallet -= TOAN_DIEN.fee;
  state.insurance.toanDien = { month: state.month };
}
function buySongAnForDad() {
  state.wallet -= premiumFor(DAD.age, 0);
  state.insurance.dad = { month: state.month };
}
