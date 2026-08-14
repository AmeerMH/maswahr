# ============================================================
#  مشوار (Mishwar) — Makefile
#  أوامر مختصرة لتشغيل المشروع. كل وصفة تفعّل Node 20 تلقائيًا (من .nvmrc
#  عبر nvm) لأن الجهاز افتراضيًا قد يكون على Node 16 الذي لا يدعم Next 14.
#
#  الأكثر استخدامًا:
#     make            → عرض الأوامر
#     make run        → ⭐ شغّل المشروع (يثبّت ويجهّز القاعدة إن لزم) على :3000
#     make db         → إعادة إنشاء وتعبئة قاعدة البيانات
#     make build      → بناء إنتاجي
# ============================================================

# نستخدم bash لأن تحميل nvm يحتاج ميزات bash.
SHELL := /bin/bash

# يفعّل Node 20 (من .nvmrc) عبر nvm إن وُجد، ثم يضمن توفّر pnpm عبر corepack.
# يُسبَق بكل أمر؛ ينتهي بـ ';' حتى نُلحق الأمر بعده مباشرة.
ACTIVATE := export NVM_DIR="$$HOME/.nvm"; [ -s "$$NVM_DIR/nvm.sh" ] && . "$$NVM_DIR/nvm.sh" && nvm use >/dev/null 2>&1; corepack enable >/dev/null 2>&1 || true;

DB := apps/web/prisma/dev.db

.DEFAULT_GOAL := help

# ---------- مساعدة ----------
.PHONY: help
help: ## اعرض هذه القائمة
	@echo ""
	@echo "  مشوار · Mishwar — أوامر التشغيل"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) \
		| awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-16s\033[0m %s\n", $$1, $$2}'
	@echo ""

# ---------- التشغيل ----------
.PHONY: run
run: node_modules $(DB) ## ⭐ شغّل المشروع (ثبّت وجهّز القاعدة إن لزم) — http://localhost:3000
	@echo "🚀 http://localhost:3000  ·  الزبون /app · المعرض /owner · الإدارة /admin · صفحة معرض /a/elite.rentals"
	@$(ACTIVATE) pnpm web

.PHONY: dev web
dev web: | node_modules ## شغّل خادم التطوير فقط (بدون فحص القاعدة)
	@$(ACTIVATE) pnpm web

.PHONY: start
start: build ## شغّل خادم الإنتاج (يبني أولًا) — http://localhost:3000
	@$(ACTIVATE) pnpm --filter @maswahr/web start

# ---------- الإعداد ----------
.PHONY: install
install: node_modules ## ثبّت اعتماديات الـ workspace

# يُعاد التثبيت فقط عند تغيّر أي package.json.
node_modules: package.json apps/web/package.json packages/core/package.json
	@echo "📦 pnpm install…"
	@$(ACTIVATE) pnpm install
	@touch node_modules

.PHONY: db
db: | node_modules ## أعد إنشاء قاعدة SQLite واملأها ببيانات تجريبية
	@echo "🗄️  db:reset (push + seed)…"
	@$(ACTIVATE) pnpm db:reset

.PHONY: seed
seed: | node_modules ## املأ القاعدة فقط (دون إعادة إنشاء)
	@$(ACTIVATE) pnpm db:seed

# تُنشأ القاعدة تلقائيًا أول مرة (يعتمد عليها هدف run).
$(DB): | node_modules
	@echo "🗄️  أول تجهيز للقاعدة…"
	@$(ACTIVATE) pnpm db:reset

# ---------- الجودة ----------
.PHONY: build
build: | node_modules ## بناء إنتاجي (prisma generate + next build)
	@$(ACTIVATE) pnpm build

.PHONY: typecheck
typecheck: | node_modules ## فحص الأنواع عبر الـ workspace
	@$(ACTIVATE) pnpm typecheck

.PHONY: lint
lint: | node_modules ## فحص ESLint
	@$(ACTIVATE) pnpm lint

# ---------- الموبايل (Expo / React Native) ----------
# الموبايل خارج الـ pnpm workspace (RN يثبّت react 18.2 مستقلًّا)، فنثبّت بـ npm
# داخل مجلّد التطبيق أول مرّة. اضبط EXPO_PUBLIC_APP_URL على دومين الويب المنشور.
.PHONY: mobile-customer
mobile-customer: ## شغّل تطبيق الزبون (Expo) — يثبّت اعتمادياته أول مرّة
	@$(ACTIVATE) cd apps/mobile-customer && { [ -d node_modules ] || npm install; } && npx expo start

.PHONY: mobile-owner
mobile-owner: ## شغّل تطبيق المعرض (Expo)
	@$(ACTIVATE) cd apps/mobile-owner && { [ -d node_modules ] || npm install; } && npx expo start

# ---------- التنظيف والتشخيص ----------
.PHONY: clean
clean: ## احذف مخرجات البناء والكاش (.next/.turbo/dist)
	@rm -rf apps/web/.next .turbo packages/core/dist
	@echo "🧹 نُظّفت .next / .turbo / dist"

.PHONY: distclean
distclean: clean ## احذف كل شيء (node_modules + قاعدة البيانات)
	@rm -rf node_modules apps/web/node_modules apps/web/prisma/dev.db
	@echo "🧹 حُذفت node_modules وقاعدة البيانات"

.PHONY: doctor
doctor: ## اعرض إصدارات Node / pnpm المُفعّلة
	@$(ACTIVATE) echo "node: $$(node -v)"; echo "pnpm: $$(pnpm -v 2>/dev/null || echo 'غير متوفّر')"
