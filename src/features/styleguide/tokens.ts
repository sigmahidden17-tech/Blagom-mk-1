/** Дані для службової сторінки /styleguide. Значення дзеркалять globals.css. */

export const primitiveColors = [
  { token: "ochre", name: "Охра", hex: "#92612D" },
  { token: "honey", name: "Мед", hex: "#E0B055" },
  { token: "kraft", name: "Крафт", hex: "#C8A27A" },
  { token: "sand", name: "Пісок", hex: "#D9CBB8" },
  { token: "tissue", name: "Тішʼю", hex: "#FBF7F0" },
  { token: "cream", name: "Вершки", hex: "#F2E6D3" },
  { token: "lace", name: "Мереживо", hex: "#EFEBE4" },
  { token: "line", name: "Лінія", hex: "#E3D5BF" },
  { token: "soft-text", name: "Мʼякий текст", hex: "#6E5A49" },
  { token: "dark-wood", name: "Темне дерево", hex: "#2A1D12" },
  { token: "ink", name: "Чорнило", hex: "#2B211A" },
  { token: "fir", name: "Ялиця", hex: "#3B3F26" },
  { token: "red-ribbon", name: "Червона стрічка", hex: "#9E1F24" },
  { token: "dark-chocolate", name: "Темний шоколад", hex: "#3A2A1F" },
  { token: "cocoa", name: "Какао", hex: "#6E4A3A" },
  { token: "burgundy", name: "Бордо", hex: "#7A1F2B" },
  { token: "gold", name: "Золото", hex: "#C9A14A" },
  { token: "cotton", name: "Бавовна", hex: "#E9DCC6" },
  { token: "panel", name: "Панель", hex: "#F3EADB" },
  { token: "powder", name: "Пудра", hex: "#E8C9BE" },
  { token: "cocoa-deep", name: "Какао глибоке", hex: "#4A3226" },
  { token: "gold-light", name: "Золото світле", hex: "#DDBE7A" },
  { token: "cocoa-line", name: "Какао лінія", hex: "#7E6050" },
] as const;

export const semanticColors = [
  { token: "bg-page", figma: "фон/сторінка" },
  { token: "bg-lace", figma: "фон/мереживо" },
  { token: "bg-cream", figma: "фон/вершки" },
  { token: "bg-wood", figma: "фон/дерево" },
  { token: "bg-fir", figma: "фон/ялиця" },
  { token: "bg-accent", figma: "фон/акцент" },
  { token: "bg-accent-hover", figma: "фон/акцент-наведення" },
  { token: "bg-ribbon", figma: "фон/стрічка" },
  { token: "text-primary", figma: "текст/основний" },
  { token: "text-secondary", figma: "текст/вторинний" },
  { token: "text-accent", figma: "текст/акцент" },
  { token: "text-honey", figma: "текст/мед" },
  { token: "border-thin", figma: "межа/тонка" },
  { token: "border-strong", figma: "межа/сильна" },
  { token: "border-on-dark", figma: "межа/на-темному" },
] as const;

export const typeStyles = [
  { className: "text-display", figma: "Display", spec: "Lora 80 / моб. 40", sample: "Подарунки, створені з любов’ю" },
  { className: "text-h1", figma: "H1", spec: "Lora 56 / моб. 34", sample: "Готові набори" },
  { className: "text-h2", figma: "H2", spec: "Lora 40 / моб. 28", sample: "Оберіть, як подарувати" },
  { className: "text-h3", figma: "H3", spec: "Lora Medium 28 / моб. 22", sample: "Зберіть свій бокс" },
  { className: "text-h4", figma: "H4", spec: "Lora Medium 20", sample: "Різдвяний набір" },
  { className: "text-quote", figma: "Цитата", spec: "Lora Italic 28 / моб. 21", sample: "«Хотілося створити подарунок, який не про річ»" },
  { className: "text-lead", figma: "Lead", spec: "Manrope 19 / моб. 17", sample: "Збираю кожен бокс вручну і відправляю в день замовлення." },
  { className: "text-body", figma: "Body", spec: "Manrope 16", sample: "Свічка із соєвого воску, батер для тіла та какао у крафтовій коробочці." },
  { className: "text-body-medium", figma: "Body Medium", spec: "Manrope Medium 16", sample: "Листівка від руки" },
  { className: "text-body-sm", figma: "Body S", spec: "Manrope 14", sample: "Відправка в день замовлення" },
  { className: "text-caption", figma: "Caption", spec: "Manrope 12", sample: "Ціна вказана за набір" },
  { className: "text-label", figma: "Label", spec: "Manrope SemiBold 12, caps", sample: "Новорічна колекція" },
  { className: "text-button", figma: "Кнопка", spec: "Manrope SemiBold 15", sample: "Зібрати бокс" },
  { className: "text-nav", figma: "Навігація", spec: "Manrope Medium 14", sample: "Готові набори" },
  { className: "text-price", figma: "Ціна", spec: "Manrope SemiBold 18", sample: "1 870 грн" },
  { className: "text-script", figma: "Script", spec: "Caveat 34 / моб. 28", sample: "with love and warmth" },
  { className: "text-script-sm", figma: "Script S", spec: "Caveat 24", sample: "зібрала для вас" },
] as const;

export const radii = [
  { className: "rounded-sm", px: 8 },
  { className: "rounded-md", px: 12 },
  { className: "rounded-lg", px: 16 },
  { className: "rounded-xl", px: 24 },
  { className: "rounded-2xl", px: 32 },
  { className: "rounded-full", px: 999 },
] as const;

export const spacing = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160] as const;
