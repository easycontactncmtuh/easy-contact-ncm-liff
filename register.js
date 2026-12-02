window.renderNCMRegister = async function (backendUrl) {

  const root = document.createElement("div");
  root.id = "ncmRegister";

  document.body.appendChild(root);

  root.innerHTML = `
    <style>
      #ncmRegister {
        max-width: 520px;
        margin: 16px auto;
        padding: 16px;
        font-family: Arial, sans-serif;
        color: #48216d;
      }

      #ncmRegister * {
        box-sizing: border-box;
      }

      #ncmRegister .register-header {
        background: #7626b5;
        color: white;
        padding: 24px 16px;
        border-radius: 16px;
        text-align: center;
      }

      #ncmRegister .register-card {
        background: #faf6ff;
        border: 1px solid #e2d3f2;
        border-radius: 16px;
        padding: 20px;
        margin-top: 16px;
      }

      #ncmRegister label {
        display: block;
        font-weight: bold;
        margin-top: 16px;
        margin-bottom: 6px;
      }

      #ncmRegister input:not([type="checkbox"]),
      #ncmRegister select,
      #ncmRegister textarea {
        width: 100%;
        padding: 12px;
        border: 1px solid #d3c1e7;
        border-radius: 8px;
        background: white;
        font-size: 16px;
      }

      #ncmRegister input[readonly] {
        background: #eee8f5;
      }

      #ncmRegister button {
        width: 100%;
        padding: 14px;
        margin-top: 20px;
        border: none;
        border-radius: 12px;
        background: #ffd54f;
        color: #48216d;
        font-size: 17px;
        font-weight: bold;
        cursor: pointer;
      }

      #ncmRegister button:disabled {
        opacity: 0.55;
        cursor: default;
      }

      #ncmRegister .register-status {
        padding: 12px;
        margin-top: 16px;
        border-radius: 10px;
        background: #f1e8fa;
        overflow-wrap: anywhere;
      }
    </style>

    <div class="register-header">
      <h2>NCM Register</h2>
      <strong>Ready and Easy Contact NCM TUH</strong>
      <p>ระบบลงทะเบียนพยาบาลผู้จัดการรายกรณี</p>
    </div>

    <div id="registerStatus"
         class="register-status"
         role="status"
         aria-live="polite">
      กำลังตรวจสอบข้อมูลการลงทะเบียน...
    </div>

    <form id="registerForm"
          class="register-card"
          hidden>

      <label for="regName">
        ชื่อ-นามสกุล *
      </label>

      <select id="regName" required>
        <option value="">กรุณาเลือกรายชื่อ NCM</option>
      </select>

      <label for="regDisease">
        กลุ่มโรคที่รับผิดชอบ
      </label>

      <input id="regDisease" readonly>

      <label for="regDepartment">
        หน่วยงานต้นสังกัด *
      </label>

      <textarea id="regDepartment"
                rows="3" required></textarea>

      <label for="regInternalPhone">
        เบอร์โทรศัพท์ภายใน *
      </label>

      <input id="regInternalPhone"
             type="tel" required>

      <label for="regServiceHours">
        วันและเวลาที่ให้บริการ *
      </label>

      <textarea id="regServiceHours"
                rows="2" required></textarea>

      <label for="regServiceScope">
        ขอบเขตการให้บริการ
      </label>

      <textarea id="regServiceScope"
                rows="4"></textarea>

      <label for="regMobilePhone">
        เบอร์โทรศัพท์มือถือ (ไม่บังคับ)
      </label>

      <input id="regMobilePhone" type="tel">

      <small>
        สำหรับประสานงานภายใน
        ไม่แสดงในทำเนียบ NCM
      </small>

      <label>
        <input type="checkbox"
               id="regConfirm" required>
        ข้าพเจ้าตรวจสอบและยืนยันความถูกต้องของข้อมูล
      </label>

      <button id="registerButton" type="submit">
        ยืนยันการลงทะเบียน
      </button>

    </form>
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
