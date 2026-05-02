#!/bin/bash
# ============================================
#  push-to-github.sh
#  Jalankan script ini untuk inisialisasi repo
#  dan push ke GitHub.
# ============================================

set -e

echo "==============================="
echo "  NeuralChat — GitHub Setup"
echo "==============================="

# Minta username & nama repo
read -p "Masukkan GitHub username kamu: " GH_USER
read -p "Nama repo baru (contoh: ai-chatbot): " REPO_NAME

echo ""
echo "→ Menginisialisasi git..."
git init
git add .
git commit -m "feat: initial commit — NeuralChat AI Chatbot"

echo ""
echo "→ Membuat repo di GitHub via CLI (pastikan 'gh' CLI sudah login)..."
gh repo create "$REPO_NAME" --public --source=. --remote=origin --push

echo ""
echo "✅ Selesai! Repo berhasil dibuat:"
echo "   https://github.com/$GH_USER/$REPO_NAME"
echo ""
echo "Langkah selanjutnya:"
echo "  1. cp .env.example .env"
echo "  2. Isi ANTHROPIC_API_KEY di file .env"
echo "  3. cd backend && pip install -r requirements.txt"
echo "  4. python main.py"
