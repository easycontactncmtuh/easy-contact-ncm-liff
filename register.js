window.renderNCMRegister = async function (backendUrl) {

  const root = document.createElement("div");
  root.id = "ncmRegister";

  document.body.classList.add("ncm-register-mode");
  document.body.appendChild(root);

  // UI only — registration actions, fields, permissions and backend contract
  // below are kept exactly as in the existing production DEMO.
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
      <h2>ลงทะเบียน NCM</h2>
      <p class="subtitle">ระบบลงทะเบียนพยาบาลผู้จัดการรายกรณี</p>
    </header>

    <div id="registerStatus"
         class="register-status"
         role="status"
         aria-live="polite">
      กำลังตรวจสอบข้อมูลการลงทะเบียน...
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
            <option value="">กรุณาเลือกรายชื่อ NCM</option>
          </select>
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
          <small id="regMobileHint">สำหรับประสานงานภายใน ไม่แสดงในทำเนียบ NCM</small>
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

  let registered = false;
  let registrationList = [];

  const statusColors = {
    "ยังไม่ได้ลงทะเบียน": "#E5E7EB",
    "รอตรวจสอบและอนุมัติ": "#FEF3C7",
    "ได้รับอนุมัติสิทธิ์": "#DCFCE7",
    "ไม่ผ่านการตรวจสอบ": "#FEE2E2",
    "ระงับสิทธิ์การใช้งาน": "#E5E7EB"
  };

  async function callBackend(action, formData) {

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

  function fillProfile(profile) {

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

  }

  async function loadRegistration() {

    form.hidden = true;

    const result = await callBackend(
      "getNCMRegistrationProfile"
    );

    const profile = result.profile;

    registered = profile.registered;

    nameSelect.replaceChildren(
      new Option("กรุณาเลือกรายชื่อ NCM", "")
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

    } else {

      status.textContent =
        "เชื่อมต่อ LINE สำเร็จ กรุณาลงทะเบียน";

      status.style.background =
        statusColors["ยังไม่ได้ลงทะเบียน"];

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

  nameSelect.addEventListener("change", () => {

    const selected = registrationList.find(
      item => item.ncmId === nameSelect.value
    );

    fillProfile(selected || {});

  });

  form.addEventListener("submit", async event => {

    event.preventDefault();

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
          el("regMobilePhone").value.trim()

      };

      const action = registered
        ? "updateNCMProfile"
        : "registerNCM";

      await callBackend(action, formData);

      await loadRegistration();

      status.textContent =
        "บันทึกข้อมูลสำเร็จ | " +
        status.textContent;

    } catch (error) {

      status.textContent =
        "ไม่สามารถยืนยันผลการบันทึกได้: " +
        error.message +
        " กรุณาเปิดลิงก์ใหม่เพื่อตรวจสอบสถานะ";

      status.style.background = "#FEE2E2";

    } finally {

      button.disabled = false;

      button.textContent = registered
        ? "บันทึกการแก้ไขข้อมูล"
        : "ยืนยันการลงทะเบียน";

    }

  });

  try {

    await loadRegistration();

  } catch (error) {

    status.textContent =
      "เกิดข้อผิดพลาด: " + error.message;

    status.style.background = "#FEE2E2";

  }

};
