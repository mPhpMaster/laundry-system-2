import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "ar" | "ur";

export interface Translations {
  // Navigation
  nav: {
    dashboard: string;
    pos: string;
    orders: string;
    customers: string;
    services: string;
    staff: string;
    settings: string;
    mainMenu: string;
    system: string;
  };
  // Common
  common: {
    search: string;
    add: string;
    edit: string;
    delete: string;
    save: string;
    cancel: string;
    submit: string;
    back: string;
    view: string;
    filter: string;
    all: string;
    active: string;
    inactive: string;
    online: string;
    offline: string;
    loading: string;
    noResults: string;
    actions: string;
    status: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    date: string;
    amount: string;
    total: string;
    notes: string;
    description: string;
    price: string;
    quantity: string;
  };
  // Dashboard
  dashboard: {
    title: string;
    welcome: string;
    todaysOrders: string;
    revenue: string;
    activeCustomers: string;
    pendingItems: string;
    recentOrders: string;
    recentActivity: string;
    revenueOverview: string;
    vsLastWeek: string;
  };
  // Orders
  orders: {
    title: string;
    subtitle: string;
    newOrder: string;
    createOrder: string;
    orderId: string;
    customer: string;
    services: string;
    pickupDate: string;
    deliveryDate: string;
    paymentStatus: string;
    orderStatus: string;
    searchPlaceholder: string;
    filterByStatus: string;
    allStatus: string;
    markInProgress: string;
    markReady: string;
    markDelivered: string;
    printInvoice: string;
    markAs: string;
    customerInfo: string;
    selectCustomer: string;
    selectServices: string;
    schedule: string;
    estimatedTotal: string;
    noOrdersFound: string;
  };
  // Order Status
  orderStatus: {
    received: string;
    inProgress: string;
    ready: string;
    delivered: string;
  };
  // Payment Status
  paymentStatus: {
    pending: string;
    paid: string;
  };
  // Customers
  customers: {
    title: string;
    subtitle: string;
    addCustomer: string;
    newCustomer: string;
    fullName: string;
    totalOrders: string;
    totalSpent: string;
    lastVisit: string;
    customerDetails: string;
    orderHistory: string;
    customerSince: string;
    searchPlaceholder: string;
    noCustomersFound: string;
  };
  // Services
  services: {
    title: string;
    subtitle: string;
    addService: string;
    newService: string;
    serviceName: string;
    basePrice: string;
    estimatedTime: string;
    activeService: string;
    editService: string;
    noServicesFound: string;
  };
  // Staff
  staff: {
    title: string;
    subtitle: string;
    addStaff: string;
    newStaff: string;
    role: string;
    activeOrders: string;
    completedToday: string;
    editStaff: string;
    deactivate: string;
    searchPlaceholder: string;
    noStaffFound: string;
  };
  // Roles
  roles: {
    admin: string;
    manager: string;
    staff: string;
  };
  // Settings
  settings: {
    title: string;
    subtitle: string;
    general: string;
    notifications: string;
    security: string;
    appearance: string;
    businessInfo: string;
    businessInfoDesc: string;
    businessName: string;
    notificationPrefs: string;
    notificationPrefsDesc: string;
    emailNotifications: string;
    emailNotificationsDesc: string;
    smsNotifications: string;
    smsNotificationsDesc: string;
    orderAlerts: string;
    orderAlertsDesc: string;
    dailyReports: string;
    dailyReportsDesc: string;
    securitySettings: string;
    securitySettingsDesc: string;
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
    updatePassword: string;
    appearanceSettings: string;
    appearanceSettingsDesc: string;
    theme: string;
    themeDesc: string;
    light: string;
    dark: string;
    saveChanges: string;
    savePreferences: string;
    settingsSaved: string;
    settingsSavedDesc: string;
    notificationsUpdated: string;
    notificationsUpdatedDesc: string;
    language: string;
    languageDesc: string;
  };
  // App
  app: {
    name: string;
    tagline: string;
    profile: string;
    logout: string;
  };
  // POS
  pos: {
    title: string;
    subtitle: string;
    searchCustomer: string;
    walkInCustomer: string;
    addItems: string;
    orderSummary: string;
    subtotal: string;
    tax: string;
    discount: string;
    grandTotal: string;
    checkout: string;
    clearCart: string;
    cash: string;
    card: string;
    paymentMethod: string;
    completeOrder: string;
    printReceipt: string;
    newSale: string;
    itemAdded: string;
    orderCompleted: string;
    selectService: string;
    enterQuantity: string;
    quickAdd: string;
    recentCustomers: string;
    noItemsInCart: string;
    addItemsToStart: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      dashboard: "Dashboard",
      pos: "POS",
      orders: "Orders",
      customers: "Customers",
      services: "Services",
      staff: "Staff",
      settings: "Settings",
      mainMenu: "Main Menu",
      system: "System",
    },
    common: {
      search: "Search",
      add: "Add",
      edit: "Edit",
      delete: "Delete",
      save: "Save",
      cancel: "Cancel",
      submit: "Submit",
      back: "Back",
      view: "View",
      filter: "Filter",
      all: "All",
      active: "Active",
      inactive: "Inactive",
      online: "Online",
      offline: "Offline",
      loading: "Loading...",
      noResults: "No results found",
      actions: "Actions",
      status: "Status",
      name: "Name",
      email: "Email",
      phone: "Phone",
      address: "Address",
      date: "Date",
      amount: "Amount",
      total: "Total",
      notes: "Notes",
      description: "Description",
      price: "Price",
      quantity: "Quantity",
    },
    dashboard: {
      title: "Dashboard",
      welcome: "Welcome back! Here's your overview.",
      todaysOrders: "Today's Orders",
      revenue: "Revenue",
      activeCustomers: "Active Customers",
      pendingItems: "Pending Items",
      recentOrders: "Recent Orders",
      recentActivity: "Recent Activity",
      revenueOverview: "Revenue Overview",
      vsLastWeek: "vs last week",
    },
    orders: {
      title: "Orders",
      subtitle: "Manage and track all laundry orders.",
      newOrder: "New Order",
      createOrder: "Create New Order",
      orderId: "Order ID",
      customer: "Customer",
      services: "Services",
      pickupDate: "Pickup Date",
      deliveryDate: "Delivery Date",
      paymentStatus: "Payment",
      orderStatus: "Status",
      searchPlaceholder: "Search orders by ID or customer...",
      filterByStatus: "Filter by status",
      allStatus: "All Status",
      markInProgress: "Mark In Progress",
      markReady: "Mark Ready",
      markDelivered: "Mark Delivered",
      printInvoice: "Print Invoice",
      markAs: "Mark as",
      customerInfo: "Customer Information",
      selectCustomer: "Select Customer",
      selectServices: "Select Services",
      schedule: "Schedule",
      estimatedTotal: "Estimated Total",
      noOrdersFound: "No orders found matching your criteria.",
    },
    orderStatus: {
      received: "Received",
      inProgress: "In Progress",
      ready: "Ready",
      delivered: "Delivered",
    },
    paymentStatus: {
      pending: "Pending",
      paid: "Paid",
    },
    customers: {
      title: "Customers",
      subtitle: "Manage your customer database.",
      addCustomer: "Add Customer",
      newCustomer: "New Customer",
      fullName: "Full Name",
      totalOrders: "Total Orders",
      totalSpent: "Total Spent",
      lastVisit: "Last Visit",
      customerDetails: "Customer Details",
      orderHistory: "Order History",
      customerSince: "Customer since",
      searchPlaceholder: "Search customers...",
      noCustomersFound: "No customers found matching your search.",
    },
    services: {
      title: "Services",
      subtitle: "Manage your laundry services and pricing.",
      addService: "Add Service",
      newService: "Add New Service",
      serviceName: "Service Name",
      basePrice: "Base Price",
      estimatedTime: "Estimated Time",
      activeService: "Active Service",
      editService: "Edit Service",
      noServicesFound: "No services found.",
    },
    staff: {
      title: "Staff",
      subtitle: "Manage your team and assign roles.",
      addStaff: "Add Staff",
      newStaff: "Add New Staff Member",
      role: "Role",
      activeOrders: "Active Orders",
      completedToday: "Completed Today",
      editStaff: "Edit Staff Member",
      deactivate: "Deactivate Account",
      searchPlaceholder: "Search staff...",
      noStaffFound: "No staff members found matching your search.",
    },
    roles: {
      admin: "Admin",
      manager: "Manager",
      staff: "Staff",
    },
    settings: {
      title: "Settings",
      subtitle: "Manage your application preferences and configuration.",
      general: "General",
      notifications: "Notifications",
      security: "Security",
      appearance: "Appearance",
      businessInfo: "Business Information",
      businessInfoDesc: "Update your business details and contact information.",
      businessName: "Business Name",
      notificationPrefs: "Notification Preferences",
      notificationPrefsDesc: "Configure how you receive notifications and alerts.",
      emailNotifications: "Email Notifications",
      emailNotificationsDesc: "Receive order updates and alerts via email",
      smsNotifications: "SMS Notifications",
      smsNotificationsDesc: "Get text messages for important updates",
      orderAlerts: "Order Alerts",
      orderAlertsDesc: "Instant notifications for new orders",
      dailyReports: "Daily Reports",
      dailyReportsDesc: "Receive daily summary reports via email",
      securitySettings: "Security Settings",
      securitySettingsDesc: "Manage your account security and authentication.",
      currentPassword: "Current Password",
      newPassword: "New Password",
      confirmPassword: "Confirm New Password",
      updatePassword: "Update Password",
      appearanceSettings: "Appearance",
      appearanceSettingsDesc: "Customize the look and feel of the application.",
      theme: "Theme",
      themeDesc: "Select your preferred color theme.",
      light: "Light",
      dark: "Dark",
      saveChanges: "Save Changes",
      savePreferences: "Save Preferences",
      settingsSaved: "Settings saved",
      settingsSavedDesc: "Your business settings have been updated.",
      notificationsUpdated: "Notifications updated",
      notificationsUpdatedDesc: "Your notification preferences have been saved.",
      language: "Language",
      languageDesc: "Select your preferred language.",
    },
    app: {
      name: "LaundryPro",
      tagline: "Management System",
      profile: "Profile",
      logout: "Logout",
    },
    pos: {
      title: "Point of Sale",
      subtitle: "Create orders quickly and efficiently",
      searchCustomer: "Search customer...",
      walkInCustomer: "Walk-in Customer",
      addItems: "Add Items",
      orderSummary: "Order Summary",
      subtotal: "Subtotal",
      tax: "Tax (15%)",
      discount: "Discount",
      grandTotal: "Grand Total",
      checkout: "Checkout",
      clearCart: "Clear Cart",
      cash: "Cash",
      card: "Card",
      paymentMethod: "Payment Method",
      completeOrder: "Complete Order",
      printReceipt: "Print Receipt",
      newSale: "New Sale",
      itemAdded: "Item added to cart",
      orderCompleted: "Order completed successfully!",
      selectService: "Select a service",
      enterQuantity: "Enter quantity",
      quickAdd: "Quick Add",
      recentCustomers: "Recent Customers",
      noItemsInCart: "No items in cart",
      addItemsToStart: "Add items to start an order",
    },
  },
  ar: {
    nav: {
      dashboard: "لوحة التحكم",
      pos: "نقطة البيع",
      orders: "الطلبات",
      customers: "العملاء",
      services: "الخدمات",
      staff: "الموظفين",
      settings: "الإعدادات",
      mainMenu: "القائمة الرئيسية",
      system: "النظام",
    },
    common: {
      search: "بحث",
      add: "إضافة",
      edit: "تعديل",
      delete: "حذف",
      save: "حفظ",
      cancel: "إلغاء",
      submit: "إرسال",
      back: "رجوع",
      view: "عرض",
      filter: "تصفية",
      all: "الكل",
      active: "نشط",
      inactive: "غير نشط",
      online: "متصل",
      offline: "غير متصل",
      loading: "جاري التحميل...",
      noResults: "لا توجد نتائج",
      actions: "الإجراءات",
      status: "الحالة",
      name: "الاسم",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      address: "العنوان",
      date: "التاريخ",
      amount: "المبلغ",
      total: "المجموع",
      notes: "ملاحظات",
      description: "الوصف",
      price: "السعر",
      quantity: "الكمية",
    },
    dashboard: {
      title: "لوحة التحكم",
      welcome: "مرحباً بعودتك! إليك نظرة عامة.",
      todaysOrders: "طلبات اليوم",
      revenue: "الإيرادات",
      activeCustomers: "العملاء النشطون",
      pendingItems: "العناصر المعلقة",
      recentOrders: "الطلبات الأخيرة",
      recentActivity: "النشاط الأخير",
      revenueOverview: "نظرة عامة على الإيرادات",
      vsLastWeek: "مقارنة بالأسبوع الماضي",
    },
    orders: {
      title: "الطلبات",
      subtitle: "إدارة وتتبع جميع طلبات الغسيل.",
      newOrder: "طلب جديد",
      createOrder: "إنشاء طلب جديد",
      orderId: "رقم الطلب",
      customer: "العميل",
      services: "الخدمات",
      pickupDate: "تاريخ الاستلام",
      deliveryDate: "تاريخ التسليم",
      paymentStatus: "الدفع",
      orderStatus: "الحالة",
      searchPlaceholder: "البحث عن طلب برقم الطلب أو اسم العميل...",
      filterByStatus: "تصفية حسب الحالة",
      allStatus: "جميع الحالات",
      markInProgress: "تحديد قيد التنفيذ",
      markReady: "تحديد جاهز",
      markDelivered: "تحديد تم التسليم",
      printInvoice: "طباعة الفاتورة",
      markAs: "تحديد كـ",
      customerInfo: "معلومات العميل",
      selectCustomer: "اختر عميل",
      selectServices: "اختر الخدمات",
      schedule: "الجدول",
      estimatedTotal: "المجموع التقديري",
      noOrdersFound: "لم يتم العثور على طلبات مطابقة.",
    },
    orderStatus: {
      received: "مستلم",
      inProgress: "قيد التنفيذ",
      ready: "جاهز",
      delivered: "تم التسليم",
    },
    paymentStatus: {
      pending: "معلق",
      paid: "مدفوع",
    },
    customers: {
      title: "العملاء",
      subtitle: "إدارة قاعدة بيانات العملاء.",
      addCustomer: "إضافة عميل",
      newCustomer: "عميل جديد",
      fullName: "الاسم الكامل",
      totalOrders: "إجمالي الطلبات",
      totalSpent: "إجمالي الإنفاق",
      lastVisit: "آخر زيارة",
      customerDetails: "تفاصيل العميل",
      orderHistory: "سجل الطلبات",
      customerSince: "عميل منذ",
      searchPlaceholder: "البحث عن عملاء...",
      noCustomersFound: "لم يتم العثور على عملاء مطابقين.",
    },
    services: {
      title: "الخدمات",
      subtitle: "إدارة خدمات الغسيل والأسعار.",
      addService: "إضافة خدمة",
      newService: "إضافة خدمة جديدة",
      serviceName: "اسم الخدمة",
      basePrice: "السعر الأساسي",
      estimatedTime: "الوقت المقدر",
      activeService: "خدمة نشطة",
      editService: "تعديل الخدمة",
      noServicesFound: "لم يتم العثور على خدمات.",
    },
    staff: {
      title: "الموظفين",
      subtitle: "إدارة فريقك وتعيين الأدوار.",
      addStaff: "إضافة موظف",
      newStaff: "إضافة موظف جديد",
      role: "الدور",
      activeOrders: "الطلبات النشطة",
      completedToday: "المنجز اليوم",
      editStaff: "تعديل بيانات الموظف",
      deactivate: "إلغاء تفعيل الحساب",
      searchPlaceholder: "البحث عن موظفين...",
      noStaffFound: "لم يتم العثور على موظفين مطابقين.",
    },
    roles: {
      admin: "مدير النظام",
      manager: "مدير",
      staff: "موظف",
    },
    settings: {
      title: "الإعدادات",
      subtitle: "إدارة تفضيلات التطبيق والتكوين.",
      general: "عام",
      notifications: "الإشعارات",
      security: "الأمان",
      appearance: "المظهر",
      businessInfo: "معلومات العمل",
      businessInfoDesc: "تحديث تفاصيل عملك ومعلومات الاتصال.",
      businessName: "اسم العمل",
      notificationPrefs: "تفضيلات الإشعارات",
      notificationPrefsDesc: "تكوين كيفية تلقي الإشعارات والتنبيهات.",
      emailNotifications: "إشعارات البريد الإلكتروني",
      emailNotificationsDesc: "تلقي تحديثات الطلبات والتنبيهات عبر البريد الإلكتروني",
      smsNotifications: "إشعارات الرسائل النصية",
      smsNotificationsDesc: "الحصول على رسائل نصية للتحديثات المهمة",
      orderAlerts: "تنبيهات الطلبات",
      orderAlertsDesc: "إشعارات فورية للطلبات الجديدة",
      dailyReports: "التقارير اليومية",
      dailyReportsDesc: "تلقي تقارير ملخصة يومية عبر البريد الإلكتروني",
      securitySettings: "إعدادات الأمان",
      securitySettingsDesc: "إدارة أمان حسابك والمصادقة.",
      currentPassword: "كلمة المرور الحالية",
      newPassword: "كلمة المرور الجديدة",
      confirmPassword: "تأكيد كلمة المرور الجديدة",
      updatePassword: "تحديث كلمة المرور",
      appearanceSettings: "المظهر",
      appearanceSettingsDesc: "تخصيص مظهر التطبيق.",
      theme: "السمة",
      themeDesc: "اختر سمة اللون المفضلة لديك.",
      light: "فاتح",
      dark: "داكن",
      saveChanges: "حفظ التغييرات",
      savePreferences: "حفظ التفضيلات",
      settingsSaved: "تم حفظ الإعدادات",
      settingsSavedDesc: "تم تحديث إعدادات عملك.",
      notificationsUpdated: "تم تحديث الإشعارات",
      notificationsUpdatedDesc: "تم حفظ تفضيلات الإشعارات الخاصة بك.",
      language: "اللغة",
      languageDesc: "اختر لغتك المفضلة.",
    },
    app: {
      name: "لوندري برو",
      tagline: "نظام إدارة المغسلة",
      profile: "الملف الشخصي",
      logout: "تسجيل الخروج",
    },
    pos: {
      title: "نقطة البيع",
      subtitle: "إنشاء الطلبات بسرعة وكفاءة",
      searchCustomer: "البحث عن عميل...",
      walkInCustomer: "عميل زائر",
      addItems: "إضافة عناصر",
      orderSummary: "ملخص الطلب",
      subtotal: "المجموع الفرعي",
      tax: "الضريبة (15%)",
      discount: "الخصم",
      grandTotal: "المجموع الكلي",
      checkout: "الدفع",
      clearCart: "مسح السلة",
      cash: "نقداً",
      card: "بطاقة",
      paymentMethod: "طريقة الدفع",
      completeOrder: "إتمام الطلب",
      printReceipt: "طباعة الإيصال",
      newSale: "عملية بيع جديدة",
      itemAdded: "تمت إضافة العنصر للسلة",
      orderCompleted: "تم إكمال الطلب بنجاح!",
      selectService: "اختر خدمة",
      enterQuantity: "أدخل الكمية",
      quickAdd: "إضافة سريعة",
      recentCustomers: "العملاء الأخيرين",
      noItemsInCart: "لا توجد عناصر في السلة",
      addItemsToStart: "أضف عناصر لبدء الطلب",
    },
  },
  ur: {
    nav: {
      dashboard: "ڈیش بورڈ",
      pos: "پوائنٹ آف سیل",
      orders: "آرڈرز",
      customers: "گاہک",
      services: "خدمات",
      staff: "عملہ",
      settings: "ترتیبات",
      mainMenu: "مین مینو",
      system: "سسٹم",
    },
    common: {
      search: "تلاش",
      add: "شامل کریں",
      edit: "ترمیم",
      delete: "حذف کریں",
      save: "محفوظ کریں",
      cancel: "منسوخ کریں",
      submit: "جمع کرائیں",
      back: "واپس",
      view: "دیکھیں",
      filter: "فلٹر",
      all: "سب",
      active: "فعال",
      inactive: "غیر فعال",
      online: "آن لائن",
      offline: "آف لائن",
      loading: "لوڈ ہو رہا ہے...",
      noResults: "کوئی نتائج نہیں ملے",
      actions: "اقدامات",
      status: "حیثیت",
      name: "نام",
      email: "ای میل",
      phone: "فون",
      address: "پتہ",
      date: "تاریخ",
      amount: "رقم",
      total: "کل",
      notes: "نوٹس",
      description: "تفصیل",
      price: "قیمت",
      quantity: "مقدار",
    },
    dashboard: {
      title: "ڈیش بورڈ",
      welcome: "خوش آمدید! یہ آپ کا جائزہ ہے۔",
      todaysOrders: "آج کے آرڈرز",
      revenue: "آمدنی",
      activeCustomers: "فعال گاہک",
      pendingItems: "زیر التوا اشیاء",
      recentOrders: "حالیہ آرڈرز",
      recentActivity: "حالیہ سرگرمی",
      revenueOverview: "آمدنی کا جائزہ",
      vsLastWeek: "پچھلے ہفتے کے مقابلے میں",
    },
    orders: {
      title: "آرڈرز",
      subtitle: "تمام لانڈری آرڈرز کا انتظام اور ٹریکنگ۔",
      newOrder: "نیا آرڈر",
      createOrder: "نیا آرڈر بنائیں",
      orderId: "آرڈر نمبر",
      customer: "گاہک",
      services: "خدمات",
      pickupDate: "پک اپ تاریخ",
      deliveryDate: "ڈیلیوری تاریخ",
      paymentStatus: "ادائیگی",
      orderStatus: "حیثیت",
      searchPlaceholder: "آرڈر نمبر یا گاہک کے نام سے تلاش کریں...",
      filterByStatus: "حیثیت کے لحاظ سے فلٹر",
      allStatus: "تمام حیثیت",
      markInProgress: "جاری میں نشان زد کریں",
      markReady: "تیار نشان زد کریں",
      markDelivered: "ڈیلیور شدہ نشان زد کریں",
      printInvoice: "انوائس پرنٹ کریں",
      markAs: "نشان زد کریں بطور",
      customerInfo: "گاہک کی معلومات",
      selectCustomer: "گاہک منتخب کریں",
      selectServices: "خدمات منتخب کریں",
      schedule: "شیڈول",
      estimatedTotal: "تخمینی کل",
      noOrdersFound: "آپ کے معیار سے مماثل کوئی آرڈر نہیں ملا۔",
    },
    orderStatus: {
      received: "موصول",
      inProgress: "جاری",
      ready: "تیار",
      delivered: "ڈیلیور",
    },
    paymentStatus: {
      pending: "زیر التوا",
      paid: "ادا شدہ",
    },
    customers: {
      title: "گاہک",
      subtitle: "اپنے گاہکوں کے ڈیٹا بیس کا انتظام کریں۔",
      addCustomer: "گاہک شامل کریں",
      newCustomer: "نیا گاہک",
      fullName: "پورا نام",
      totalOrders: "کل آرڈرز",
      totalSpent: "کل خرچ",
      lastVisit: "آخری دورہ",
      customerDetails: "گاہک کی تفصیلات",
      orderHistory: "آرڈر کی تاریخ",
      customerSince: "گاہک بن گئے",
      searchPlaceholder: "گاہک تلاش کریں...",
      noCustomersFound: "آپ کی تلاش سے مماثل کوئی گاہک نہیں ملا۔",
    },
    services: {
      title: "خدمات",
      subtitle: "اپنی لانڈری خدمات اور قیمتوں کا انتظام کریں۔",
      addService: "خدمت شامل کریں",
      newService: "نئی خدمت شامل کریں",
      serviceName: "خدمت کا نام",
      basePrice: "بنیادی قیمت",
      estimatedTime: "تخمینی وقت",
      activeService: "فعال خدمت",
      editService: "خدمت میں ترمیم کریں",
      noServicesFound: "کوئی خدمات نہیں ملیں۔",
    },
    staff: {
      title: "عملہ",
      subtitle: "اپنی ٹیم کا انتظام کریں اور کردار تفویض کریں۔",
      addStaff: "عملہ شامل کریں",
      newStaff: "نیا عملہ شامل کریں",
      role: "کردار",
      activeOrders: "فعال آرڈرز",
      completedToday: "آج مکمل",
      editStaff: "عملے کی تفصیلات میں ترمیم",
      deactivate: "اکاؤنٹ غیر فعال کریں",
      searchPlaceholder: "عملہ تلاش کریں...",
      noStaffFound: "آپ کی تلاش سے مماثل کوئی عملہ نہیں ملا۔",
    },
    roles: {
      admin: "ایڈمن",
      manager: "منیجر",
      staff: "عملہ",
    },
    settings: {
      title: "ترتیبات",
      subtitle: "اپنی ایپلیکیشن کی ترجیحات اور کنفیگریشن کا انتظام کریں۔",
      general: "عمومی",
      notifications: "اطلاعات",
      security: "سیکورٹی",
      appearance: "ظاہری شکل",
      businessInfo: "کاروباری معلومات",
      businessInfoDesc: "اپنے کاروبار کی تفصیلات اور رابطہ کی معلومات اپ ڈیٹ کریں۔",
      businessName: "کاروبار کا نام",
      notificationPrefs: "اطلاعات کی ترجیحات",
      notificationPrefsDesc: "ترتیب دیں کہ آپ اطلاعات اور الرٹس کیسے وصول کریں۔",
      emailNotifications: "ای میل اطلاعات",
      emailNotificationsDesc: "ای میل کے ذریعے آرڈر اپ ڈیٹس اور الرٹس حاصل کریں",
      smsNotifications: "ایس ایم ایس اطلاعات",
      smsNotificationsDesc: "اہم اپ ڈیٹس کے لیے ٹیکسٹ پیغامات حاصل کریں",
      orderAlerts: "آرڈر الرٹس",
      orderAlertsDesc: "نئے آرڈرز کے لیے فوری اطلاعات",
      dailyReports: "روزانہ رپورٹس",
      dailyReportsDesc: "ای میل کے ذریعے روزانہ خلاصہ رپورٹس حاصل کریں",
      securitySettings: "سیکورٹی ترتیبات",
      securitySettingsDesc: "اپنے اکاؤنٹ کی سیکورٹی اور تصدیق کا انتظام کریں۔",
      currentPassword: "موجودہ پاس ورڈ",
      newPassword: "نیا پاس ورڈ",
      confirmPassword: "نئے پاس ورڈ کی تصدیق",
      updatePassword: "پاس ورڈ اپ ڈیٹ کریں",
      appearanceSettings: "ظاہری شکل",
      appearanceSettingsDesc: "ایپلیکیشن کی شکل و صورت کو حسب ضرورت بنائیں۔",
      theme: "تھیم",
      themeDesc: "اپنا پسندیدہ رنگ تھیم منتخب کریں۔",
      light: "لائٹ",
      dark: "ڈارک",
      saveChanges: "تبدیلیاں محفوظ کریں",
      savePreferences: "ترجیحات محفوظ کریں",
      settingsSaved: "ترتیبات محفوظ ہو گئیں",
      settingsSavedDesc: "آپ کی کاروباری ترتیبات اپ ڈیٹ ہو گئی ہیں۔",
      notificationsUpdated: "اطلاعات اپ ڈیٹ ہو گئیں",
      notificationsUpdatedDesc: "آپ کی اطلاعات کی ترجیحات محفوظ ہو گئی ہیں۔",
      language: "زبان",
      languageDesc: "اپنی پسندیدہ زبان منتخب کریں۔",
    },
    app: {
      name: "لانڈری پرو",
      tagline: "انتظامی نظام",
      profile: "پروفائل",
      logout: "لاگ آؤٹ",
    },
    pos: {
      title: "پوائنٹ آف سیل",
      subtitle: "جلدی اور مؤثر طریقے سے آرڈر بنائیں",
      searchCustomer: "گاہک تلاش کریں...",
      walkInCustomer: "واک اِن گاہک",
      addItems: "اشیاء شامل کریں",
      orderSummary: "آرڈر کا خلاصہ",
      subtotal: "ذیلی کل",
      tax: "ٹیکس (15%)",
      discount: "رعایت",
      grandTotal: "کل رقم",
      checkout: "چیک آؤٹ",
      clearCart: "کارٹ صاف کریں",
      cash: "نقد",
      card: "کارڈ",
      paymentMethod: "ادائیگی کا طریقہ",
      completeOrder: "آرڈر مکمل کریں",
      printReceipt: "رسید پرنٹ کریں",
      newSale: "نئی فروخت",
      itemAdded: "آئٹم کارٹ میں شامل ہو گئی",
      orderCompleted: "آرڈر کامیابی سے مکمل!",
      selectService: "خدمت منتخب کریں",
      enterQuantity: "مقدار درج کریں",
      quickAdd: "فوری اضافہ",
      recentCustomers: "حالیہ گاہک",
      noItemsInCart: "کارٹ میں کوئی آئٹم نہیں",
      addItemsToStart: "آرڈر شروع کرنے کے لیے اشیاء شامل کریں",
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem("language") as Language | null;
    return stored || "en";
  });

  const isRTL = language === "ar" || language === "ur";

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language, isRTL]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
        isRTL,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export const languageNames: Record<Language, string> = {
  en: "English",
  ar: "العربية",
  ur: "اردو",
};
