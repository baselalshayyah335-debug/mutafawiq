<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>لوحة الإدارة | متفوق</title>
  <link rel="stylesheet" href="styles.css">
  <style>
    body {
      background: #f5f6fc;
      font-family: Cairo, sans-serif;
      color: #18213b;
    }
    .admin-wrap {
      width: min(950px, 94%);
      margin: 35px auto;
    }
    .admin-head, .panel {
      background: white;
      padding: 22px;
      border-radius: 18px;
      margin-bottom: 18px;
      box-shadow: 0 5px 20px #18213b0b;
    }
    h1 { margin-top: 0; }
    input, select, textarea {
      width: 100%;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 10px;
      margin: 7px 0 14px;
      font: inherit;
      background: white;
    }
    textarea { min-height: 85px; }
    button {
      border: 0;
      background: #4338ca;
      color: white;
      padding: 11px 18px;
      border-radius: 10px;
      font: inherit;
      cursor: pointer;
      margin: 4px;
    }
    button.secondary { background: #64748b; }
    button.danger { background: #dc2626; }
    .resource {
      border: 1px solid #e8e8ef;
      border-radius: 12px;
      padding: 15px;
      margin: 12px 0;
      background: #fff;
    }
    .muted { color: #68728a; }
    .hidden { display: none; }
    #message { margin: 12px 0; font-weight: bold; }
    label { font-weight: 700; }
  </style>
</head>
<body>

<div class="admin-wrap">
  <header class="admin-head">
    <h1>🎓 لوحة إدارة متفوق</h1>
    <p class="muted">إدارة الملخصات والفيديوهات والاختبارات</p>
    <a href="index.html">العودة إلى الموقع</a>
  </header>

  <div class="panel">
    <h2>حالة الدخول</h2>
    <p id="status">جارٍ التحقق من الحساب...</p>
    <button id="logoutBtn" class="secondary hidden">تسجيل الخروج</button>
  </div>

  <div id="dashboard" class="hidden">
    <section class="panel">
      <h2 id="formTitle">إضافة محتوى جديد</h2>

      <form id="resourceForm">
        <label>عنوان المحتوى</label>
        <input id="title" required maxlength="150" placeholder="مثلاً: ملخص الوحدة الأولى">

        <label>الصف</label>
        <select id="grade" required>
          <option value="">اختر الصف</option>
          <option value="1">الأول</option>
          <option value="2">الثاني</option>
          <option value="3">الثالث</option>
          <option value="4">الرابع</option>
          <option value="5">الخامس</option>
          <option value="6">السادس</option>
          <option value="7">السابع</option>
          <option value="8">الثامن</option>
          <option value="9">التاسع</option>
          <option value="10">العاشر</option>
          <option value="11">الحادي عشر</option>
        </select>

        <label>المادة</label>
        <select id="subject" required>
          <option value="">اختر المادة</option>
          <option>الرياضيات</option>
          <option>اللغة العربية</option>
          <option>اللغة الإنجليزية</option>
          <option>الكيمياء</option>
          <option>الفيزياء</option>
          <option>الأحياء</option>
          <option>التكنولوجيا</option>
          <option>التربية الإسلامية</option>
          <option>التاريخ</option>
          <option>الجغرافيا</option>
        </select>

        <label>الفصل الدراسي</label>
        <select id="semester" required>
          <option value="1">الفصل الأول</option>
          <option value="2">الفصل الثاني</option>
        </select>

        <label>نوع المحتوى</label>
        <select id="type" required>
          <option value="summaries">ملخص</option>
          <option value="videos">فيديو</option>
          <option value="tests">اختبار</option>
        </select>

        <label>رابط المحتوى</label>
        <input id="url" type="url" placeholder="https://...">

        <label>وصف المحتوى</label>
        <textarea id="description" placeholder="اكتب وصفاً مختصراً"></textarea>

        <button type="submit" id="saveBtn">إضافة المحتوى</button>
        <button type="button" class="secondary hidden" id="cancelBtn">إلغاء التعديل</button>
      </form>
      <p id="message"></p>
    </section>

    <section class="panel">
      <h2>المحتويات المضافة</h2>
      <button id="refreshBtn" class="secondary">تحديث القائمة</button>
      <div id="resourcesList">جارٍ تحميل المحتوى...</div>
    </section>
  </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="supabase-config.js"></script>

<script>
(async function () {
  const status = document.getElementById("status");
  const dashboard = document.getElementById("dashboard");
  const message = document.getElementById("message");

  if (!window.supabase || !window.MUTAFAWIQ_SUPABASE_URL ||
      !window.MUTAFAWIQ_SUPABASE_KEY) {
    status.textContent = "تعذر الاتصال بإعدادات Supabase.";
    return;
  }

  const db = window.supabase.createClient(
    window.MUTAFAWIQ_SUPABASE_URL,
    window.MUTAFAWIQ_SUPABASE_KEY
  );

  let currentUser = null;
  let editingId = null;

  const $ = id => document.getElementById(id);

  function notify(text, error = false) {
    message.textContent = text;
    message.style.color = error ? "#dc2626" : "#15803d";
  }

  async function checkAdmin() {
    const { data: sessionData, error: sessionError } =
      await db.auth.getSession();

    if (sessionError || !sessionData.session) {
      status.textContent = "سجّل الدخول من الصفحة الرئيسية أولاً، ثم ارجع إلى لوحة الإدارة.";
      return;
    }

    currentUser = sessionData.session.user;

    const { data, error } = await db
      .from("admin_users")
      .select("user_id")
      .eq("user_id", currentUser.id)
      .maybeSingle();

    if (error) {
      status.textContent = "تعذر التحقق من صلاحيات المدير: " + error.message;
      return;
    }

    if (!data) {
      status.textContent = "هذا الحساب لا يملك صلاحية إدارة الموقع.";
      return;
    }

    status.textContent = "تم التحقق من صلاحية المدير.";
    $("logoutBtn").classList.remove("hidden");
    dashboard.classList.remove("hidden");
    await loadResources();
  }

  async function loadResources() {
    $("resourcesList").textContent = "جارٍ تحميل المحتوى...";

    const { data, error } = await db
      .from("resources")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      $("resourcesList").textContent = "حدث خطأ: " + error.message;
      return;
    }

    if (!data.length) {
      $("resourcesList").textContent = "لا يوجد محتوى مضاف حتى الآن.";
      return;
    }

    $("resourcesList").replaceChildren();

    const typeNames = {
      summaries: "ملخص",
      videos: "فيديو",
      tests: "اختبار"
    };

    data.forEach(item => {
      const card = document.createElement("div");
      card.className = "resource";

      const heading = document.createElement("h3");
      heading.textContent = item.title;

      const details = document.createElement("p");
      details.textContent =
        "الصف " + item.grade + " | " + item.subject +
        " | الفصل " + item.semester + " | " +
        (typeNames[item.type] || item.type);

      const description = document.createElement("p");
      description.textContent = item.description || "";

      const edit = document.createElement("button");
      edit.textContent = "تعديل";
      edit.addEventListener("click", () => editResource(item));

      const remove = document.createElement("button");
      remove.textContent = "حذف";
      remove.className = "danger";
      remove.addEventListener("click", () => deleteResource(item.id));

      card.append(heading, details, description, edit, remove);

      if (item.url) {
        const link = document.createElement("a");
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "فتح المحتوى";
        card.append(document.createElement("br"), link);
      }

      $("resourcesList").append(card);
    });
  }

  function editResource(item) {
    editingId = item.id;
    $("title").value = item.title;
    $("grade").value = String(item.grade);
    $("subject").value = item.subject;
    $("semester").value = String(item.semester);
    $("type").value = item.type;
    $("url").value = item.url || "";
    $("description").value = item.description || "";
    $("formTitle").textContent = "تعديل المحتوى";
    $("saveBtn").textContent = "حفظ التعديلات";
    $("cancelBtn").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    editingId = null;
    $("resourceForm").reset();
    $("formTitle").textContent = "إضافة محتوى جديد";
    $("saveBtn").textContent = "إضافة المحتوى";
    $("cancelBtn").classList.add("hidden");
  }

  $("resourceForm").addEventListener("submit", async event => {
    event.preventDefault();
    notify("جارٍ الحفظ...");

    const item = {
      title: $("title").value.trim(),
      grade: Number($("grade").value),
      subject: $("subject").value,
      semester: Number($("semester").value),
      type: $("type").value,
      url: $("url").value.trim() || null,
      description: $("description").value.trim() || null
    };

    const result = editingId
      ? await db.from("resources").update(item).eq("id", editingId)
      : await db.from("resources").insert(item);

    if (result.error) {
      notify("تعذر الحفظ: " + result.error.message, true);
      return;
    }

    notify(editingId ? "تم تعديل المحتوى بنجاح." : "تمت إضافة المحتوى بنجاح.");
    resetForm();
    await loadResources();
  });

  async function deleteResource(id) {
    if (!confirm("هل أنت متأكد من حذف هذا المحتوى؟")) return;

    const { error } = await db.from("resources").delete().eq("id", id);

    if (error) {
      notify("تعذر الحذف: " + error.message, true);
      return;
    }

    notify("تم حذف المحتوى.");
    await loadResources();
  }

  $("cancelBtn").addEventListener("click", resetForm);
  $("refreshBtn").addEventListener("click", loadResources);

  $("logoutBtn").addEventListener("click", async () => {
    const { error } = await db.auth.signOut();
    if (error) {
      status.textContent = "تعذر تسجيل الخروج: " + error.message;
      return;
    }
    window.location.href = "index.html";
  });

  await checkAdmin();
})();
</script>

</body>
</html>
