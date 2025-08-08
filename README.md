# مشروع React مع Shadcn-UI / React Project with Shadcn-UI

## وصف المشروع / Project Description

هذا مشروع ويب حديث مبني باستخدام React و TypeScript مع واجهة مستخدم جميلة ومتجاوبة. يستخدم المشروع مكتبة Shadcn-UI للحصول على مكونات واجهة المستخدم عالية الجودة ومخصصة.

This is a modern web project built with React and TypeScript featuring a beautiful and responsive user interface. The project utilizes the Shadcn-UI library for high-quality, customizable UI components.

### المميزات الرئيسية / Key Features

- واجهة مستخدم حديثة وجذابة / Modern and attractive user interface
- تصميم متجاوب يعمل على جميع الأجهزة / Responsive design that works on all devices
- مكونات واجهة مستخدم عالية الجودة / High-quality UI components
- أداء سريع ومرونة في التطوير / Fast performance and development flexibility

## التقنيات المستخدمة / Technology Stack

This project is built with:

- **Vite** - أداة بناء سريعة / Fast build tool
- **TypeScript** - لغة برمجة آمنة / Type-safe programming language
- **React** - مكتبة واجهة المستخدم / UI library
- **shadcn-ui** - مكتبة مكونات واجهة المستخدم / UI components library
- **Tailwind CSS** - إطار عمل CSS / CSS framework

All shadcn/ui components have been downloaded under `@/components/ui`.

## هيكل الملفات / File Structure

- `index.html` - نقطة دخول HTML / HTML entry point
- `vite.config.ts` - ملف إعدادات Vite / Vite configuration file
- `tailwind.config.js` - ملف إعدادات Tailwind CSS / Tailwind CSS configuration file
- `package.json` - تبعيات NPM والنصوص البرمجية / NPM dependencies and scripts
- `src/app.tsx` - المكون الرئيسي للمشروع / Root component of the project
- `src/main.tsx` - نقطة دخول المشروع / Project entry point
- `src/index.css` - إعدادات CSS الموجودة / Existing CSS configuration

## المكونات / Components

- جميع مكونات shadcn/ui متوفرة مسبقاً في `@/components/ui`
- All shadcn/ui components are pre-downloaded and available at `@/components/ui`

## التصميم / Styling

- أضف الأنماط العامة إلى `src/index.css` أو أنشئ ملفات CSS جديدة حسب الحاجة
- استخدم فئات Tailwind لتصميم المكونات
- Add global styles to `src/index.css` or create new CSS files as needed
- Use Tailwind classes for styling components

## التطوير / Development

- استورد المكونات من `@/components/ui` في مكونات React الخاصة بك
- خصص واجهة المستخدم عن طريق تعديل إعدادات Tailwind
- Import components from `@/components/ui` in your React components
- Customize the UI by modifying the Tailwind configuration

## ملاحظة / Note

The `@/` path alias points to the `src/` directory

## الأوامر / Commands

### تثبيت التبعيات / Install Dependencies

```shell
pnpm i
```

### بدء المعاينة / Start Preview

```shell
pnpm run dev
```

### البناء / Build

```shell
pnpm run build
```

## كيفية البدء / Getting Started

1. انسخ المستودع / Clone the repository
2. قم بتثبيت التبعيات / Install dependencies: `pnpm i`
3. ابدأ خادم التطوير / Start development server: `pnpm run dev`
4. افتح المتصفح على / Open browser at: `http://localhost:5173`

## المساهمة / Contributing

نرحب بالمساهمات! يرجى إنشاء issue أو pull request.
Contributions are welcome! Please create an issue or pull request.
