window.renderNCMRegister = async function (backendUrl) {

  const root = document.createElement("div");
  root.id = "ncmRegister";

  document.body.classList.add("ncm-register-mode");
  document.body.appendChild(root);

  // Step 13.2: preserve the original registration form and add a separate
  // authenticated service-content section for already registered NCM.
  root.innerHTML = `
    <style>
      body.ncm-register-mode {
        margin: 0;
        background: #f7f3fb;
        color: #30243e;
        font-family: system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif;
        font-size: 16px;
        line-height: 1.55;
      }

      #ncmRegister {
        --purple: #7136a6;
        --purple-dark: #4b246d;
        --ink: #30243e;
        --muted: #655a70;
        --border: #e8dff0;
        max-width: 560px;
        margin: 0 auto;
        padding: 16px 16px 24px;
        padding-bottom: max(24px, env(safe-area-inset-bottom));
        color: var(--ink);
        font-family: inherit;
        line-height: 1.55;
        text-align: left;
      }

      #ncmRegister, #ncmRegister * {
        box-sizing: border-box;
      }

      #ncmRegister [hidden] {
        display: none !important;
      }

      #ncmRegister h2,
      #ncmRegister h3,
      #ncmRegister p {
        margin: 0;
      }

      #ncmRegister .register-header {
        position: relative;
        overflow: hidden;
        padding: 24px 22px 27px;
        border-radius: 22px;
        background: linear-gradient(125deg, #e8d8fb 0%, #f3eafb 65%, #fff0b7 100%);
        border: 1px solid #e6d8f2;
        color: var(--purple-dark);
      }

      #ncmRegister .register-header::after {
        content: "";
        position: absolute;
        width: 160px;
        height: 160px;
        right: -75px;
        bottom: -90px;
        background: #f9db6a;
        border-radius: 50%;
        opacity: .55;
        pointer-events: none;
      }

      #ncmRegister .brand {
        font-size: 11px;
        font-weight: 800;
        letter-spacing: .105em;
      }

      #ncmRegister .register-header h2 {
        font-size: clamp(24px, 6vw, 31px);
        font-weight: 800;
        line-height: 1.27;
        margin: 9px 0 5px;
      }

      #ncmRegister .subtitle {
        color: #624977;
        font-size: 13px;
      }

      #ncmRegister .register-status {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 14px 16px;
        margin-top: 13px;
        border-radius: 15px;
        background: #f1e8fa;
        border: 1px solid rgba(91, 64, 111, .10);
        color: var(--ink);
        font-size: 14px;
        font-weight: 650;
        overflow-wrap: anywhere;
      }

      #ncmRegister .register-status::before {
        content: "";
        width: 9px;
        height: 9px;
        flex: 0 0 9px;
        border-radius: 50%;
        background: currentColor;
        margin-top: 7px;
        opacity: .65;
      }

      #ncmRegister .register-card {
        margin-top: 13px;
      }

      #ncmRegister .register-section {
        background: #fff;
        border: 1px solid var(--border);
        border-radius: 19px;
        padding: 18px;
        margin-top: 13px;
        box-shadow: 0 3px 12px rgba(68, 37, 93, .045);
      }

      #ncmRegister .register-section:first-child {
        margin-top: 0;
      }

      #ncmRegister .section-title {
        display: flex;
        align-items: center;
        gap: 10px;
        color: var(--purple-dark);
        font-size: 17px;
        font-weight: 750;
        margin-bottom: 12px;
      }

      #ncmRegister .section-icon {
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        flex: 0 0 36px;
        border-radius: 11px;
        color: var(--purple);
        background: #f0e5fa;
      }

      #ncmRegister svg {
        width: 21px;
        height: 21px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      #ncmRegister .field + .field {
        margin-top: 15px;
      }

      #ncmRegister label {
        display: block;
        font-weight: 700;
        font-size: 14px;
        margin: 0 0 6px;
        color: var(--ink);
      }

      #ncmRegister .required {
        color: #8e395a;
        margin-left: 2px;
      }

      #ncmRegister input:not([type="checkbox"]),
      #ncmRegister select,
      #ncmRegister textarea {
        width: 100%;
        min-width: 0;
        min-height: 47px;
        padding: 12px;
        border: 1px solid #d9cde5;
        border-radius: 11px;
        background: #fff;
        color: var(--ink);
        font: inherit;
        font-size: 16px;
        line-height: 1.5;
      }

      #ncmRegister textarea {
        display: block;
        resize: vertical;
      }

      #ncmRegister input[readonly],
      #ncmRegister select:disabled {
        background: #f3eff7;
        color: #5b5067;
        border-color: #e3dce9;
        opacity: 1;
        -webkit-text-fill-color: #5b5067;
      }

      #ncmRegister input:not([type="checkbox"]):focus,
      #ncmRegister select:focus,
      #ncmRegister textarea:focus {
        outline: 3px solid #ebddfa;
        outline-offset: 1px;
        border-color: #935fc5;
      }

      #ncmRegister small {
        display: block;
        margin-top: 7px;
        font-size: 12px;
        color: var(--muted);
        line-height: 1.5;
      }

      #ncmRegister .required-note {
        margin-bottom: 13px;
        color: var(--muted);
        font-size: 12px;
      }

      #ncmRegister .confirm-row {
        display: flex;
        align-items: flex-start;
        gap: 11px;
        margin: 0;
        background: #fff5d4;
        padding: 14px;
        border-radius: 12px;
        font-size: 14px;
        font-weight: 600;
        line-height: 1.55;
        color: #604b1e;
        cursor: pointer;
        overflow-wrap: anywhere;
      }

      #ncmRegister input[type="checkbox"] {
        width: 20px;
        height: 20px;
        flex: 0 0 20px;
        margin: 2px 0 0;
        accent-color: var(--purple);
        cursor: pointer;
      }

      #ncmRegister input[type="checkbox"]:focus-visible,
      #ncmRegister button:focus-visible {
        outline: 3px solid #a67bd1;
        outline-offset: 3px;
      }

      #ncmRegister button {
        width: 100%;
        min-height: 48px;
        padding: 13px 12px;
        margin-top: 16px;
        border: 1px solid transparent;
        border-radius: 12px;
        background: var(--purple);
        color: #fff;
        font: inherit;
        font-size: 15px;
        font-weight: 750;
        text-align: center;
        cursor: pointer;
        touch-action: manipulation;
      }

      #ncmRegister button:not(:disabled):active {
        background: #592783;
      }

      #ncmRegister button:disabled {
        background: #f0edf3;
        color: #746b7a;
        border-color: #e8e2ed;
        cursor: default;
      }

      #ncmRegister .register-footer {
        margin-top: 19px;
        text-align: center;
        font-size: 11px;
        color: #756684;
      }

      @media (max-width: 360px) {
        #ncmRegister {
          padding-left: 11px;
          padding-right: 11px;
        }
        #ncmRegister .register-section {
          padding: 15px;
        }
        #ncmRegister .register-header {
          padding: 21px 16px;
        }
      }
    </style>

    <header class="register-header">
      <div class="brand">READY AND EASY CONTACT • NCM TUH</div>
      <h2>ลงทะเบียน NCM / APN</h2>
      <p class="subtitle">สำหรับพยาบาลผู้จัดการรายกรณีและผู้ปฏิบัติการพยาบาลขั้นสูง</p>
    </header>

    <div id="registerStatus"
         class="register-status"
         role="status"
         aria-live="polite">
      กำลังตรวจสอบข้อมูลการลงทะเบียน...
    </div>

    <form id="inviteForm" class="register-card" hidden>
      <section class="register-section">
        <h3 class="section-title">ลงทะเบียน NCM / APN ครั้งแรก</h3>
        <label for="inviteInput">รหัสลงทะเบียนจากผู้ดูแล</label>
        <input type="password" id="inviteInput" autocomplete="off" autocapitalize="none" spellcheck="false" required maxlength="64">
        <p>กรอกรหัสเพื่อเลือกรายชื่อของตนเอง ผู้ดูแลจะตรวจสอบก่อนอนุมัติสิทธิ์</p>
        <a href="./privacy.html" target="_blank" rel="noopener noreferrer">อ่านประกาศความเป็นส่วนตัว</a>
        <button type="submit" id="inviteSubmit">ตรวจสอบรหัส</button>
      </section>
    </form>
    <div id="regRecovery" hidden>
      <button type="button" id="regLoginAgain">เข้าสู่ระบบด้วย LINE อีกครั้ง</button>
    </div>

    <form id="registerForm"
          class="register-card"
          hidden>

      <section class="register-section" aria-labelledby="ncmIdentityTitle">
        <h3 id="ncmIdentityTitle" class="section-title">
          <span class="section-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.2"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/></svg>
          </span>
          ข้อมูลผู้ลงทะเบียน
        </h3>

        <p class="required-note">ช่องที่มีเครื่องหมาย <span class="required">*</span> จำเป็นต้องกรอก</p>

        <div class="field">
          <label for="regName">ชื่อ-นามสกุล <span class="required">*</span></label>
          <select id="regName" required>
            <option value="">กรุณาเลือกรายชื่อผู้รับปรึกษา</option>
          </select>
        </div>

        <div class="field">
          <label for="regRole">บทบาทผู้รับปรึกษา</label>
          <output id="regRole" for="regName" aria-live="polite"
            style="display:block;padding:12px 14px;border-radius:14px;line-height:1.6;overflow-wrap:anywhere"></output>
        </div>
        <div class="field">
          <label for="regDisease">กลุ่มโรคที่รับผิดชอบ</label>
          <input id="regDisease" readonly>
        </div>

        <div class="field">
          <label for="regDepartment">หน่วยงานต้นสังกัด <span class="required">*</span></label>
          <textarea id="regDepartment" rows="3" required></textarea>
        </div>

        <div class="field">
          <label for="regInternalPhone">เบอร์โทรศัพท์ภายใน <span class="required">*</span></label>
          <input id="regInternalPhone" type="tel" required>
        </div>
      </section>

      <section class="register-section" aria-labelledby="ncmServiceTitle">
        <h3 id="ncmServiceTitle" class="section-title">
          <span class="section-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h6"/></svg>
          </span>
          ข้อมูลการให้บริการ
        </h3>

        <div class="field">
          <label for="regServiceHours">วันและเวลาที่ให้บริการ <span class="required">*</span></label>
          <textarea id="regServiceHours" rows="2" required></textarea>
        </div>

        <div class="field">
          <label for="regServiceScope">ขอบเขตการให้บริการ</label>
          <textarea id="regServiceScope" rows="4"></textarea>
        </div>
      </section>

      <section class="register-section" aria-labelledby="ncmContactTitle">
        <h3 id="ncmContactTitle" class="section-title">
          <span class="section-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17h2"/></svg>
          </span>
          ช่องทางประสานงานเพิ่มเติม
        </h3>

        <div class="field">
          <label for="regMobilePhone">เบอร์โทรศัพท์มือถือ (ไม่บังคับ)</label>
          <input id="regMobilePhone" type="tel" aria-describedby="regMobileHint">
          <small id="regMobileHint">สำหรับประสานงานภายใน ไม่แสดงในทำเนียบผู้รับปรึกษา</small>
        </div>
        <div class="field">
          <label for="regGmail">Gmail <span id="regGmailRule"></span></label>
          <input id="regGmail" type="email" inputmode="email" autocomplete="email"
            autocapitalize="none" spellcheck="false" placeholder="name@gmail.com"
            aria-describedby="regGmailHint">
          <small id="regGmailHint"></small>
        </div>
      </section>

      <section class="register-section" aria-labelledby="ncmConfirmTitle">
        <h3 id="ncmConfirmTitle" class="section-title">
          <span class="section-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>
          </span>
          ยืนยันข้อมูล
        </h3>

        <label class="confirm-row" for="regConfirm">
          <input type="checkbox" id="regConfirm" required>
          <span>ข้าพเจ้าตรวจสอบและยืนยันความถูกต้องของข้อมูล</span>
        </label>

        <button id="registerButton" type="submit">
          ยืนยันการลงทะเบียน
        </button>
      </section>

    </form>

    <form id="serviceContentForm" class="register-card" hidden>
      <section class="register-section" aria-labelledby="serviceContentTitle">
        <h3 id="serviceContentTitle" class="section-title">
          <span class="section-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/></svg>
          </span>
          ข้อมูลกลุ่มโรคที่ให้บริการ
        </h3>

        <p class="required-note">กรอกเพิ่มเติมได้โดยไม่ต้องลงทะเบียนใหม่ ข้อมูลจะเผยแพร่หลังผู้ดูแลระบบตรวจสอบ</p>
        <div id="serviceContentStatus" class="register-status" role="status" aria-live="polite" style="margin-bottom:16px;">
          กำลังโหลดข้อมูลกลุ่มโรค...
        </div>
        <div class="field">
          <label for="regPatientPopulation">ลักษณะผู้ป่วยที่อยู่ในความดูแล (ไม่บังคับ)</label>
          <textarea id="regPatientPopulation" rows="4" maxlength="2000" disabled
            placeholder="ระบุกลุ่มผู้ป่วยหรือขอบเขตผู้ป่วยที่ท่านรับผิดชอบ"></textarea>
        </div>
        <div class="field">
          <label for="regReferralCriteria">เกณฑ์การส่งปรึกษา (ไม่บังคับ)</label>
          <textarea id="regReferralCriteria" rows="5" maxlength="2000" disabled
            placeholder="ระบุสถานการณ์หรือช่วงเวลาที่ควรส่งปรึกษา"></textarea>
          <small>กรอกเป็นข้อมูลทั่วไปของกลุ่มโรคเท่านั้น ห้ามระบุชื่อ HN หรือข้อมูลที่ระบุตัวผู้ป่วยได้</small>
        </div>
        <button id="serviceContentSave" type="submit" disabled>บันทึกข้อมูลกลุ่มโรค</button>
        <button id="serviceContentRetry" type="button" hidden>โหลดข้อมูลอีกครั้ง</button>
      </section>
    </form>

    <footer class="register-footer">
      Ready and Easy Contact NCM<br>
      โรงพยาบาลธรรมศาสตร์เฉลิมพระเกียรติ
    </footer>
  `;

  const el = id => root.querySelector("#" + id);

  const status = el("registerStatus");
  const form = el("registerForm");
  const button = el("registerButton");
  const nameSelect = el("regName");

  const serviceForm = el("serviceContentForm");
  const serviceStatus = el("serviceContentStatus");
  const serviceSave = el("serviceContentSave");
  const serviceRetry = el("serviceContentRetry");
  const servicePopulation = el("regPatientPopulation");
  const serviceCriteria = el("regReferralCriteria");
  let serviceLoaded = false;
  let serviceBusy = false;

  let registered = false;
  const gmailInput = el("regGmail");
  function checkGmail() {
    const email = gmailInput.value.trim().toLowerCase();
    let message = "";
    if (!email && gmailInput.required) {
      message = "กรุณากรอก Gmail สำหรับการลงทะเบียนใหม่";
    } else if (email && (email.length > 74 ||
        !/^[a-z0-9]+(?:\.[a-z0-9]+)*(?:\+[a-z0-9_-]+(?:\.[a-z0-9_-]+)*)?@gmail\.com$/.test(email))) {
      message = "กรุณากรอก Gmail ให้ถูกต้อง โดยใช้ @gmail.com เท่านั้น";
    }
    gmailInput.setCustomValidity(message);
    return !message;
  }
  gmailInput.addEventListener("input", checkGmail);
  gmailInput.addEventListener("change", checkGmail);
  let registrationList = [];

  const statusColors = {
    "ยังไม่ได้ลงทะเบียน": "#E5E7EB",
    "รอตรวจสอบและอนุมัติ": "#FEF3C7",
    "ได้รับอนุมัติสิทธิ์": "#DCFCE7",
    "ไม่ผ่านการตรวจสอบ": "#FEE2E2",
    "ระงับสิทธิ์การใช้งาน": "#E5E7EB"
  };

  // Step 13.5.2: user-initiated recovery for the registration page only.
  const recovery = el("regRecovery");
  const again = el("regLoginAgain");
  let expired = false;
  let restarting = false;
  function handleExpired(error) {
    if (!expired && error.message !== "ไม่พบ LINE ID token" && !/\bid\s*token\s+(?:has\s+)?expired\b/i.test(String(error && error.message))) return false;
    expired = true;
    const inside = liff.isInClient();
    status.style.background = "#FFF0CD";
    status.textContent = "เซสชัน LINE หมดอายุ " +
      (inside ? "กรุณาปิดหน้าต่างนี้แล้วเปิดลิงก์ลงทะเบียนใหม่ใน LINE" :
        "กรุณาเข้าสู่ระบบอีกครั้งด้วยบัญชี LINE เดิม") +
      ((!form.hidden || !serviceForm.hidden) ?
        " คัดลอกข้อความที่ยังไม่ได้บันทึกไว้ก่อนออกจากหน้านี้ แล้วตรวจข้อมูลหลังเข้าสู่ระบบก่อนบันทึกซ้ำ" : "");
    recovery.hidden = inside;
    button.disabled = true;
    serviceSave.disabled = true;
    serviceRetry.hidden = true;
    status.scrollIntoView({block:"center"});
    return true;
  }
  again.addEventListener("click", () => {
    if (!expired || restarting || liff.isInClient()) return;
    if ((!form.hidden || !serviceForm.hidden) &&
        !window.confirm("ข้อมูลที่ยังไม่ได้บันทึกอาจหายไป ต้องการเข้าสู่ระบบใหม่หรือไม่")) return;
    restarting = true;
    again.disabled = true;
    try {
      liff.logout();
      // Same tab, fixed app path. No OAuth parameters, tokens or form contents stored.
      try { window.sessionStorage.setItem("ncm.register.pending.v1", String(Date.now())); } catch (_) {}
      const redirectUri = window.location.origin + window.location.pathname + "?mode=register";
      liff.login({redirectUri});
    } catch (error) {
      status.textContent = "เปิดหน้าเข้าสู่ระบบไม่ได้ กรุณาปิดแท็บแล้วเปิดลิงก์ลงทะเบียนใหม่";
      restarting = false;
      again.disabled = false;
    }
  });

  let inviteCode = "";
  const inviteForm = el("inviteForm");
  const inviteInput = el("inviteInput");
  const inviteSubmit = el("inviteSubmit");
  async function callBackend(action, formData) {
    if (expired) throw new Error("เซสชัน LINE หมดอายุ");

    const idToken = liff.getIDToken();

    if (!idToken) {
      throw new Error("ไม่พบ LINE ID token");
    }

    const response = await fetch(backendUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: action,
        inviteCode: ["getNCMRegistrationList","registerNCM"].includes(action) ? inviteCode : undefined,
        idToken: idToken,
        formData: formData
      })
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(
        result.error || "ไม่สามารถดำเนินการได้"
      );
    }

    return result;

  }

  function setServiceBusy(busy) {
    serviceBusy = busy;
    servicePopulation.disabled = busy || !serviceLoaded;
    serviceCriteria.disabled = busy || !serviceLoaded;
    serviceSave.disabled = expired || busy || !serviceLoaded;
    serviceRetry.disabled = busy;
  }

  function showServiceContent(content, prefix = "") {
    if (!content || typeof content.patientPopulation !== "string" ||
        typeof content.referralCriteria !== "string") {
      throw new Error("รูปแบบข้อมูลกลุ่มโรคไม่ถูกต้อง");
    }
    servicePopulation.value = content.patientPopulation;
    serviceCriteria.value = content.referralCriteria;
    const state = content.serviceContentStatus || "ยังไม่ได้กรอกข้อมูล";
    serviceStatus.textContent = prefix + "สถานะข้อมูล: " + state;
    serviceStatus.style.background = state === "ผ่านการตรวจสอบ"
      ? "#DCFCE7" : state === "รอตรวจสอบ" ? "#FEF3C7" : "#F0EDF3";
  }

  async function loadServiceContent() {
    if (serviceBusy) return;
    serviceLoaded = false;
    serviceRetry.hidden = true;
    setServiceBusy(true);
    serviceStatus.textContent = "กำลังโหลดข้อมูลกลุ่มโรค...";
    serviceStatus.style.background = "#F1E8FA";
    try {
      const result = await callBackend("getNCMServiceContent");
      showServiceContent(result.content);
      serviceLoaded = true;
    } catch (error) {
      if (handleExpired(error)) return;
      serviceStatus.textContent = "โหลดข้อมูลกลุ่มโรคไม่สำเร็จ: " + error.message;
      serviceStatus.style.background = "#FEE2E2";
      serviceRetry.hidden = false;
    } finally {
      setServiceBusy(false);
    }
  }

  serviceRetry.addEventListener("click", loadServiceContent);
  serviceForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!serviceLoaded || serviceBusy || serviceForm.hidden) return;
    setServiceBusy(true);
    serviceSave.textContent = "กำลังบันทึกข้อมูล...";
    try {
      const result = await callBackend("updateNCMServiceContent", {
        patientPopulation: servicePopulation.value.trim(),
        referralCriteria: serviceCriteria.value.trim()
      });
      showServiceContent(result.content,
        result.changed === false ? "ไม่มีข้อมูลเปลี่ยนแปลง | " : "บันทึกข้อมูลสำเร็จ | ");
    } catch (error) {
      if (handleExpired(error)) return;
      serviceStatus.textContent = "ยังไม่สามารถยืนยันผลการบันทึก: " + error.message +
        " กรุณาตรวจสอบข้อมูลก่อนบันทึกอีกครั้ง";
      serviceStatus.style.background = "#FEE2E2";
      // Preserve the user's unsaved draft on error.
    } finally {
      setServiceBusy(false);
      serviceSave.textContent = "บันทึกข้อมูลกลุ่มโรค";
    }
  });

  function fillProfile(profile) {
    const roleBox = el("regRole");
    const role = profile.role;
    const [label, bg, fg] = role === "APN"
      ? ["APN • ผู้ปฏิบัติการพยาบาลขั้นสูง", "#DCFCE7", "#135336"]
      : role === "NCM"
      ? ["NCM • พยาบาลผู้จัดการรายกรณี", "#F1E8FA", "#572284"]
      : profile.ncmId
      ? ["ไม่พบบทบาท กรุณาติดต่อผู้ดูแลทะเบียน", "#FFF1CF", "#744308"]
      : ["แสดงอัตโนมัติเมื่อเลือกชื่อ", "#F6F4F9", "#655A70"];
    roleBox.textContent = label;
    roleBox.style.background = bg;
    roleBox.style.color = fg;

    el("regDisease").value =
      profile.diseaseGroup || "";

    el("regDepartment").value =
      profile.department || "";

    el("regInternalPhone").value =
      profile.internalPhone || "";

    el("regServiceHours").value =
      profile.serviceHours || "";

    el("regServiceScope").value =
      profile.serviceScope || "";

    el("regMobilePhone").value =
      profile.mobilePhone || "";

    gmailInput.required = !registered;
    gmailInput.value = registered ? (profile.gmail || "") : "";
    gmailInput.setCustomValidity("");
    const rule = el("regGmailRule");
    rule.textContent = registered ? "(ไม่บังคับ)" : "*";
    rule.className = registered ? "" : "required";
    el("regGmailHint").textContent = "ใช้เฉพาะ @gmail.com สำหรับประสานงานภายใน ไม่แสดงในทำเนียบผู้รับปรึกษา" +
      (registered && profile.gmail ? " หากเว้นว่าง ระบบจะเก็บ Gmail เดิมไว้" : "");

  }

  async function loadRegistration() {

    form.hidden = true;
    serviceForm.hidden = true;

    const result = await callBackend(
      "getNCMRegistrationProfile"
    );

    const profile = result.profile;

    registered = profile.registered;
    inviteForm.hidden = true;
    if (registered) inviteCode = "";

    nameSelect.replaceChildren(
      new Option("กรุณาเลือกรายชื่อผู้รับปรึกษา", "")
    );

    el("regConfirm").checked = false;

    if (registered) {

      status.textContent =
        "สถานะ: " + profile.registrationStatus;

      status.style.background =
        statusColors[profile.registrationStatus] ||
        "#F1E8FA";

      const allowedStatuses = [
        "รอตรวจสอบและอนุมัติ",
        "ได้รับอนุมัติสิทธิ์"
      ];

      if (!allowedStatuses.includes(
        profile.registrationStatus
      )) {

        status.textContent +=
          " กรุณาติดต่อผู้ดูแลระบบ";

        return;

      }

      nameSelect.replaceChildren(
        new Option(profile.ncmName, profile.ncmId)
      );

      nameSelect.disabled = true;

      fillProfile(profile);

      button.textContent = "บันทึกการแก้ไขข้อมูล";

      form.hidden = false;

      // New section only for the already registered, editable statuses.
      // Do not reload a successfully loaded section when the old profile is saved:
      // any unsaved service-content draft remains in the form.
      serviceForm.hidden = false;
      if (!serviceLoaded && !serviceBusy) await loadServiceContent();

    } else {

      status.textContent =
        "เชื่อมต่อ LINE สำเร็จ กรุณาลงทะเบียน";

      status.style.background =
        statusColors["ยังไม่ได้ลงทะเบียน"];

      if (!inviteCode) {
        status.textContent = "กรุณากรอกรหัสลงทะเบียนก่อนเลือกรายชื่อ";
        inviteForm.hidden = false;
        return;
      }
      const listResult = await callBackend(
        "getNCMRegistrationList"
      );

      registrationList =
        listResult.registrationList || [];

      if (registrationList.length === 0) {

        status.textContent =
          "ไม่มีรายชื่อที่สามารถลงทะเบียนได้ กรุณาติดต่อผู้ดูแลระบบ";

        return;

      }

      nameSelect.disabled = false;

      registrationList.forEach(item => {

        nameSelect.add(
          new Option(item.ncmName, item.ncmId)
        );

      });

      fillProfile({});

      button.textContent = "ยืนยันการลงทะเบียน";

      form.hidden = false;

    }

  }

  inviteForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (inviteSubmit.disabled || expired) return;
    inviteCode = inviteInput.value.trim().toUpperCase();
    inviteInput.value = "";
    if (!inviteCode) return;
    inviteSubmit.disabled = true;
    status.textContent = "กำลังตรวจสอบรหัส…";
    try { await loadRegistration(); }
    catch(error) {
      inviteCode = "";
      if (handleExpired(error)) return;
      inviteForm.hidden = false;
      status.textContent = error.message;
      status.style.background = "#FEE2E2";
    } finally { inviteSubmit.disabled = expired; }
  });

  nameSelect.addEventListener("change", () => {

    const selected = registrationList.find(
      item => item.ncmId === nameSelect.value
    );

    fillProfile(selected || {});

  });

  form.addEventListener("submit", async event => {

    event.preventDefault();

    if (!checkGmail()) {
      gmailInput.reportValidity();
      return;
    }
    const submittedGmail = gmailInput.value.trim().toLowerCase();
    button.disabled = true;
    button.textContent = "กำลังบันทึกข้อมูล...";

    try {

      const formData = {

        ncmId: nameSelect.value,

        department:
          el("regDepartment").value.trim(),

        internalPhone:
          el("regInternalPhone").value.trim(),

        serviceHours:
          el("regServiceHours").value.trim(),

        serviceScope:
          el("regServiceScope").value.trim(),

        mobilePhone:
          el("regMobilePhone").value.trim(),
        gmail: submittedGmail

      };

      const action = registered
        ? "updateNCMProfile"
        : "registerNCM";

      await callBackend(action, formData);
      inviteCode = "";

      await loadRegistration();
      if (expired) return;

      if (submittedGmail && gmailInput.value.trim().toLowerCase() !== submittedGmail) {
        status.textContent = "ข้อมูลที่โหลดกลับมายังไม่ตรงกับ Gmail ที่ส่ง กรุณาตรวจสอบคอลัมน์ V ก่อนบันทึกซ้ำ";
        status.style.background = "#FEF3C7";
        return;
      }

      status.textContent =
        "บันทึกข้อมูลสำเร็จ | " +
        status.textContent;

    } catch (error) {
      if (handleExpired(error)) return;

      status.textContent =
        "ไม่สามารถยืนยันผลการบันทึกได้: " +
        error.message +
        " กรุณาเปิดลิงก์ใหม่เพื่อตรวจสอบสถานะ";

      status.style.background = "#FEE2E2";

    } finally {

      button.disabled = expired;

      button.textContent = registered
        ? "บันทึกการแก้ไขข้อมูล"
        : "ยืนยันการลงทะเบียน";

    }

  });

  try {

    await loadRegistration();

  } catch (error) {
      if (handleExpired(error)) return;

    status.textContent =
      "เกิดข้อผิดพลาด: " + error.message;

    status.style.background = "#FEE2E2";

  }

};
