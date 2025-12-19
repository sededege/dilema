#!/bin/bash

# Script para subir DiLEMA a GitHub
# Reemplaza TU_USUARIO con tu nombre de usuario de GitHub

echo "🚀 Subiendo DiLEMA Bot a GitHub..."
echo ""

# Pide el nombre de usuario de GitHub
read -p "Ingresa tu nombre de usuario de GitHub: " GITHUB_USER

if [ -z "$GITHUB_USER" ]; then
    echo "❌ Error: Debes proporcionar un nombre de usuario"
    exit 1
fi

# Pide el nombre del repositorio (opcional, por defecto 'dilema')
read -p "Nombre del repositorio (presiona Enter para 'dilema'): " REPO_NAME
REPO_NAME=${REPO_NAME:-dilema}

echo ""
echo "📦 Configurando repositorio remoto..."

# Verifica si ya existe un remote origin
if git remote get-url origin &>/dev/null; then
    echo "⚠️  Ya existe un remote 'origin'. ¿Deseas actualizarlo? (y/n)"
    read -p "> " UPDATE_REMOTE
    if [ "$UPDATE_REMOTE" = "y" ]; then
        git remote set-url origin "https://github.com/$GITHUB_USER/$REPO_NAME.git"
    else
        echo "❌ Operación cancelada"
        exit 1
    fi
else
    git remote add origin "https://github.com/$GITHUB_USER/$REPO_NAME.git"
fi

echo "✅ Remote configurado: https://github.com/$GITHUB_USER/$REPO_NAME.git"
echo ""
echo "📤 Subiendo código a GitHub..."

# Asegura que estamos en la rama main
git branch -M main

# Push al repositorio
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ ¡Éxito! El código ha sido subido a GitHub"
    echo "🔗 Repositorio: https://github.com/$GITHUB_USER/$REPO_NAME"
else
    echo ""
    echo "❌ Error al subir el código. Asegúrate de que:"
    echo "   1. El repositorio existe en GitHub"
    echo "   2. Tienes permisos para escribir en el repositorio"
    echo "   3. Estás autenticado en GitHub (git config o SSH keys)"
    exit 1
fi

