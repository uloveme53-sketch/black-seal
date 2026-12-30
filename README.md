# الختم الأسود (Black Seal)

لعبة بطاقات قتالية عربية للأندرويد بطابع فانتازيا مظلمة، من Abu D3EEG.

## التنزيل
آخر نسخة: [BlackSeal.apk](https://github.com/uloveme53-sketch/black-seal/raw/main/BlackSeal.apk). اللعبة تتحقق من التحديث عند فتحها، ومن الإعدادات زر «تحقق من التحديث».

## الملفات
- `src/engine.js`: القواعد والبطاقات والأعداء والتمائم
- `src/ui.js`: الواجهة والتحديث، `src/style.css`: التصميم
- `src/fx.js`: المؤثرات، `src/tut.js`: الشرح التفاعلي، `src/audio.js`: الموسيقى والأصوات
- `dist/img`: رسوم الوحوش والبطاقات والخلفيات، `dist/snd`: الموسيقى وأصوات الوحوش
- `android/`: غلاف تطبيق الأندرويد

## البناء
على Ubuntu: `npm install` ثم `KS_PASS=... ./build_apk.sh`. مفتاح التوقيع غير موجود في المستودع.
