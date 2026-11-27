document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================================
   * 필수 기능 A. 글자 수 계산기
   * ========================================================================== */
  const charInput = document.getElementById("char-input");
  const charExcludeSpace = document.getElementById("char-exclude-space");
  const charCalcBtn = document.getElementById("char-calc-btn");
  const charClearBtn = document.getElementById("char-clear-btn");
  const charResult = document.getElementById("char-result");

  function updateCharCount() {
    const text = charInput.value;
    const isExcludeSpace = charExcludeSpace.checked;
    const targetText = isExcludeSpace ? text.replace(/\s+/g, "") : text;
    const length = targetText.length;
    const modeLabel = isExcludeSpace ? "공백 제외" : "공백 포함";

    charResult.innerHTML = `<strong>총 ${length.toLocaleString()}자</strong>  (${modeLabel})`;
  }

  charInput.addEventListener("input", updateCharCount);
  charExcludeSpace.addEventListener("change", updateCharCount);
  charCalcBtn.addEventListener("click", updateCharCount);

  charClearBtn.addEventListener("click", () => {
    charInput.value = "";
    charExcludeSpace.checked = false;
    charResult.innerHTML = `<span class="result-placeholder">총 0자 (공백 포함)</span>`;
    charInput.focus();
  });


  /* ==========================================================================
   * 필수 기능 B. D-day 계산기
   * ========================================================================== */
  const ddayTitle = document.getElementById("dday-title");
  const ddayDate = document.getElementById("dday-date");
  const ddayIncludeToday = document.getElementById("dday-include-today");
  const ddayCalcBtn = document.getElementById("dday-calc-btn");
  const ddayClearBtn = document.getElementById("dday-clear-btn");
  const ddayResult = document.getElementById("dday-result");

  function getKSTTodayMidnight() {
    const now = new Date();
    const kstTime = new Date(now.getTime() + 9 * 60 * 60 * 1000);
    const year = kstTime.getUTCFullYear();
    const month = kstTime.getUTCMonth();
    const day = kstTime.getUTCDate();
    return new Date(Date.UTC(year, month, day));
  }

  function calculateDday() {
    const selectedDateStr = ddayDate.value;

    if (!selectedDateStr) {
      ddayResult.innerHTML = `<span style="color: #ef4444;">목표 날짜를 먼저 선택해 주세요.</span>`;
      return;
    }

    const [year, month, day] = selectedDateStr.split("-").map(Number);
    const targetMidnight = new Date(Date.UTC(year, month - 1, day));
    const todayMidnight = getKSTTodayMidnight();

    const msPerDay = 1000 * 60 * 60 * 24;
    let diffDays = Math.round((targetMidnight - todayMidnight) / msPerDay);

    if (ddayIncludeToday.checked) {
      if (diffDays >= 0) diffDays += 1;
      else diffDays -= 1;
    }

    const titlePrefix = ddayTitle.value.trim() ? `[${ddayTitle.value.trim()}] ` : "";
    let ddayText = "";

    if (diffDays > 0) {
      ddayText = `D-${diffDays}`;
    } else if (diffDays === 0) {
      ddayText = "D-Day (오늘)";
    } else {
      ddayText = `D+${Math.abs(diffDays)}`;
    }

    ddayResult.innerHTML = `<strong>${titlePrefix}${ddayText}</strong>`;
  }

  ddayDate.addEventListener("change", calculateDday);
  ddayIncludeToday.addEventListener("change", () => {
    if (ddayDate.value) calculateDday();
  });
  ddayCalcBtn.addEventListener("click", calculateDday);

  ddayClearBtn.addEventListener("click", () => {
    ddayTitle.value = "";
    ddayDate.value = "";
    ddayIncludeToday.checked = false;
    ddayResult.innerHTML = `<span class="result-placeholder">목표 날짜를 선택해 주세요.</span>`;
  });


  /* ==========================================================================
   * 필수 기능 C. 랜덤 순서 정하기
   * ========================================================================== */
  const orderInput = document.getElementById("order-input");
  const orderShuffleBtn = document.getElementById("order-shuffle-btn");
  const orderResult = document.getElementById("order-result");

  orderShuffleBtn.addEventListener("click", () => {
    const lines = orderInput.value.split("\n");
    const names = [];

    for (let i = 0; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      if (trimmed !== "") {
        names.push(trimmed);
      }
    }

    if (names.length === 0) {
      orderResult.innerHTML = `<span style="color: #ef4444;">순서를 정할 이름을 한 줄에 한 명씩 입력해 주세요.</span>`;
      return;
    }

    for (let i = names.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      const temp = names[i];
      names[i] = names[randomIndex];
      names[randomIndex] = temp;
    }

    let resultHTML = `<ol style="margin: 0; padding-left: 20px; width: 100%;">`;
    for (let i = 0; i < names.length; i++) {
      resultHTML += `<li style="margin-bottom: 2px;">${names[i]}</li>`;
    }
    resultHTML += `</ol>`;

    orderResult.innerHTML = resultHTML;
  });


  /* ==========================================================================
   * 선택 기능 A. 팀 구성하기
   * ========================================================================== */
  const teamMembersInput = document.getElementById("team-members-input");
  const teamModeCount = document.getElementById("team-mode-count");
  const teamNumberInput = document.getElementById("team-number-input");
  const teamBuildBtn = document.getElementById("team-build-btn");
  const teamResult = document.getElementById("team-result");

  function showTeamError(message) {
    teamResult.innerHTML = `<span style="color: #ef4444;">${message}</span>`;
  }

  teamBuildBtn.addEventListener("click", () => {
    const rawLines = teamMembersInput.value.split("\n");
    const members = [];

    for (let i = 0; i < rawLines.length; i++) {
      const name = rawLines[i].trim();
      if (name !== "") {
        members.push(name);
      }
    }

    const targetNum = Number(teamNumberInput.value);

    if (members.length === 0) {
      showTeamError("학생 이름을 한 줄에 한 명씩 입력해 주세요.");
      return;
    }
    if (!Number.isInteger(targetNum) || targetNum < 1) {
      showTeamError("팀 수 또는 팀당 인원은 1 이상의 정수로 입력해 주세요.");
      return;
    }

    let numTeams = 0;
    if (teamModeCount.checked) {
      if (targetNum > members.length) {
        showTeamError(`입력된 인원(${members.length}명)보다 팀 수(${targetNum}개)가 많을 수 없습니다.`);
        return;
      }
      numTeams = targetNum;
    } else {
      numTeams = Math.ceil(members.length / targetNum);
    }

    const shuffled = [...members];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const teams = Array.from({ length: numTeams }, () => []);
    for (let i = 0; i < shuffled.length; i++) {
      teams[i % numTeams].push(shuffled[i]);
    }

    let html = `<div style="width: 100%; display: flex; flex-direction: column; gap: 6px;">`;
    for (let t = 0; t < teams.length; t++) {
      html += `<div><strong>${t + 1}팀 (${teams[t].length}명):</strong> ${teams[t].join(", ")}</div>`;
    }
    html += `</div>`;

    teamResult.innerHTML = html;
  });


  /* ==========================================================================
   * 선택 기능 B. 발표 시간 계산기
   * ========================================================================== */
  const speechScriptInput = document.getElementById("speech-script-input");
  const speechSpeedSelect = document.getElementById("speech-speed-select");
  const speechResult = document.getElementById("speech-result");

  function updateSpeechTime() {
    const scriptText = speechScriptInput.value;
    const noSpaceChars = scriptText.replace(/\s+/g, "").length;
    const charsPerMinute = Number(speechSpeedSelect.value) || 300;

    const totalSeconds = Math.round((noSpaceChars / charsPerMinute) * 60);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    speechResult.innerHTML = `
      <div style="width: 100%;">
        <div><strong>예상 발표 시간: ${minutes}분 ${seconds}초</strong> <span style="color: #64748b;">(공백 제외 ${noSpaceChars.toLocaleString()}자 / ${charsPerMinute}자/분)</span></div>
        <div style="font-size: 0.78rem; color: #64748b; margin-top: 4px;">※ 본 시간은 예상치이며, 실제 발표 시간과 다를 수 있습니다.</div>
      </div>
    `;
  }

  speechScriptInput.addEventListener("input", updateSpeechTime);
  speechSpeedSelect.addEventListener("change", updateSpeechTime);


  /* ==========================================================================
   * 선택 기능 C. 스톱워치 (분:초 표시, 중복 interval 방지)
   * ========================================================================== */
  const stopwatchDisplay = document.getElementById("stopwatch-display");
  const stopwatchStartBtn = document.getElementById("stopwatch-start-btn");
  const stopwatchStopBtn = document.getElementById("stopwatch-stop-btn");
  const stopwatchResetBtn = document.getElementById("stopwatch-reset-btn");
  const stopwatchStatus = document.getElementById("stopwatch-status");

  let elapsedSeconds = 0;
  let timerId = null; // null이면 정지 상태, 숫자 ID가 있으면 실행 중

  function formatMinSec(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function renderStopwatch() {
    stopwatchDisplay.textContent = formatMinSec(elapsedSeconds);
  }

  stopwatchStartBtn.addEventListener("click", () => {
    // 이미 실행 중이면 중복 setInterval 생성 방지
    if (timerId !== null) {
      return;
    }

    stopwatchStatus.innerHTML = `<span style="color: #2563eb; font-weight: 600;">측정 중...</span>`;
    timerId = setInterval(() => {
      elapsedSeconds += 1;
      renderStopwatch();
    }, 1000);
  });

  stopwatchStopBtn.addEventListener("click", () => {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
      stopwatchStatus.innerHTML = `<span class="result-placeholder">일시 정지됨 (${formatMinSec(elapsedSeconds)})</span>`;
    }
  });

  stopwatchResetBtn.addEventListener("click", () => {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    elapsedSeconds = 0;
    renderStopwatch();
    stopwatchStatus.innerHTML = `<span class="result-placeholder">초기화됨 (00:00)</span>`;
  });


  /* ==========================================================================
   * 선택 기능 D. BMI 계산기
   * ========================================================================== */
  const bmiHeightInput = document.getElementById("bmi-height");
  const bmiWeightInput = document.getElementById("bmi-weight");
  const bmiCalcBtn = document.getElementById("bmi-calc-btn");
  const bmiResult = document.getElementById("bmi-result");

  bmiCalcBtn.addEventListener("click", () => {
    const heightCm = Number(bmiHeightInput.value);
    const weightKg = Number(bmiWeightInput.value);

    if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
      bmiResult.innerHTML = `<span style="color: #ef4444;">키(cm)와 체중(kg)을 0보다 큰 숫자로 올바르게 입력해 주세요.</span>`;
      return;
    }

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const bmiRounded = bmi.toFixed(1);

    let category = "";
    if (bmi < 18.5) {
      category = "저체중";
    } else if (bmi < 23) {
      category = "정상";
    } else if (bmi < 25) {
      category = "비만 전단계";
    } else if (bmi < 30) {
      category = "1단계 비만";
    } else if (bmi < 35) {
      category = "2단계 비만";
    } else {
      category = "3단계 비만";
    }

    bmiResult.innerHTML = `
      <div style="width: 100%;">
        <div><strong>BMI: ${bmiRounded}</strong> — <strong>${category}</strong></div>
        <div style="font-size: 0.78rem; color: #64748b; margin-top: 4px;">※ BMI는 참고용 지표이며 의학적 건강 진단이 아닙니다.</div>
      </div>
    `;
  });


  /* ==========================================================================
   * 선택 기능 E. 준비물 체크리스트
   * ========================================================================== */
  const checklistInput = document.getElementById("checklist-input");
  const checklistAddBtn = document.getElementById("checklist-add-btn");
  const checklistList = document.getElementById("checklist-list");
  const checklistResult = document.getElementById("checklist-result");

  function updateChecklistSummary() {
    const allItems = checklistList.querySelectorAll(".checklist-item");
    const checkedBoxes = checklistList.querySelectorAll(".checklist-checkbox:checked");
    const totalCount = allItems.length;
    const completedCount = checkedBoxes.length;

    checklistResult.innerHTML = `<strong>전체 ${totalCount}개 중 완료 ${completedCount}개</strong>`;
  }

  function addChecklistItem(itemText) {
    const trimmed = itemText.trim();
    if (trimmed === "") {
      return;
    }

    const li = document.createElement("li");
    li.classList.add("checklist-item");

    const label = document.createElement("label");
    label.classList.add("checkbox-label");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("checklist-checkbox");

    const span = document.createElement("span");
    span.classList.add("checklist-item-text");
    span.textContent = trimmed;

    checkbox.addEventListener("change", () => {
      span.classList.toggle("completed", checkbox.checked);
      updateChecklistSummary();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.classList.add("checklist-delete-btn");
    deleteBtn.textContent = "삭제";

    deleteBtn.addEventListener("click", () => {
      li.remove();
      updateChecklistSummary();
    });

    label.append(checkbox);
    label.append(span);
    li.append(label);
    li.append(deleteBtn);
    checklistList.append(li);

    updateChecklistSummary();
  }

  checklistAddBtn.addEventListener("click", () => {
    addChecklistItem(checklistInput.value);
    checklistInput.value = "";
    checklistInput.focus();
  });

  checklistInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addChecklistItem(checklistInput.value);
      checklistInput.value = "";
    }
  });

  updateChecklistSummary();
});