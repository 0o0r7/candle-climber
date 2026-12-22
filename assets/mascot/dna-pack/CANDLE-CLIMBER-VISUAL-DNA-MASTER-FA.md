# بستهٔ مرجع DNA بصری Candle Climber و قفل هویت کاراکتر

**نسخهٔ بسته:** 1.0 · **زبان:** فارسی · **مخزن بررسی‌شده:** `0o0r7/candle-climber`، شاخهٔ `main`، commit `924c56ad2969652dab2e1e033e992f045844972c` مورخ ۵ نوامبر ۲۰۲۶.  
**انتخاب این بسته:** پروفایل A، بر اساس re-brief صریح مالک در همین درخواست («با استفاده از ۴ فاز ارسالی»). **وضعیت مخزن:** اسناد قدیمی هنوز با این انتخاب همگام نشده‌اند؛ این بسته مجاز به استفاده از A برای deliverableهایش است، اما ادعا نمی‌کند فایل‌های مخزن و canon عمومی به‌روزرسانی شده‌اند.

## هدف و روش استفاده

این سند برای هر طراح، ایجنت هوش مصنوعی، تولیدکنندهٔ تصویر، توسعه‌دهندهٔ فرانت‌اند یا بازبین کیفیت نوشته شده است. آن را همراه با [پرامپت اجرایی قفل‌شده برای ایجنت‌ها](AGENT-LOCK-PROMPT-EN.md)، [دروازهٔ QA](QA-GATE-FA.md) و [manifest دارایی‌های رسمی](official-mascot-manifest.json) به ایجنت بدهید. اگر ایجنت فقط یک فایل می‌پذیرد، همین سند را همراه با پرامپت درون‌متنی انتهای آن ارسال کنید.

قاعدهٔ اصلی این است: اطلاعات عمومی طراحی می‌تواند کیفیت روش کار را بهتر کند، اما canon پروژه را تعیین نمی‌کند. هویت کاراکتر، وضعیت نسخه، مجوز تغییر، معناشناسی رنگ و ادعاهای محصول فقط از منبع معتبر پروژه یا تصمیم صریح مالک می‌آیند.

## یافتهٔ کلیدی مخزن: این بسته پروفایل A را انتخاب می‌کند؛ مخزن هنوز ناسازگار است

بررسی هم‌زمان اسناد، کد بازی و آرشیو تصاویر سه هویت متمایز نشان می‌دهد. این‌ها را با هم ادغام نکنید.

| پروفایل | شواهد موجود | وضعیت و مجوز استفاده |
|---|---|---|
| **A — Blockbot مطابق چهار فاز ارسالی مالک** | مشخصات ارسالی مالک: پوستهٔ کرم/شنی، faceplate سبزآبی، چشم مربع مشکی، دو برجک تیره با نوار لیمویی، کولهٔ نارنجی/قهوه‌ای و همراه کوچک؛ استایل اسباب‌بازی سه‌بعدی مکعبی. تصاویر آرشیو با این زبان کلی سازگارند. | **برای همین بسته با فرمان صریح مالک انتخاب شده است.** پیشوند `OWNER-REBRIEF-A` را ثبت کنید. این هویت در 2026-12-21 در فایل‌های repo تثبیت شد (`GAME_DESIGN.md` §9، `ART-DIRECTION.md`، `RETIRED-FEATURES.md` R-2) و با V1 قدیمی در `ART_PROMPTS.md` (حذف‌شده) نیز دقیقاً یکی نیست. |
| **B — Wick V2 مومی** | `ART_PROMPTS_V2.md` می‌گوید نسخهٔ blockbot بازنشسته است و V2 منبع یگانه است: یک تودهٔ مومی سبز جنگلی، لبهٔ ذوب‌شده، فتیلهٔ سیاه خمیده با شعلهٔ لیمویی، چشم‌های لیمویی حک‌شده، اندام‌های کوتاه، حالت liquidated زغالی/مرجانی. [1] | **در سند V2 «LOCKED» و V1 «RETIRED» نامیده شده است.** این سند در 2026-12-21 از repo حذف شد (`RETIRED-FEATURES.md` R-2)، اما برای deliverableهای این بسته، re-brief جدید مالک پروفایل A را انتخاب کرده است. |
| **C — بازیکن رویه‌ایِ بازیِ فعلی** | `src/game/cc/render.ts` بازیکن کوچک بازی را با بدن خاکستری تیرهٔ 34×28، headband قهوه‌ای، عینک مربع لیمویی، پاهای کوتاه و شال مرجانی رسم می‌کند. `render-v2.ts` نیز همان شخصیت رویه‌ای را حفظ می‌کند. [4][5] | **واقعیت پیاده‌سازی بازی/placeholder فعلی، نه مجوز بازطراحی ماسکات بازاریابی.** برای درخواست «همان رندر فعلی بازی» این پروفایل را حفظ کنید؛ ظاهر آن را با پروفایل A یا B جایگزین نکنید. |
| **D — Blockbot قدیمی در ART_PROMPTS.md** | پرامپت V1 از بدنهٔ جعبه‌ای لیمویی، عینک مربع و آنتن شعله‌ای حرف می‌زند. سند V2 همان خط blockbot را بازنشسته می‌داند. [1][6] | **قدیمی/بازنشسته برای تولید جدید، مگر آنکه مالک صریحاً احیایش کند.** این را با پروفایل A یکی نگیرید؛ مشخصات ارسالی مالک در چند جزئیات تفاوت دارند. |

تعارض فقط یک اختلاف واژگانی نیست: `GAME_DESIGN.md` می‌گوید هویت V2 تا re-brief مالک متوقف بوده و blockbot رویه‌ای در بازی ship شده است؛ addendum همان سند از «حل‌شدن PARKED» می‌گوید، در حالی که بخش art direction هنوز از V2 identity workِ parked سخن می‌گوید. `ART_PROMPTS_V2.md` نیز خودش را source of truth می‌نامد و V1 را retired اعلام می‌کند. درخواست فعلی مالک («استفاده از ۴ فاز ارسالی») همان re-brief لازم برای این بسته است و پروفایل A را برای deliverableهای آن انتخاب می‌کند؛ کد و اسناد repo در 2026-12-21 به‌روزرسانی شدند (`RETIRED-FEATURES.md` R-2). سه نوع حقیقت را با هم قاطی نکنید. [1][2][4][5]

### قانون انتخاب هویت قبل از کار

- برای deliverableهای این بسته، پروفایل پیش‌فرضِ انتخاب‌شده `OWNER-REBRIEF-A` است: همان Blockbot کرم/faceplate سبزآبی/برجک‌های نوارلیمی/کوله و همراهِ تعریف‌شده در چهار فاز. برچسب وضعیت: `owner-rebrief-approved-for-this-package; repository-docs-reconciled-2026-12-21`.
- اگر تسک صریحاً دربارهٔ player فعلی داخل بازی است، از پروفایل C و کد همان commit استفاده کنید؛ اگر صریحاً V2 مومی/legacy را می‌خواهد، از مالک/تسک تأیید روشن برای تغییر profile بگیرید. اگر درخواست فقط «canon جاری repo» می‌گوید، همین بسته (پروفایل A) مرجع است؛ اسناد مخزن در 2026-12-21 با آن هماهنگ شدند (`RETIRED-FEATURES.md` R-2).
- اگر درخواست دربارهٔ «شخصیت فعلی داخل بازی / canvas player» است، پروفایل C را از کد همان commit بررسی و حفظ کنید.
- اگر کاربر دقیقاً خروجی legacy را می‌خواهد، فقط با تأیید او از D استفاده کنید و آن را legacy علامت بزنید.
- پس از انتخاب، شناسهٔ پروفایل و نسخه را در نام فایل، متادیتا، prompt و گزارش QA بنویسید. تغییر پروفایل، تغییر طراحی محسوب می‌شود و نیازمند تأیید جدید است.

## DNA بصریِ مستقل از انتخاب شخصیت

این قواعد محصول از اسناد و کد عمومیِ همین مخزن استخراج شده‌اند؛ منابع بیرونی فقط شیوهٔ مستندسازی/آزمون را پیشنهاد می‌کنند.

### رنگ و معنا

| توکن | مقدار | نقش قفل‌شده |
|---|---:|---|
| `surface.canvas` | `#101214` | پس‌زمینهٔ اصلی/سطح تاریک بازی |
| `surface.card` | `#16191C` | کارت و پنل |
| `line.hairline` | `#24282C` | خطوط شبکه و مرز کم‌تأکید |
| `brand.lime` | `#CCFF00` | accent لیمویی؛ در V1 هم نوار/نور و در بازی accent |
| `market.up` | `#5BD08A` | کندل/حرکت صعودی و سطح قابل‌اعتماد/امن |
| `market.down` | `#E07856` | کندل/حرکت نزولی و سطح تهدیدکننده/خطر |
| `brand.violet` | `#6A63C8` | تأکید ثانویه، نه جایگزین سبز/مرجانی |
| `surface.ink` | `#0E1400` | ترک/مرز تیره در ترجمهٔ محیط کندل |

قانون معناشناسی سبز/مرجانی غیرقابل‌مذاکره است: سبز یعنی صعود/امن؛ مرجانی یعنی نزول/خطر. هیچ biome، سن تاریخی، وضعیت، نورپردازی یا تبلیغی نباید این معنا را وارونه کند. از رنگ تنها برای انتقال وضعیت استفاده نکنید؛ متن، شکل، نماد، الگو یا جهت حرکت را هم اضافه کنید، به‌خصوص در رابط وب. WCAG در مورد استفادهٔ انحصاری از رنگ معیار دارد، اما دامنهٔ انطباق آن را فقط برای وب/محصولی که رسماً با WCAG سنجیده می‌شود ادعا کنید. [3][4][19][21][22]

### زبان جهان بازی

شعار مفهومی مستندات «The chart is the level» است. کندل‌های واقعی باید به معماری قابل‌بازی ترجمه شوند: بدنهٔ سبز به سکوی رشدکرده، بدنهٔ مرجانی به سطح ترک‌خورده و شکننده، فتیلهٔ بلند به تیغه/زنجیر/دکل خطرناک، فتیلهٔ پایینی به ریشه/تکیه‌گاه و فاصلهٔ کندل‌ها به شکاف. منظره باید chart-derived بماند، نه تزئینات عمومی fintech. لایه‌های عمق و mood می‌توانند تغییر کنند، اما معنای داده و رنگ تغییر نکند. [3]

### تایپوگرافی و رابط

اسناد طراحی خانواده‌های Clash Display برای نمایش، JetBrains Mono برای اعداد/داده و Instrument Sans برای UI را ذکر می‌کنند؛ متغیرهای CSS بازی نیز `--cc-display`, `--cc-ui`, `--cc-mono` همین نقش‌ها را ثبت می‌کنند. هنگام ساخت خروجیِ خارج از وب، قلم‌های مجاز، مجوز و دسترس‌پذیری را بررسی کنید و اگر قلم در دسترس نیست جایگزین نزدیک را با برچسب ثبت کنید؛ نام خانواده در سند به‌تنهایی فایل قلم یا مجوز آن را فراهم نمی‌کند. [2][3]

## ساختار پیشنهادی شیت حرفه‌ای شخصیت

شیت معرفی و شیت ساخت را از هم جدا کنید. یک صفحهٔ تبلیغاتیِ قهرمانانه الزاماً مرجع کافی برای ساخت turnaround نیست. اصول آموزشی/تولیدی بررسی‌شده استفاده از تصویر تمام‌قد اصلی، سیلوئت خوانا، turnaround هم‌مقیاس، راهنماهای مشترک، حالات چهره و نمونه‌رنگ را پشتیبانی می‌کنند؛ هیچ منبع واحدی قالب اجباری برای همهٔ رسانه‌ها تعیین نمی‌کند. [9][10][11][12]

### A. صفحهٔ معرفی (identity overview)

1. تصویر تمام‌قد اصلی با نمای سه‌ربع، خنثی یا کم‌هیجان، بزرگ‌ترین عنصر صفحه.
2. نام/شناسهٔ پروفایل، نسخهٔ طراحی، تاریخ و وضعیت تصویب.
3. یک جملهٔ نقش/شخصیت و 5–8 لنگر هویت غیرقابل‌تغییر.
4. سیلوئت تک‌رنگ کنار تصویر رنگی، برای تشخیص فرم کلی.
5. نمونه‌های نام‌گذاری‌شدهٔ رنگ شخصیت و رنگ‌های معنایی محصول، با hex و نقش؛ رنگ‌هایی را که سند عدد نداده حدس نزنید.
6. calloutهای اجزای مهم، فرم، اتصال، متریال، عدم‌تقارن یا جزئیات پشت.
7. مثال «مجاز/ممنوع» برای driftهایی که احتمالاً مدل یا طراح تازه وارد می‌کند.

### B. صفحهٔ turnaround فنی

- روبه‌رو، نیم‌رخ، پشت و سه‌ربع؛ اگر ایجنت یا مدل‌ساز نیاز دارد، نمای بالا/پایین یا زاویهٔ اضافه هم با دلیل.
- حالت و تجهیزات در همهٔ نماها ثابت؛ خط مبنا و مقیاس یکسان.
- راهنماهای تراز برای بالای سر/برجک، چشم، دهان، شانه، کمر، زانو و کف پا.
- نسبت‌های مرجع به‌صورت اندازه یا واحد نسبی؛ برای پروفایل A فقط زمانی عدد بدهید که مالک/مرجع تأیید کرده باشد.
- همهٔ اکسسوری‌های پشت/کناری و نقاط اتصال از نماهای مربوطه نشان داده شوند؛ عدم‌تقارن عمدی صریحاً علامت‌گذاری شود.
- شیت technical neutral باشد؛ ژست نمایشی را در صفحهٔ جدا نگه دارید.

### C. صفحهٔ حالات، کنش و state

- حالت خنثی به‌عنوان baseline؛ حالت‌های محصولی مانند خوشامد، تمرکز، اکشن/صعود، تعجب، پیروزی و سقوط فقط مطابق profile تأییدشده.
- برای حالت بازی یا Liquidated، تغییر material/رنگ فقط اگر قانون آن profile صریحاً اجازه می‌دهد.
- پوزهای کلیدیِ شروع، اوج/تماس، پایان/بازیابی؛ در صورت انیمیشن، حالت‌های بیشتری مطابق نیاز.
- در هر پوز، سیلوئت، جهت نگاه/حرکت، تماس با زمین/کندل و خوانایی در thumbnail بررسی شود.
- برای فایل‌های انیمیشن یا spritesheet، pivot، baseline، ترتیب فریم، نام state و اتصال رخداد/صدا را از pipeline واقعی تعریف کنید؛ این موارد را از یک تصویر ثابت استنباط نکنید.

### D. صفحهٔ prop، متریال و خروجی

- نماهای نزدیک از faceplate/نشانهٔ صورت، برجک یا لنگر هویت profile، اتصال backpack/companion اگر جزو profile انتخابی است، seams و material response.
- متریال‌های مجاز را با واژگان قابل‌آزمون تعریف کنید: matte/gloss، roughness impression، edge bevel، seam depth؛ از توصیف متناقض «اسباب‌بازی مات و آینه‌ای» پرهیز.
- نسخهٔ شفاف واقعی، نسخهٔ روی زمینهٔ تیره، نمونهٔ روی زمینهٔ روشن، silhouette، preview کوچک و preview با اندازهٔ نهایی.
- مشخصات فایل: ابعاد px، نسبت تصویر، color mode/profile، alpha behavior، safe margin، crop/pivot، نام‌گذاری و حقوق/منبع.

## قرارداد تولید تصویر برای ایجنت‌ها

### پرامپت را با بخش‌های جدا بنویسید

1. `PROFILE_ID + APPROVAL_STATE`: مثال `OWNER-BRIEF-PROFILE-A / owner brief; repository reconciliation pending`.
2. `IDENTITY LOCK`: ویژگی‌های profile انتخابی، دقیق و ثابت.
3. `SCENE DELTA`: فقط ایدهٔ جدیدی که کاربر خواسته است.
4. `COMPOSITION`: قاب، دوربین، ژست، فضای منفی و حاشیهٔ امن.
5. `STYLE/MATERIAL`: فقط مطابق profile و پروژه.
6. `COLOR SEMANTICS`: green/up/safe و coral/down/danger با hex صحیح.
7. `OUTPUT`: مستقل یا sheet، نسبت، ابعاد، پس‌زمینه/alpha واقعی، محل مصرف.
8. `NEGATIVE CONSTRAINTS`: حذف ویژگی‌های profile رقیب و generic AI drift.
9. `QA`: آزمون‌های بصری/فنی قبل از تحویل.

### رفتار با مدل‌های تصویر

- در هر batch از مرجع تصویر پذیرفته‌شده و همان profile/version استفاده کنید. مرجع شخصیت، سبک و ترکیب‌بندی سه نقش جدا دارند؛ یک تصویر ممکن است هر سه را مخلوط کند.
- هر بار یک تغییر روشن و محدود بدهید. خروجی‌ها را کنار مرجع در همان اندازه ببینید.
- نام مدل، نسخه، لینک/ID فایل مرجع، متن prompt، پارامترهای reference strength و تصمیم قبول/رد را ثبت کنید.
- از ادعای «exact lock/guaranteed identical» پرهیز کنید. راهنماهای OpenAI، Adobe و Midjourney به مرجع و ویرایش کمک می‌کنند، اما تغییرات خارج از ناحیه، لغزش جزئیات و وابستگی نسخه‌ای را هم گزارش می‌کنند. هر خروجی باید توسط انسان تأیید شود. [29][30][31][32][33]
- اگر هویت از مرجع منحرف شد، خروجی را به‌عنوان Wick تأیید نکنید؛ به مرجع پایه برگردید یا تغییر profile را از مالک بگیرید.

### پرامپت پایهٔ model-agnostic

```text
TASK: Create [asset type] for Candle Climber.
SELECTED_PROFILE: OWNER-REBRIEF-A (unless the current user explicitly overrides it)
PROFILE_APPROVAL: owner-rebrief-approved-for-this-package; repository-docs-reconciled-2026-12-21

IDENTITY LOCK — preserve exactly the selected profile's canonical silhouette, proportions, face/faceplate, materials, colors, signature details, companion/props, and state rules. Do not borrow traits from any competing Wick profile.
[PASTE THE SELECTED PROFILE'S COMPLETE LOCKED SPEC HERE]

SCENE DELTA — change only: [new action, scenario, emotion, environment].
COMPOSITION — [camera/view, framing, subject scale, negative space, margin, intended crop].
STYLE — use the selected project's approved material/render lane; do not add an unrelated genre.
COLOR SEMANTICS — bullish/up/safe = #5BD08A; bearish/down/danger = #E07856; project dark surface = #101214; lime accent = #CCFF00. Never swap meanings. Use color as well as a non-color cue when communicating product state.
OUTPUT — [standalone asset or sheet], [aspect ratio], [pixel size], true transparent alpha if requested, no checkerboard, no baked background, no text/logos unless explicitly requested.
NEGATIVE — no hybridization with other Wick versions; no invented accessories; no profile-incompatible face/body/material; no generic robot/candle-creature unless selected profile requires it; no false transparency preview.

Before acceptance, compare the output with the reference and selected profile checklist. Mark each hard-lock pass/fail. If any identity anchor fails, reject or revise; do not describe it as final Wick. Record model/version, reference files, prompt, output dimensions/alpha, and reviewer decision.
```

## آرشیو رسمی ۲۶ PNG: واقعیت فنی و کاربرد

آرشیو `assets/mascot/` شامل ۲۶ فایل نام‌گذاری‌شده با ابعاد 1024×1024 است. بررسی فنی نشان می‌دهد این فایل‌ها RGB هستند و channel آلفا ندارند؛ مشاهدهٔ تصویری هم الگوی شطرنجی را داخل پیکسل‌ها نشان می‌دهد. چند فایل، کلاژ/شیت چندنما دارند و تصویر منفرد cutout نیستند. پسوند `.png` یا لینک مستقیم به مخزن دلیل شفاف بودن پس‌زمینه نیست. برای ویرایش مرجع می‌توان آن‌ها را به مدل داد؛ برای UI یا بازی مستقیم embed نکنید مگر آن‌که خودِ کلاژ و checkerboard مطلوب باشد یا مشتق تمیزِ مالک‌تأییدشده ساخته شود. [8][24]

نام فایل در [manifest JSON](official-mascot-manifest.json) حفظ شده است. نگاشت فازهای ارسالی مالک برای Hero/Safe/Danger/Action/Liquidation به‌عنوان **پیشنهاد کاربردی اولیه** درج شده، نه حقیقتی که فقط از نام فایل ثابت شده باشد. پس از تولید مشتق شفاف: روی سفید/سیاه/رنگ اشباع، halo، matte، crop، همراه کوچک، وضوح سیلوئت و نسبت را بررسی کنید. در موتور بازی، straight/premultiplied alpha، filter، mipmap، atlas padding و trim/pivot در مقصد واقعی آزمایش شوند؛ تنظیمات Unity/Godot مثال‌های موتورمحور هستند، نه اعداد جهانی. [24][25][26][27]

### قانون فایل شفاف

- Checkerboard باید فقط پس‌زمینهٔ preview نرم‌افزار باشد، نه RGB تخت‌شدهٔ PNG.
- فایل خروجی باید کانال آلفا یا شفافیت معتبر PNG داشته باشد؛ پیکسل بیرون سوژه باید واقعاً transparent باشد.
- فایل را روی سفید، سیاه و رنگ اشباع composite کنید و لبه‌ها را در 100% و اندازهٔ نهایی بررسی کنید.
- برای آلفای نیمه‌شفاف، قرارداد straight/premultiplied را با مصرف‌کننده تطبیق دهید؛ هالهٔ رنگ matte یا RGB نامناسب زیر پیکسل‌های شفاف را کنترل کنید.
- Atlas، فیلتر، mipmap، فشرده‌سازی، trim و pivot را در build/engine مقصد بررسی کنید. padding و trim متغیر وابسته به تنظیم واقعی pipeline است.
- نسخهٔ master بدون lossy compression نگه داشته شود؛ نسخهٔ وب بهینه‌شده را جدا بسازید و پس از تبدیل، مرز alpha را دوباره ببینید. [24][25][26][27][28]

### خروجی‌های مفهومی آمادهٔ همین بسته

این بسته شامل [شیت برچسب‌دار](wick-character-sheet-labeled.png) (2400×1600 PNG؛ برچسب‌های تایپی و layout شفاف‌حاشیه با پنل‌های تیره)، [شیت چندنمای خام](wick-character-sheet.png) (2304×1536 PNG RGBA) و چهار pose PNG مستقل RGBA با ابعاد 1920×1920 است: [hero/wave](wick-pose-hero-wave.png)، [climb/action](wick-pose-action-climb.png)، [victory](wick-pose-victory.png)، و [falling/danger](wick-pose-falling.png). فایل‌ها دارای آلفای واقعی‌اند؛ پس‌زمینهٔ شطرنجیِ آرشیو در آن‌ها نیست. شیت برچسب‌دار آلفای 0–255 دارد؛ شیت خام و چهار pose آلفای 0–254 دارند و لبه‌های semi-transparent/anti-aliased هستند. شیت برچسب‌دار را به‌عنوان یک character board با پنل‌های طراحی‌شده روی سطح تیره استفاده کنید؛ برای cutout مستقل، pose PNGها را بردارید.

**وضعیت artwork:** concept art مولد و **قبول مشروط برای مرجع‌گیری**؛ نه تصویب canon نهایی یا asset آمادهٔ انتشار بی‌نیاز از review. ویژگی‌های اصلی Profile A خوانا هستند، ولی turnarounds دقیق فنی نیستند و تناسبات بین نماها اندکی تغییر دارند. گزارش تفصیلی در [WICK-ARTWORK-QA-FA.md](WICK-ARTWORK-QA-FA.md) آمده است.

## ادغام Phase 3 در وب، landing page و Gamma

الگوی raw GitHub برای ارجاع به فایل آرشیو چنین است: `https://raw.githubusercontent.com/0o0r7/candle-climber/main/assets/mascot/<filename>.png`. مسیر/نام را فقط از manifest بگیرید. این URL تصویر را load می‌کند، اما تصویر فعلی RGB و checkerboardدار را «transparent» نمی‌کند. برای صفحهٔ محصول از derivative تمیزِ تأییدشده در asset pipeline/دامنهٔ خود پروژه استفاده کنید و نسخهٔ raw را برای review/reference نگه دارید. برای Gamma نیز background شفاف را فقط پس از تأیید واقعی alpha انتظار داشته باشید؛ اگر source archive استفاده می‌شود، آن را به‌عنوان تصویر آرشیوی با checkerboard معرفی کنید، نه ماسکات cutout.

نمونهٔ امن برای کامپوننت وب (مسیر asset نهایی را فقط پس از ساخت و QA جایگزین کنید):

```html
<section class="bg-[#101214] text-white min-h-screen flex flex-col items-center justify-center p-8">
  <div class="max-w-4xl text-center space-y-6">
    <span class="inline-block border border-[#5BD08A]/30 bg-[#5BD08A]/10 px-4 py-1.5 rounded-full text-sm font-mono uppercase tracking-wider text-[#5BD08A]">
      The Chart Is the Level
    </span>
    <h1 class="text-5xl md:text-7xl font-extrabold tracking-tight">CANDLE CLIMBER</h1>
    <img
      src="/assets/approved/owner-rebrief-a/wick-hero.png"
      alt="Wick, the Candle Climber blockbot explorer with its small companion"
      class="mx-auto my-6 h-64 w-64 object-contain"
      width="512" height="512"
    />
    <!-- Insert only an owner-approved, QA-passed asset with real alpha. -->
  </div>
</section>
```

از `/assets/approved/...` تا وقتی مشتق تصویری و مسیر واقعی منتشر نشده، به‌عنوان placeholder استفاده نکنید. CTA، قیمت، reward، testnet یا ادعای سرمایه‌گذاری را بدون وضعیت تأیید همان deployment اضافه نکنید؛ متن دقیق را در HTML/CSS واقعی بسازید، نه داخل تصویر مولد. در Gamma همان tokenها را اعمال کنید: سطح `#101214`، مثبت/صعودی `#5BD08A`، منفی/نزولی `#E07856` و accent `#CCFF00`؛ تصاویر مرجع آرشیوی را به‌اشتباه cutout شفاف جا نزنید.

## استاندارد QA و پذیرش

خروجی فقط وقتی `PASS` می‌شود که profile و وضعیت تأیید معلوم باشد و تمام anchorهای الزامی همان profile درست باشند. `FAIL` قطعی: profile نامعلوم/ترکیبی، تصویر به‌عنوان شفاف معرفی‌شده با checkerboard تخت، معنای رنگ وارونه، دارایی ثالث تأییدنشده، یا ادعای محصولی بی‌مدرک.

### آزمون‌های شخصیت

- Profile/نسخه و مرجع مورد استفاده مشخص است؟
- سیلوئتِ تک‌رنگ و اندازهٔ thumbnail هویت و کنش را حفظ می‌کند؟
- همهٔ نماها/ژست‌ها نسبت‌ها، anchorها، اکسسوری و عدم‌تقارن‌های تأییدشده را نگه می‌دارند؟
- حالت چهره و حرکت بدون تغییر تصادفیِ هویت خواناست؟
- چیزی از profile رقیب وارد تصویر نشده؟

### آزمون رنگ و دسترس‌پذیری

- `#5BD08A` فقط برای up/safe و `#E07856` فقط برای down/danger استفاده شده؟
- در رابط وب، وضعیت علاوه بر رنگ با متن/نماد/الگو/شکل نیز مشخص است؟
- متن معمولی حداقل 4.5:1، متن بزرگ 3:1، و عناصر غیرمتنی مشمول حداقل 3:1 دارند؟ WCAG معیارها و استثناهای دقیق دارد؛ دامنه را ثبت کنید و آزمون واقعی نمایش را هم انجام دهید. [19][20][21][22][23]
- هیچ color token جدیدی معنای رنگ بازار را عوض نکرده؟

### آزمون منبع و محصول

- لینک تصویر از فایل موجود و نام دقیق آمده و در مقصد باز می‌شود؟
- ادعاهای بازی/پاداش/testnet پشتیبانی‌شده‌اند؟ اگر gameplay/rewards/testnet mechanics/CTA ذکر می‌شود، disclosure مناسبِ محیط واقعی نزدیک CTA درج شده و گمراه‌کننده نیست؟ عبارت Phase 4 «Testnet-only; no real financial value» فقط زمانی استفاده شود که همان محصول واقعاً testnet باشد؛ اسناد repo تصریح می‌کنند testnet NFT ارزش پولی واقعی ندارد. [2][7]
- آیا درخواست محتوای دارای اعداد/قیمت/زمان‌بندی است؟ آن‌ها را با منبع واقعی تولید و بررسی کنید، نه از مدل تصویر بخواهید به‌درستی تایپ کند.
- خروجی image-generation با reviewer انسانی، مدل/نسخه و مرجع مستند شده؟

### آزمون خوانایی بازی و انیمیشن

- کنش در پوز اصلی و thumbnail بی‌ابهام است؟
- فریم‌های شروع/تماس/پایان، جهت حرکت و تماس با platform خوانا هستند؟
- در اندازه و دستگاه مقصد، جزئیات از بین نمی‌روند و اندام‌ها/props در silhouette روی هم نمی‌افتند؟
- clip/state transition، pivot، trim، atlas و eventها در موتور مقصد بررسی شده؟ Unreal/Unity/Godot منابع مفید اما مختص موتورند. [34][35][36][37][38][39][40]

## قانون حقوقی و صداقت

هیچ‌کدام از این منابع عمومی مجوز استفاده از کاراکتر یا دارایی‌های شخص ثالث Candle Climber را اثبات نمی‌کنند. اصالت artwork، مالکیت، مجوز قلم، آثار مرجع و خروجی AI را بر اساس مدارک خود پروژه بررسی کنید. لوگو/برند NASA و محدودیت‌های حقوقی آن فقط مثال مستندسازی هستند و به Candle Climber قابل‌تعمیم نیستند. [16]

گزارش فنی پروژه می‌گوید اسناد محصول و طراحی باید از claimهای بی‌مدرک دوری کنند؛ ادعاهای market/feed/rewards/NFT/testnet باید به کد، تست یا منبع رسمی وصل شوند. از پرامپت تصویر برای ساخت متن دقیق UI، قیمت، دادهٔ بازار یا disclosure حقوقی استفاده نکنید؛ متن را به کد/layout واقعی بسپارید و در خروجی نهایی verify کنید. [2][7]

## وضعیت بعدی و حاکمیت نسخه

برای این بسته انتخاب مالک روشن است: `SELECTED_PROFILE=OWNER-REBRIEF-A`. قبل از هر نسل/تولید جدید با همین بسته، همان Profile A را اجرا کنید و شناسه و وضعیت را در فایل ثبت نمایید. مرحلهٔ نگهداری repo ــ حذف `ART_PROMPTS_V2.md`/`ART_PROMPTS.md`، اصلاح بخش §9 در `GAME_DESIGN.md` و سایر اسناد/کد ــ در 2026-12-21 انجام شد (`RETIRED-FEATURES.md` R-2). تصویر anchor و turnaround تأییدشدهٔ Profile A را بعداً به‌عنوان مرجع بصری واحد ضمیمه کنید.

## منابع و ارجاعات

### منابع رسمی مخزن

[1]: https://github.com/0o0r7/candle-climber/blob/main/docs/RETIRED-FEATURES.md "Retired features — R-2 records the removal of ART_PROMPTS_V2.md"
[2]: https://github.com/0o0r7/candle-climber/blob/main/docs/GAME_DESIGN.md "GAME DESIGN — Candle Climber"
[3]: https://github.com/0o0r7/candle-climber/blob/main/docs/ART-DIRECTION.md "ART DIRECTION — from candlesticks to a world"
[4]: https://github.com/0o0r7/candle-climber/blob/main/src/game/cc/render.ts "Current procedural game renderer"
[5]: https://github.com/0o0r7/candle-climber/blob/main/src/game/cc/render-v2.ts "V2 Canvas renderer and player render"
[6]: https://github.com/0o0r7/candle-climber/blob/main/docs/RETIRED-FEATURES.md "Retired features — R-2 records the removal of ART_PROMPTS.md"
[7]: https://github.com/0o0r7/candle-climber/blob/main/docs/README.md "Public documentation source-of-truth index"
[8]: https://github.com/0o0r7/candle-climber/tree/main/assets/mascot "Official mascot asset directory"

### پژوهش بیرونی

[9]: https://www.scad.edu/sites/default/files/PDF/Animation-design-challenge-character-sheets.pdf "SCAD: Making Character Sheets"
[10]: https://www.21-draw.com/how-to-make-a-character-design-sheet/ "21 Draw: How to Make a Character Design Sheet"
[11]: https://www.animationmentor.com/blog/behind-the-animation-of-the-mitchells-vs-the-machines/ "Animation Mentor: Behind the Animation of The Mitchells vs. the Machines"
[12]: https://www.mimiccartoon.com/post/character-turnaround-sheet-3d-cartoon-model-guide "Mimic Cartoon: Character Turnaround Sheets for 3D Models"
[13]: https://www.designtokens.org/TR/2025.10/format/ "Design Tokens Community Group: Format Module 2025.10"
[14]: https://designsystem.digital.gov/design-tokens/color/theme-tokens/ "USWDS: Theme Color Tokens"
[15]: https://designsystem.digital.gov/design-tokens/color/state-tokens/ "USWDS: State Color Tokens"
[16]: https://www.nasa.gov/nasa-brand-center/brand-guidelines/ "NASA Brand Guidelines"
[17]: https://design-system.service.gov.uk/community/contribution-criteria/ "GOV.UK Design System Contribution Criteria"
[18]: https://designsystem.digital.gov/about/whats-new/ "USWDS: What's New"
[19]: https://www.w3.org/TR/WCAG22/ "W3C: Web Content Accessibility Guidelines 2.2"
[20]: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html "W3C WAI: Understanding Contrast Minimum"
[21]: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html "W3C WAI: Understanding Use of Color"
[22]: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html "W3C WAI: Understanding Non-text Contrast"
[23]: https://www.w3.org/WAI/WCAG22/Techniques/general/G183 "W3C WAI: Technique G183 for Inline Links"
[24]: https://www.w3.org/TR/png-3/ "W3C: Portable Network Graphics Specification, Third Edition"
[25]: https://docs.unity3d.com/6000.6/Documentation/ScriptReference/TextureImporter.html "Unity: TextureImporter"
[26]: https://docs.unity3d.com/6000.2/Documentation/Manual/sprite/atlas/sprite-atlas-reference.html "Unity: Sprite Atlas Reference"
[27]: https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_images.html "Godot: Importing Images"
[28]: https://web.dev/articles/serve-images-webp "web.dev: Serve Images in WebP"
[29]: https://help.openai.com/en/articles/11084440-images-in-chatgpt "OpenAI Help Center: Images in ChatGPT"
[30]: https://helpx.adobe.com/firefly/web/work-with-images/generate-images/reference-images-for-styling.html "Adobe Firefly: Reference Images for Styling"
[31]: https://helpx.adobe.com/firefly/web/work-with-images/generate-images/match-image-composition-to-reference-image.html "Adobe Firefly: Match Image Composition to Reference Image"
[32]: https://docs.midjourney.com/hc/en-us/articles/48495453462797-Edit-Model "Midjourney: Edit Model"
[33]: https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference "Midjourney: Omni Reference"
[34]: https://www.cristinateachingart.com/silhouette-principle-how-to-make-your-art-clear-and-appealing/ "Cristina Teaching Art: Silhouette Principle"
[35]: https://docs.unity3d.com/Packages/com.unity.2d.animation@17.0/manual/CharacterRig.html "Unity 2D Animation: Actor Rigging and Weighting Workflow"
[36]: https://docs.godotengine.org/en/stable/tutorials/2d/2d_sprite_animation.html "Godot: 2D Sprite Animation"
[37]: https://dev.epicgames.com/documentation/unreal-engine/state-machines-in-unreal-engine?lang=en-US "Epic Games: Unreal Engine State Machines"
[38]: https://dev.epicgames.com/documentation/unreal-engine/animation-notifies-in-unreal-engine?lang=en-US "Epic Games: Animation Notifies"
[39]: https://docs.unity3d.com/Manual/Splittinganimations.html "Unity 6: Extracting Animation Clips"
[40]: https://docs.unity3d.com/Packages/com.unity.2d.pixel-perfect@3.0/manual/index.html "Unity: 2D Pixel Perfect"
