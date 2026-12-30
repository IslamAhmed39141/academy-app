import { useCallback, useEffect, useState } from 'react'

const translations = {
  Dashboard: 'لوحة التحكم', Students: 'الطلاب', Payments: 'المدفوعات', Schedule: 'الجدول', Attendance: 'الحضور', Pellets: 'المكافآت', Expenses: 'المصروفات', Incidents: 'الحوادث', Leads: 'العملاء المحتملون', Reports: 'التقارير', Settings: 'الإعدادات', Academy: 'الأكاديمية', Admin: 'المدير', Administrator: 'مسؤول النظام',
  'Main navigation': 'التنقل الرئيسي', 'Open sidebar': 'فتح القائمة الجانبية', Notifications: 'الإشعارات', 'Mark all as read': 'تحديد الكل كمقروء', 'Close menu': 'إغلاق القائمة', Logout: 'تسجيل الخروج',
  'Students Management': 'إدارة الطلاب', 'Payments Management': 'إدارة المدفوعات', 'Session Schedule': 'جدول الحصص', 'Attendance Tracking': 'متابعة الحضور', 'Pellets Inventory': 'مخزون المكافآت', 'Expenses Tracking': 'متابعة المصروفات', 'Incidents Report': 'تقرير الحوادث', 'Leads Management': 'إدارة العملاء المحتملين', 'Academy Settings': 'إعدادات الأكاديمية',
  'Add New Student': 'إضافة طالب', 'Add New Payment': 'إضافة دفعة', 'Add New Session': 'إضافة حصة', 'Add Attendance Record': 'إضافة سجل حضور', 'Add New Item': 'إضافة عنصر', 'Add New Expense': 'إضافة مصروف', 'Add New Incident': 'إضافة حادثة', 'Add New Lead': 'إضافة عميل محتمل', 'Add Record': 'إضافة سجل', 'Add Payment': 'إضافة دفعة', 'Add Session': 'إضافة حصة', 'Add Incident': 'إضافة حادثة', 'Add Lead': 'إضافة عميل محتمل', 'Add Item': 'إضافة عنصر',
  Edit: 'تعديل', Delete: 'حذف', Update: 'تحديث', Cancel: 'إلغاء', Save: 'حفظ', Actions: 'الإجراءات', Name: 'الاسم', Age: 'العمر', Package: 'الباقة', Status: 'الحالة', Balance: 'الرصيد', ID: 'المعرّف', Student: 'الطالب', Date: 'التاريخ', Amount: 'المبلغ', Method: 'الطريقة', Type: 'النوع', Description: 'الوصف', Resolved: 'تم الحل', Notes: 'ملاحظات', Quantity: 'الكمية', Unit: 'الوحدة', 'Total Stock': 'إجمالي المخزون', 'Min Stock': 'الحد الأدنى للمخزون',
  'Edit Student': 'تعديل بيانات الطالب', 'Edit Payment': 'تعديل الدفعة', 'Edit Session': 'تعديل الحصة', 'Edit Record': 'تعديل السجل', 'Edit Item': 'تعديل العنصر', 'Edit Expense': 'تعديل المصروف', 'Edit Incident': 'تعديل الحادثة', 'Edit Lead': 'تعديل العميل المحتمل',
  'Select Student': 'اختر طالبًا', 'Select Category': 'اختر فئة', 'Guardian Name': 'اسم ولي الأمر', 'Guardian Phone': 'هاتف ولي الأمر', 'Emergency Contact': 'جهة اتصال للطوارئ', 'Contact Name': 'اسم جهة الاتصال', 'Contact Phone': 'هاتف جهة الاتصال', 'Contact Email': 'بريد جهة الاتصال', 'Transaction ID': 'رقم المعاملة', 'Session Type': 'نوع الحصة', Duration: 'المدة', Topic: 'الموضوع', Address: 'العنوان', Phone: 'الهاتف', Email: 'البريد الإلكتروني', Website: 'الموقع الإلكتروني', Source: 'المصدر', 'Assigned To': 'مسند إلى',
  Active: 'نشط', Pending: 'قيد الانتظار', Graduated: 'متخرج', Present: 'حاضر', Absent: 'غائب', Late: 'متأخر', Paid: 'مدفوع', Overdue: 'متأخر السداد', Cash: 'نقدًا', Card: 'بطاقة', Mobile: 'هاتف محمول', New: 'جديد', Qualified: 'مؤهل', Contacted: 'تم التواصل', Converted: 'تم التحويل', Yes: 'نعم', No: 'لا', 'Low Stock': 'مخزون منخفض', OK: 'جيد', Standard: 'عادية', Premium: 'مميزة', Trial: 'تجريبية',
  sessions: 'حصص', 'Morning Session': 'حصة صباحية', 'Evening Session': 'حصة مسائية', 'Total Sessions': 'إجمالي الحصص', 'Total Students': 'إجمالي الطلاب', 'Total Collected': 'إجمالي المحصّل', 'Total Pending': 'إجمالي المعلّق', 'Attendance Rate': 'معدل الحضور', 'Net Revenue': 'صافي الإيرادات', 'Pellet Stock': 'مخزون المكافآت', 'Quick Stats': 'إحصاءات سريعة', 'Collection Rate': 'معدل التحصيل', 'Upcoming Sessions': 'الحصص القادمة', 'Recent Payments': 'المدفوعات الأخيرة', 'No upcoming sessions': 'لا توجد حصص قادمة', 'No payments recorded': 'لا توجد مدفوعات مسجلة', 'Below minimum stock': 'أقل من الحد الأدنى للمخزون', 'Stock adequate': 'المخزون كافٍ',
  'Filter Report': 'تصفية التقرير', 'Apply Filters': 'تطبيق عوامل التصفية', 'Monthly Report': 'التقرير الشهري', 'Payments Due Today': 'المدفوعات المستحقة اليوم', 'Start Date': 'تاريخ البداية', 'End Date': 'تاريخ النهاية', 'Total Revenue': 'إجمالي الإيرادات', 'New Students': 'الطلاب الجدد', 'Settings Group': 'مجموعة الإعدادات', 'Academy Configuration': 'إعدادات الأكاديمية', 'Reset All Settings': 'إعادة ضبط جميع الإعدادات', 'Auto-Renew On': 'التجديد التلقائي مفعّل', 'Auto-Renew Off': 'التجديد التلقائي متوقف', 'Email Notifications On': 'إشعارات البريد مفعّلة', 'Email Notifications Off': 'إشعارات البريد متوقفة', 'SMS Notifications On': 'إشعارات الرسائل مفعّلة', 'SMS Notifications Off': 'إشعارات الرسائل متوقفة',
  'Renewal Alerts': 'تنبيهات التجديد', 'Overdue Payments': 'مدفوعات متأخرة', 'Minors Without Guardian': 'قاصرون دون ولي أمر', 'Missing Waivers': 'إقرارات ناقصة', 'Follow-up Leads': 'عملاء يحتاجون متابعة', 'Unresolved Incidents': 'حوادث لم تُحل', 'Restock needed': 'يلزم إعادة التخزين', 'Capacity': 'السعة', 'Enrolled': 'المسجلون', 'Receipt': 'الإيصال', 'Coach': 'المدرب', Location: 'الموقع', 'Day/Time': 'اليوم والوقت',
  'pieces': 'قطعة', 'Bank Transfer': 'تحويل بنكي', '2 min ago': 'منذ دقيقتين', '1 hour ago': 'منذ ساعة', '3 hours ago': 'منذ 3 ساعات', Yesterday: 'أمس',
  students: 'طلاب', 'need renewal': 'يحتاجون إلى التجديد', 'leads pending': 'عملاء محتملون بانتظار المتابعة', 'Active Students': 'الطلاب النشطون', Alerts: 'التنبيهات', Current: 'الحالي', 'students need renewal': 'طلاب يحتاجون إلى التجديد', overdue: 'متأخر', 'at risk': 'معرّض للخطر', missing: 'ناقص', unresolved: 'لم يُحل', attendance: 'الحضور', present: 'حاضر', net: 'الصافي', vs: 'مقارنة بـ',
  'New Lead': 'عميل محتمل جديد', 'Attendance Alert': 'تنبيه حضور', 'Payment Received': 'تم استلام دفعة', 'Session Cancelled': 'تم إلغاء الحصة', 'Full Payment': 'دفعة كاملة', Installment: 'قسط', 'Premium package expires soon': 'تنتهي الباقة المميزة قريبًا', 'Pending status - follow up': 'الحالة معلّقة - يلزم المتابعة', 'No minors without guardian on record': 'لا يوجد قاصرون دون ولي أمر مسجل', 'All students have current waivers': 'إقرارات جميع الطلاب سارية', 'schedule trial': 'حدد موعدًا تجريبيًا', 'budget discussion': 'مناقشة الميزانية', 'net replacement pending': 'بانتظار استبدال الشبكة',
  'Total Payments': 'إجمالي المدفوعات', 'Paid Payments': 'المدفوعات المسددة', 'Pending Payments': 'المدفوعات المعلقة', 'Due Date': 'تاريخ الاستحقاق', 'Payment Date': 'تاريخ الدفع', 'Payment Method': 'طريقة الدفع', 'Membership Status': 'حالة العضوية', 'Resolution Notes': 'ملاحظات الحل', 'Opening Hours': 'ساعات العمل', 'Membership Duration (months)': 'مدة العضوية (بالأشهر)', 'Email Notifications': 'إشعارات البريد الإلكتروني', 'SMS Notifications': 'إشعارات الرسائل النصية',
  'Trial Session': 'حصة تجريبية', 'Student / Enrolled': 'الطالب / المسجلون', 'Day / Date': 'اليوم / التاريخ', 'Time / Duration': 'الوقت / المدة', 'Topic / Location': 'الموضوع / الموقع', 'Session': 'الحصة', 'Pellets Earned': 'المكافآت المكتسبة', 'Amount Paid': 'المبلغ المدفوع', 'Amount Due': 'المبلغ المستحق', 'Current Stock': 'المخزون الحالي', 'Total Expenses': 'إجمالي المصروفات', 'Expense Category': 'فئة المصروف',
  'Facility': 'المرافق', Equipment: 'المعدات', 'Other': 'أخرى', kg: 'كجم', units: 'وحدة',
  'Switch language to Arabic': 'التبديل إلى العربية', 'Switch language to English': 'التبديل إلى الإنجليزية',
  'Search records': 'ابحث في السجلات', 'Search records...': 'ابحث في السجلات...', Search: 'بحث', records: 'السجلات', 'No matching records': 'لا توجد سجلات مطابقة', 'Clear search': 'مسح البحث', Clear: 'مسح',
  'Confirm deletion': 'تأكيد الحذف', 'This record will be removed from this browser.': 'سيتم حذف هذا السجل من هذا المتصفح.',
  'Download Data Backup': 'تنزيل نسخة احتياطية من البيانات', 'Edit Settings': 'تعديل الإعدادات', 'Save Settings': 'حفظ الإعدادات', Reset: 'إعادة ضبط', 'Yes, Reset': 'نعم، أعد الضبط', 'Not configured': 'غير مُعد', Currency: 'العملة', Contact: 'جهة الاتصال',
  'Pending Memberships': 'العضويات المعلقة', 'No pending memberships': 'لا توجد عضويات معلقة',
  'No overdue payments': 'لا توجد مدفوعات متأخرة', 'No minors without a guardian': 'لا يوجد قاصرون دون ولي أمر',
  'Waiver tracking is not configured': 'متابعة الإقرارات غير مفعلة', 'Review student records': 'راجع سجلات الطلاب',
  'No leads need follow-up': 'لا يوجد عملاء يحتاجون متابعة', 'No unresolved incidents': 'لا توجد حوادث غير محلولة',
  'Export Payments CSV': 'تصدير المدفوعات CSV', 'Standard Monthly Price': 'السعر الشهري للباقة العادية',
  'Premium Monthly Price': 'السعر الشهري للباقة المميزة', 'Trial Monthly Price': 'السعر الشهري للتجربة',
}

const attrNames = ['placeholder', 'title', 'aria-label']
const originalText = new WeakMap()
function translateNode(node, locale) {
  if (node.nodeType === Node.TEXT_NODE) {
    const original = originalText.get(node) ?? node.nodeValue
    if (original.trim()) {
      if (!originalText.has(node)) originalText.set(node, original)
      const value = locale === 'ar' ? (translations[original.trim()] || Object.entries(translations).sort(([a], [b]) => b.length - a.length).reduce((text, [english, arabic]) => text.replace(new RegExp(`\\b${english.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&')}\\b`, 'g'), arabic), original)) : original
      if (node.nodeValue !== value) node.nodeValue = value
    }
    return
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return
  if (node.classList.contains('language-toggle')) return
  for (const name of attrNames) {
    const key = `i18n${name.replace('-', '').replace(/^./, c => c.toUpperCase())}`
    const original = node.dataset[key] || node.getAttribute(name)
    if (original == null) continue
    node.dataset[key] = original
    const value = locale === 'ar' ? (translations[original] || original) : original
    if (node.getAttribute(name) !== value) node.setAttribute(name, value)
  }
  node.childNodes.forEach(child => translateNode(child, locale))
}

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(() => localStorage.getItem('academy-locale') === 'ar' ? 'ar' : 'en')
  const toggleLanguage = useCallback(() => setLocale(value => value === 'en' ? 'ar' : 'en'), [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('academy-locale', locale)
    const root = document.getElementById('root')
    if (!root) return undefined
    translateNode(root, locale)
    const observer = new MutationObserver(records => {
      records.forEach(record => {
        if (record.type === 'childList') record.addedNodes.forEach(node => translateNode(node, locale))
        if (record.type === 'attributes') translateNode(record.target, locale)
      })
    })
    observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: attrNames })
    return () => observer.disconnect()
  }, [locale])

  return children({ locale, toggleLanguage })
}
