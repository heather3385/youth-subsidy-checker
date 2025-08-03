
const answers = {};

function setAnswer(field, value) {
  answers[field] = value;
  evaluate();
}

function evaluate() {
  const age = parseInt(document.getElementById("age").value);
  if (!age || age < 15 || age > 34) {
    document.getElementById("resultBox").innerText = "⚠️ 대상 연령은 만 15세 이상 34세 이하 청년입니다.";
    return;
  }

  const { employment, company, insurance, duration } = answers;

  if (!employment || !company || !insurance || !duration) {
    document.getElementById("resultBox").innerText = "❗ 모든 항목에 응답해주세요.";
    return;
  }

  if (employment === "regular" &&
      company === "sme" &&
      insurance === "yes" &&
      duration === "over6") {
    document.getElementById("resultBox").innerText =
      "✅ 청년일자리도약장려금 요건을 충족할 가능성이 있습니다. 기업이 신청 시 최대 1,200만원까지 인건비 지원이 가능합니다.";
  } else if (company === "large") {
    document.getElementById("resultBox").innerText =
      "❌ 대기업은 해당 제도의 지원 대상이 아닙니다.";
  } else {
    document.getElementById("resultBox").innerText =
      "⚠️ 현재 조건으로는 해당 제도 대상이 아닐 수 있습니다. 상세 조건은 고용센터에 문의하세요.";
  }
}
