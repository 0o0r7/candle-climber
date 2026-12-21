# منابع پژوهش‌شده برای طراحی شخصیت، سیستم بصری و QA

منابع زیر در شش محور پژوهش شدند. منابع استانداردی مانند WCAG و PNG برای قواعد فنی/وب به‌کار رفته‌اند؛ صفحات SCAD، 21 Draw و آموزش سیلوئت برای روش طراحی‌اند؛ مستندات Adobe/OpenAI/Midjourney قابلیت‌های همان ابزارها را شرح می‌دهند و حفظ قطعی هویت را تضمین نمی‌کنند. راهنماهای Unity، Godot و Unreal موتورمحور هستند. قواعد این منابع را از canon Candle Climber جدا نگه دارید.

## شیت کاراکتر، turnaround و حالات

- [SCAD — Making Character Sheets](https://www.scad.edu/sites/default/files/PDF/Animation-design-challenge-character-sheets.pdf): ساختار معمول شیت شامل تصویر تمام‌قد رنگی، ژست‌های ثانویه، حالات چهره، نام/توضیح؛ سیلوئت باید از سر تا پا شخصیت‌پردازی را منتقل کند. Turnaround و نمونه‌رنگ در منبع optional اند، پس قالب نهایی باید با هدف تولید تطبیق یابد.
- [21 Draw — How to Make a Character Design Sheet](https://www.21-draw.com/how-to-make-a-character-design-sheet/): turnaroundهای روبه‌رو، نیم‌رخ، پشت و سه‌ربع؛ هم‌تراز کردن نقاط مرجع؛ جداکردن expression sheet و pose sheet؛ ترکیب حالات ظریف و اغراق‌شده؛ درج نمونه‌رنگ. منبع آموزشی است نه استاندارد استودیو.
- [Animation Mentor — Behind the Animation of The Mitchells vs. the Machines](https://www.animationmentor.com/blog/behind-the-animation-of-the-mitchells-vs-the-machines/): نمونهٔ تولیدی دربارهٔ اثر مدل‌شیت چشم/دهان بر lip-sync و دامنهٔ چهره؛ شاهد مثال برای ظرفیت‌سنجی طراحی است، نه قانون عمومی.
- [Mimic Cartoon — Character Turnaround Sheets for 3D Models](https://www.mimiccartoon.com/post/character-turnaround-sheet-3d-cartoon-model-guide): هم‌ترازی و مقیاس بین نماها، جزئیات پشت، عمق نیم‌رخ، عدم‌تقارن، calloutهای رنگ/جزئیات؛ راهنمای تجاری مکمل.
- [Cristina Teaching Art — Silhouette Principle](https://www.cristinateachingart.com/silhouette-principle-how-to-make-your-art-clear-and-appealing/): سیلوئت و پوز کلیدی به‌عنوان آزمون ساده‌سازی؛ منبع آموزشی ثانویه است و آستانهٔ پیکسلی تعیین نمی‌کند.

## طراحی سیستم، توکن و حاکمیت

- [Design Tokens Community Group — Format Module 2025.10](https://www.designtokens.org/TR/2025.10/format/): ساختار نام، مقدار، نوع، توضیح، گروه و ارجاع tokenها برای انتقال میان ابزارها. خود گروه تصریح می‌کند این استاندارد رسمی W3C نیست.
- [USWDS — Theme Color Tokens](https://designsystem.digital.gov/design-tokens/color/theme-tokens/): الگوی تفکیک توکن‌های رنگی سیستم از رنگ‌های نقش‌محور تم؛ توصیهٔ 60/30/10 متعلق به USWDS است، نه قانون کلی.
- [USWDS — State Color Tokens](https://designsystem.digital.gov/design-tokens/color/state-tokens/): توکن معنایی برای error/warning/success و نمونهٔ ثبت تغییر ناسازگار در نسخهٔ 3.6.
- [GOV.UK Design System — Contribution Criteria](https://design-system.service.gov.uk/community/contribution-criteria/): نمونهٔ حکمرانی اجزا با شواهد نیاز، آزمون با کاربران از جمله معلولیت‌ها، سازگاری و مرور دسترس‌پذیری؛ سیاست نظام طراحی دولت بریتانیاست.
- [NASA — Brand Guidelines](https://www.nasa.gov/nasa-brand-center/brand-guidelines/): نمونهٔ guide رسمی برای نسخه‌های نشان، رنگ/زمینه، حریم امن و محدودیت‌های حقوقی. فقط نمونهٔ ساختار است؛ مجوز یا عددهای NASA قابل‌انتقال به این پروژه نیستند.
- [USWDS — What's New](https://designsystem.digital.gov/about/whats-new/): الگوی ثبت تغییرات و انتشارهای قابل‌ردیابی؛ جایگزین سیاست نسخه‌بندی خود پروژه نیست.

## رنگ و دسترس‌پذیری

- [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/): منبع هنجاری معیار 1.4.1 (رنگ تنها روش نباشد)، 1.4.3 (متن) و 1.4.11 (کنتراست غیرمتنی) و فرمول روشنایی نسبی.
- [W3C WAI — Understanding Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html): آستانه‌های 4.5:1 و 3:1، استثناها و نحوهٔ برخورد با مرزهای عددی؛ سند توضیحی است نه متن هنجاری.
- [W3C WAI — Understanding Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html): معنای رنگ باید با نشانهٔ بصری دیگری قابل‌فهم باشد.
- [W3C WAI — Understanding Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html): معیار 3:1 برای بخش‌های مشمول کنترل‌ها/گرافیک‌های معنادار و caveat خطوط نازک/anti-aliasing.
- [W3C WAI — Technique G183](https://www.w3.org/WAI/WCAG22/Techniques/general/G183): یک تکنیک کافی اما غیرالزامی برای پیوند درون‌متنی که فقط با رنگ متمایز است.

**دامنه:** آستانه‌های WCAG را برای وب/دامنهٔ انطباق مربوط به محصول اعمال کنید. بدون تعیین دامنه، آن را الزام رسمی برای کل بازی/نرم‌افزار غیروب اعلام نکنید.

## شفافیت و raster/game asset pipeline

- [W3C — PNG Specification, Third Edition](https://www.w3.org/TR/png-3/): مقادیر alpha، انواع شفافیت PNG، straight/non-premultiplied alpha، رنگ و ancillary metadata.
- [Unity — TextureImporter](https://docs.unity3d.com/6000.6/Documentation/ScriptReference/TextureImporter.html): تنظیمات importer، alpha source، mipmap و dilation رنگ مرئی به ناحیهٔ شفاف؛ رفتار مختص Unity.
- [Unity — Sprite Atlas Reference](https://docs.unity3d.com/6000.2/Documentation/Manual/sprite/atlas/sprite-atlas-reference.html): فاصلهٔ padding میان spriteها و تنظیمات فیلتر/mipmap/compression در Unity.
- [Godot — Importing Images](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_images.html): اندازه/عمق رنگ و گزینه‌های import/فشرده‌سازی Godot؛ تنظیمات engine-specific.
- [web.dev — Serve Images in WebP](https://web.dev/articles/serve-images-webp): WebP lossless/lossy، fallback و MIME/cache behavior برای وب؛ حکم استفاده در فایل master بازی نیست.

## تولید AI و ثبات مرجع

- [OpenAI Help — Images in ChatGPT](https://help.openai.com/en/articles/11084440-images-in-chatgpt): ویرایش تصویر، انتخاب محدوده، و استفادهٔ مجدد از reference؛ راهنما تصریح می‌کند انتخاب دقیق نیست و تغییر از محدوده فراتر می‌رود.
- [Adobe Firefly — Reference Images for Styling](https://helpx.adobe.com/firefly/web/work-with-images/generate-images/reference-images-for-styling.html): مرجع سبک، ظاهر کلی را هدایت می‌کند؛ جایگزین identity lock نیست.
- [Adobe Firefly — Match Image Composition to Reference Image](https://helpx.adobe.com/firefly/web/work-with-images/generate-images/match-image-composition-to-reference-image.html): کنترل ترکیب‌بندی/جای‌گیری و strength، نه تضمین چهره/هویت.
- [Midjourney — Edit Model](https://docs.midjourney.com/hc/en-us/articles/48495453462797-Edit-Model): ویرایش، منابع چندگانه و ناحیه‌ای در نسخه‌های نام‌برده؛ قابلیت نسخه‌وابسته.
- [Midjourney — Omni Reference](https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference): هدایت ویژگی‌های سوژه در V7؛ سند به ناتوانی در تطبیق دقیق بعضی جزئیات ظریف و مدل‌های پشتیبانی‌شده اشاره می‌کند.

## بازی، انیمیشن و خوانایی فنی

- [Unity 2D Animation — Actor Rigging and Weighting](https://docs.unity3d.com/Packages/com.unity.2d.animation@17.0/manual/CharacterRig.html): ساخت bones/mesh، وزن‌دهی و Preview Pose برای آزمون تغییرشکل.
- [Godot — 2D Sprite Animation](https://docs.godotengine.org/en/stable/tutorials/2d/2d_sprite_animation.html): فریم منفرد، sprite sheet و animation player.
- [Epic — Unreal State Machines](https://dev.epicgames.com/documentation/unreal-engine/state-machines-in-unreal-engine?lang=en-US): وضعیت‌ها و transitionهای animation graph؛ موتورمحور.
- [Epic — Animation Notifies](https://dev.epicgames.com/documentation/unreal-engine/animation-notifies-in-unreal-engine?lang=en-US): رخدادهای همگام با timeline و event stateهای بازه‌ای برای Unreal.
- [Unity — Extracting Animation Clips](https://docs.unity3d.com/Manual/Splittinganimations.html): تقسیم کلیپ‌های animation در Unity.
- [Unity 2D Pixel Perfect](https://docs.unity3d.com/Packages/com.unity.2d.pixel-perfect@3.0/manual/index.html): Reference Resolution، PPU، فیلتر نقطه‌ای، compression و snap فقط برای pipeline pixel art مبتنی بر Unity.

## نتیجهٔ قابل‌استفاده

از اصول طراحی برای ساخت قرارداد کار استفاده کنید، نه برای حدس canon. بهترین بستهٔ تحویل شخصیت سه بخش تفکیک‌شده دارد: (۱) معرفی هویت و سیلوئت، (۲) turnaround فنیِ هم‌مقیاس، (۳) صفحهٔ حالات/پوز؛ به‌علاوهٔ پالت/متریال و مشخصات فایل. برای هر نسخه، مالک، وضعیت تأیید، مرجع، تغییرات و آزمون‌های فنی ثبت شود. استفاده از مرجع AI را کمک‌کننده بدانید نه تضمین‌کننده؛ خروجی باید به‌صورت انسانی و در رسانهٔ نهایی بررسی شود.
